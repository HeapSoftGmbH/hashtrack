# Hashtrack cloud API contract

The hashtrack extensions talk to one HTTP API. `POST /api/ingest` uploads records;
`GET /api/project` reads one project's token and cost totals back for the status
badges. Both use the same personal API token, which the extensions get from the
browser login (`/cli/authorize` + `/api/cli/token`).

The extensions never download records from the cloud. Opening the dashboard
opens the cloud project page; the local `.hashtrack` viewer is only the
fallback when no token is configured.

Base URL is `https://www.hashtrack.ai` unless the shared config
(`~/.hashtrack/config.json`, shared by every adapter) sets `url`.

Use the `www` host in `url` too. The apex `https://hashtrack.ai` answers with a
cross-origin `308` to `www.hashtrack.ai`, and `fetch` drops the `Authorization`
header on cross-origin redirects, so the request reaches the API unauthenticated
(`401`) and the record stays pending forever.

## Authentication

Every request carries the token as a Bearer token:

```http
Authorization: Bearer ht_<token>
```

- Missing or invalid token → `401`.
- A token belongs to one user. Ingest writes only that user's records; the
  project endpoint returns aggregates from what that user may see, never raw
  records.

Tokens start with `ht_`. The server still accepts the pre-rename `wit_` prefix.

## Login

A device-code style flow, so the extension never handles a password and new
users can sign up on the way:

1. The extension makes a random secret `code` (32 bytes, base64url) and shows
   the user its short form, `userCode = sha256_hex(code)[0:8]`.
2. It opens `<url>/cli/authorize?code=<code>`. A visitor who is not signed in is
   sent to `/auth/login?redirectTo=…`. From there, sign-up keeps the redirect,
   and the confirmation email returns to the authorize page. The page shows
   `userCode` and the account. Confirming stores the approval, which is valid
   for 10 minutes.
3. Meanwhile the extension polls `POST /api/cli/token` every 2 s, for up to 15
   minutes (long enough to sign up), and saves the token it gets.

### `POST /api/cli/token`

No auth header; the secret `code` is the credential.

```json
{ "code": "<code>", "name": "pi on my-laptop" }
```

| Status | Body                         | Meaning                                                |
| ------ | ---------------------------- | ------------------------------------------------------ |
| `200`  | `{ "token": "ht_..." }`      | Approved. The code is spent; a second redeem is `202`. |
| `202`  | `{ "status": "pending" }`    | Not approved (yet). Keep polling.                      |
| `400`  | `{ "error": "Bad request" }` | Malformed body. Stop.                                  |
| `410`  | `{ "error": "Expired" }`     | Approved more than 10 minutes ago. Start over.         |
| `500`  | `{ "error": "Internal error" }` | Keep polling.                                       |

`name` labels the token on the cloud's tokens page; the extensions send
`<harness> on <hostname>`.

### `DELETE /api/cli/token`

Logout: revokes the calling token.

```http
DELETE /api/cli/token
Authorization: Bearer ht_<token>
```

`204` when revoked. `401` when the token is unknown, which the extensions treat as
already logged out. Either way the extension removes the token from its config,
and it does so even when the cloud is unreachable.

## `GET /api/project`

Returns one project's token and cost totals, and nothing else.

```http
GET /api/project?rep=<repository>
Authorization: Bearer ht_<token>
```

### Query parameters

| Name  | Required | Type   | Description                                                       |
| ----- | -------- | ------ | ----------------------------------------------------------------- |
| `rep` | yes      | string | Repository identity, exactly as stored in a record's `rep` field. |

`rep` is the git remote URL when the repository has one, otherwise the absolute
root of the main checkout (shared by its linked worktrees), and the working
directory when it is not a git repository. The client gets it from the same code
that writes `AgentTurnRecord.rep`, so the value round-trips. The server
canonicalizes it the same way as the project page, so ssh and https remotes of
one repository resolve to the same totals.

The totals cover what the token's owner may see on the project page: their own
events, plus every contributor's events when one of their organisations has
claimed the repository. All-time, no range.

### Response

`200 OK`, `application/json`:

```json
{
	"tokens": 1234567,
	"cost": 12.3456
}
```

- Both fields are always present and are zero when the project has no events.
- No records, tools, skills or session detail leave the server.

### Errors

| Status | Body                              | When                                      |
| ------ | --------------------------------- | ----------------------------------------- |
| `400`  | `{ "error": "Bad request" }`      | Missing or empty `rep`.                   |
| `401`  | `{ "error": "Unauthorized" }`     | Missing, malformed, or revoked token.     |
| `500`  | `{ "error": "Internal error" }`   | Server/storage failure.                   |

Any non-2xx answer is treated as "cloud unavailable": the badge keeps its local
total, so a network outage never hides usage data.

## `POST /api/ingest`

Uploads up to 500 records. Used on flush and on startup for pending records.

```http
POST /api/ingest
Authorization: Bearer ht_<token>
Content-Type: application/json
```

```json
{ "records": [] }
```

`200 OK`, `application/json`:

```json
{ "inserted": 3 }
```

`inserted` counts newly written records; re-sending a known record is a no-op,
not an error. `400` means the body failed validation, `401` an invalid token,
`500` a storage failure. A failed upload leaves the record in
`.hashtrack/usage.jsonl` for the next startup.

## `AgentTurnRecord`

The record shape is defined by `AgentTurnRecord` in `packages/core/index.ts`
and validated on upload by the server. The short keys are frozen:

| Key                | Type       | Meaning                                                        |
| ------------------ | ---------- | -------------------------------------------------------------- |
| `t`                | ISO string | Time the agent run started.                                    |
| `sid`              | string     | Harness session id.                                            |
| `sn`               | string     | Session title (may be empty).                                  |
| `h`                | string     | Harness name (`pi`, `opencode`, …).                            |
| `hv`               | string?    | Harness version.                                               |
| `mod`              | string     | Model as `provider/model`.                                     |
| `rep`              | string     | Repository identity (see `rep` above).                         |
| `branch`           | string?    | Git branch at session start.                                   |
| `user`             | object?    | Git `name` / `email` at session start.                         |
| `turns`            | array      | One entry per finished assistant step.                         |
| `turns[].ti`       | number     | Turn index.                                                    |
| `turns[].tools`    | array      | `{ name, isError?, usage? }` per tool call.                    |
| `turns[].totalUsage` | object   | `{ in, out, cw, cr, tok, reason, cst }` summed for the turn.   |
| `skills`           | string[]?  | Skills used in the session.                                    |
| `metadata`         | object?    | Harness-specific data.                                         |

New optional fields may be added; existing keys are never renamed or removed.
Old or unknown fields must keep parsing.

## Client behavior

Each adapter keeps the local `.hashtrack` log as its source of truth for uploads
and offline use. When a token is configured it also calls `GET /api/project` for
the status total; if the request fails it keeps the local total. The badge is
the only cloud read — the extensions never fetch records.

The dashboard command opens `<url>/repos/<name>`, the same cloud project page the
web dashboard links to. Without a token it opens the bundled local viewer
instead.
