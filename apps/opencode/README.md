# @hashtrack/opencode

Persistent agent analytics for [opencode](https://opencode.ai) v2. Records the tokens and dollars spent in every opencode session into the same per-repo log the other hashtrack adapters use: `<git-root>/.hashtrack/usage.jsonl` and `<git-root>/.hashtrack/synced.jsonl` (the main checkout's root, shared by linked worktrees). Shows the running repo total in the TUI and in OpenCode Desktop, and opens the detailed dashboard on demand: the cloud project page when a backend is configured, otherwise the bundled local viewer.

## Install

Requires opencode 2 — the plugin uses the V2 plugin API (`Plugin.define` + `ctx.event.subscribe`). Add the plugin to `opencode.json`:

```json
{
	"$schema": "https://opencode.ai/config.json",
	"plugins": ["@hashtrack/opencode"]
}
```

opencode installs npm plugins with Bun at startup. For local development, point the entry at the package directory instead — configured local paths must be directories, not files:

```json
{ "plugins": ["/absolute/path/to/hashtrack/apps/opencode"] }
```

One entry loads every part: the server, the terminal UI, and the desktop app. The package exports the built files in `dist/`, so a local checkout needs a build first:

```bash
bun run build:opencode   # from the repo root
```

Re-run it after changing anything under `src/`. OpenCode Desktop loads the prebuilt `dist/gui-experimental.cjs`, which the same command produces.

## Repo totals

Both UIs read the same RPC (`./rpc`) and show the current repository's totals next to the prompt, in the same format as the pi extension:

```
⣏ 196M · $18.27
```

The mark is the hashtrack favicon drawn as braille in the favicon orange (`#bb4d00`), since a terminal status line cannot show the SVG. Desktop draws the real favicon next to the text instead.

- **TUI** (`./tui`): the `prompt.footer.status` and `home.footer.status` slots, refreshed every 10 s and on `session.idle` / `session.execution.succeeded`.
- **Desktop** (`./gui-experimental`): the `session.header` slot; clicking the totals opens the dashboard. While the side region is open the badge collapses to the favicon only, so it fits the narrower header. Re-read when the session's directory changes.
- Totals come from every record in `<git-root>/.hashtrack` (pending `usage.jsonl` plus archived `synced.jsonl`), so they survive uploads. With cloud sync configured the token and cost numbers come from `GET /api/project` instead (aggregate only; the session/turn counts stay local), falling back to the local log when the request fails.

## Dashboard

Run `/hashtrack` (also in the command palette as **Hashtrack: open dashboard**) to open the current repository in your browser. When cloud sync is configured (see below) that is the cloud project page, `<url>/repos/<name>`; no local server is started. Without a token it starts the bundled local viewer on `127.0.0.1:4447` (an ephemeral port if 4447 is taken), which serves the built `packages/local-web` app and exposes `/api/records?dir=<repo>` for the SPA. See the [cloud API contract](../../docs/cloud-api.md).

The local viewer is started by the server part on first use and stopped when the plugin unloads. It needs the dashboard build:

```bash
bun run build:web   # builds packages/local-web into apps/opencode/web
```

## Cloud login

Run `/hashtrack-login` (palette: **Hashtrack: log in**) in the TUI or in Desktop. The server part creates a login code and waits for it in the background. The UI opens the authorize page, where you sign in or sign up and confirm the code. Once you are done, the server emits the `login` RPC event, and the UI shows a toast and refreshes the totals. The token is saved to the shared `~/.hashtrack/config.json`, and open sessions upload their pending records with it right away. `/hashtrack-logout` (**Hashtrack: log out**) revokes the token. An old `~/.config/opencode/hashtrack/config.json` is moved to the shared file on first read. See the [main README](../../README.md#cloud-sync).

## What is recorded

- One record per run (idle-to-idle burst), one turn per finished assistant step
- Only sessions in this plugin instance's location: the event stream is server-wide, events from other locations are ignored
- input / output / cache-read / cache-write / reasoning tokens and cost, from opencode's own per-step accounting
- every completed or failed tool call with its name (from `session.tool.*` events; tool calls carry no separate token cost in opencode)
- model as `provider/model`, opencode version, session title (falling back to the session slug until a title exists)
- skills, from `session.skill.activated`

Records are buffered and appended once when the session goes idle and again when the plugin unloads.

## Build

```bash
bun run build          # everything below, in order
bun run build:server   # bundles the server part to dist/index.js
bun run build:rpc      # bundles the RPC contract to dist/rpc.js
bun run build:tui      # bundles the terminal UI to dist/tui.js
bun run build:web      # builds the dashboard into ./web
bun run build:gui      # bundles the desktop part to dist/gui-experimental.cjs
```

`bun run prepack` runs the full build when the package is published. Only `dist/` and `web/` are shipped; `hashtrack` and `lib` are bundled in, so the published plugin has no workspace dependencies.

> Security: opencode plugins run with your full user permissions. Review the source before installing anything from a third party.
