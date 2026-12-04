# AGENTS.md

Working on **hashtrack** — token & cost tracking for AI coding agents. Read [README.md](README.md) for the product goal.

## Repo layout

Bun workspaces monorepo:

- `packages/core` — core. `Session` class: appends turn records, loads repo totals from history. `auth.ts`: the shared `~/.hashtrack/config.json` (migrated from per-harness files) and the browser login against the cloud's `/cli/authorize` + `/api/cli/token`. **Harness-agnostic — no imports from any agent SDK here.** Owns the shared `Usage`, `Tool`, `AgentTurnRecord` types.
- `apps/pi` — pi extension (`extensions/index.ts`). Maps pi events → `Session`.
- `apps/opencode` — opencode v2 plugin. `src/index.ts` is the server part (maps opencode events → `Session`, registers the `hashtrack` RPC); `src/tui.tsx` adds the repo total to the terminal footer and a `/hashtrack` command; `src/gui.tsx` does the same for OpenCode Desktop; `src/web.ts` serves the dashboard.
- `apps/claude` — Claude Code plugin (`hashtrack`). Hooks (`hooks/hooks.json`) run `node dist/hook.js <action>`; `src/transcript.ts` folds the session transcript into turns (one per `message.id`), `src/pricing.ts` prices them (transcripts carry no cost), `src/hook.ts` maps hook events → `Session`. Each hook is a fresh process, so a per-session cursor in `$CLAUDE_PLUGIN_DATA` marks what is already recorded; uploads run in a detached `sync` child. The same `hooks.json` names a UI module under `modules` (`hooks/register.tsx`, runs in Claude's UI engine, not Node): the repo total as a footer button that opens a details pane, read from `node dist/hook.js totals` (core's `repoTally` folds the log, reading only lines appended since the last call; `src/summary.ts` ranks it). The module cannot import workspace packages, so `hooks/brand.ts` copies the mark, color and formatters from `packages/lib`, and `src/brand.spec.ts` fails when they drift. The module's tests are `hooks/*.test.tsx`, run with `bun run test:claude-ui` (`claude plugin test apps/claude`); the recorder's Bun tests are `src/*.spec.ts`, so the two runners never pick up each other's files.
- `apps/copilot` — placeholder. Goal: same-core adapters for other harnesses.
- `packages/lib` — formatters and brand constants shared by the adapters.
- `packages/local-web` — local viewer.

Shared types: `packages/core` defines and re-exports `AgentTurnRecord`, `Tool`, `Usage`, so any app/workspace with the `"@hashtrack/core": "workspace:*"` dependency can `import type { ... } from "@hashtrack/core"` — no local type copies.

## Commands

```bash
bun install
bun run test:extensions   # packages/core, packages/lib + the adapters
bun run test:web          # packages/local-web (vitest)
bun run test:claude-ui    # apps/claude UI module (needs the claude CLI)
bun run lint        # biome check .
bun run lint:fix
```

## Data contract (do not break)

`.hashtrack/usage.jsonl` — one `AgentTurnRecord` JSON per agent burst, append-only, shared by all harnesses:

- Short keys (`t`, `sid`, `sn`, `h`, `mod`, `rep`, `ti`, `tools`, `totalUsage`) are **frozen**. New fields may be added; existing keys are never renamed or removed.
- Two files in `.hashtrack/`: `usage.jsonl` is the pending queue (not uploaded yet), `synced.jsonl` is the archive of uploaded records. `Session.readRecords()` (and the read-only `readRepoRecords(cwd)` helper) returns both, in that order — dashboards and totals never lose history.
- Storage: `<git-root>/.hashtrack/usage.jsonl`, where the git root is the main checkout's root — linked worktrees share it. Repo identity = git remote URL (fallback: that shared root, then cwd).
- Old/unknown lines must keep parsing — `loadHistory` skips malformed lines; keep that behavior.
- Buffer turns in memory, flush once on idle (`agent_settled`-equivalent) and shutdown. One `appendFileSync` per burst — concurrent agent sessions on the same repo stay safe. Trade-off: hard kill loses the unflushed burst. Exception: uploading appends to `synced.jsonl` and then rewrites `usage.jsonl` (tmp + rename), so a session appending in that window can lose a line.

## Adding a harness adapter

1. New `apps/<harness>` package, `"@hashtrack/core": "workspace:*"` dependency, npm name `@hashtrack/<harness>`. Import shared types from `@hashtrack/core` (owned by `packages/core`).
2. On session start: `new Session({ sessionId, harness: "<name>" })`, then `await session.syncPending()` to push records left unsynced. Pass `cwd` when the harness runs in a directory other than the process cwd (e.g. a server hosting several projects). If the harness hosts several locations in one process, resolve the directory per event (events carry their own location) and ignore events for locations another adapter instance owns. Cloud sync is opt-in via `cloud: { url, token }`: pass `readCloudConfig({ legacy })` from core (the shared `~/.hashtrack/config.json`; `legacy` lists the harness's old per-agent config files to migrate). Core does the upload.
3. Map the harness's turn-end/usage events to `session.addTurn({ index, tools, totalUsage })` — tool results often carry their own usage; sum assistant + tool usage into `totalUsage`.
4. Flush on idle and shutdown.
5. Add login/logout commands: `startLogin()`, then open `verificationUrl` (`openUrl`) and show `userCode`, then `waitForLogin(request, { name: tokenName("<harness>") })` in the background (it can take minutes, since the user may sign up first), then `session.setCloud(config)` and `syncPending()`. Logout is `logout()` followed by `session.setCloud(undefined)`. Re-read the config at natural points (e.g. on idle), so a login made in another harness applies without a restart.
6. Keep the adapter thin — all storage logic lives in `packages/core`. If an adapter needs new core behavior, add it to core so every harness gets it.

## UI conventions (packages/local-web)

- Use shadcn-svelte components whenever possible. Do not build custom components unless explicitly told to.

## Testing (packages/local-web)

- `packages/local-web` uses **vitest** (`bun run test:web` from the repo root, or `bun run --cwd packages/local-web test`), not `bun test` — bun can't run `.svelte` tests.
- **Never write tests for `src/lib/components/ui`** — vendored shadcn-svelte, not ours. It's excluded in the vitest config (`test.exclude`).
- Do not run bare `bun test`: it scans the whole repo and therefore also collects the vitest suites under `packages/local-web`, which fail under bun. `bun run test:extensions` runs `packages/core`, `packages/lib` and the adapters.
- Tests colocate as `*.test.ts` next to the code. Pure logic = plain vitest; Svelte components = `mount` from `svelte` + jsdom.
- `apps/opencode/src/gui-stats.test.ts` also runs in a browser-runtime pass (`bun run test:gui`, `--conditions=browser`); its Suspense regression test is skipped in the plain node run, so `test:extensions` runs that file twice on purpose.
- Component tests that assert chart content after mount must wait a tick — charts draw after the stubbed ResizeObserver reports a size.

## Conventions

- TypeScript strict, Biome (tabs, double quotes, sorted imports).
- Don't classify tool names at write time — store raw names, derive at report time (naming conventions differ per harness).
- No new dependencies unless truly needed; core is stdlib-only.
