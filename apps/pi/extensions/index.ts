import { execSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { createServer, type Server } from "node:http";
import { homedir } from "node:os";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
	type ExtensionAPI,
	type ExtensionContext,
	VERSION,
} from "@earendil-works/pi-coding-agent";
import {
	type CloudConfig,
	cloudProjectUrl,
	LoginError,
	logout,
	openUrl,
	readCloudProject,
	readRepoRecords,
	readCloudConfig as readSharedCloudConfig,
	repoIdentity,
	Session,
	startLogin,
	type Tool,
	tokenName,
	type Usage,
	waitForLogin,
} from "@hashtrack/core";
import {
	compactNumberFormatter,
	dollarNumberFormatter,
	hashtrackColorRgb,
	hashtrackMark,
} from "@hashtrack/lib";

const PORT = 4444;

/** Pre-shared-config locations: `<pi root>/hashtrack`, then the pre-rename `witness`. */
function legacyConfigFiles(): string[] {
	const agentDir =
		process.env.PI_CODING_AGENT_DIR || join(homedir(), ".pi", "agent");
	return ["hashtrack", "witness"].map((dir) =>
		join(dirname(agentDir), dir, "config.json"),
	);
}

function readCloudConfig(): CloudConfig | undefined {
	return readSharedCloudConfig({ legacy: legacyConfigFiles() });
}

function open(url: string, c: ExtensionContext): void {
	if (!openUrl(url)) c.ui.notify(`hashtrack: ${url}`, "info");
}

function errorMessage(error: unknown): string {
	return error instanceof Error ? error.message : String(error);
}

export default function main(pi: ExtensionAPI) {
	let session: Session;
	let ctx: ExtensionContext;
	let server: Server | undefined;
	let piVersion: string | undefined;
	let cloud: CloudConfig | undefined;
	// Cloud project totals, plus the current run's not-yet-flushed share
	let cloudTotals: { tokens: number; cost: number } | undefined;
	let runTokens = 0;
	let runCost = 0;
	let login: AbortController | undefined;

	function harnessVersion(): string {
		if (!piVersion) {
			try {
				piVersion =
					execSync("pi --version", {
						encoding: "utf8",
						stdio: ["ignore", "pipe", "ignore"],
					}).trim() || undefined;
			} catch {
				piVersion = undefined;
			}
		}
		return piVersion ?? VERSION;
	}

	function toUsage(u?: {
		input?: number;
		output?: number;
		cacheWrite?: number;
		cacheRead?: number;
		totalTokens?: number;
		reasoning?: number;
		cost?: { total?: number };
	}): Usage {
		return {
			in: u?.input || 0,
			out: u?.output || 0,
			cw: u?.cacheWrite || 0,
			cr: u?.cacheRead || 0,
			tok: u?.totalTokens || 0,
			reason: u?.reasoning || 0,
			cst: u?.cost?.total || 0,
		};
	}

	/** Fetch the cloud totals when configured; a failure keeps the local total. */
	async function refreshCloud(): Promise<void> {
		cloudTotals = cloud?.token
			? await readCloudProject(cloud, repoIdentity())
			: undefined;
	}

	function renderStatus(): void {
		const { theme } = ctx.ui;
		const mark = theme.style(hashtrackMark, {
			// the favicon orange, as a pi-tui rgb Color
			fg: { kind: "rgb", ...hashtrackColorRgb },
		});
		// The cloud total covers every synced machine/contributor; the current
		// run is not uploaded until settle, so add it while it is in flight.
		const tokens = cloudTotals
			? cloudTotals.tokens + runTokens
			: session.totalTokens;
		const cost = cloudTotals ? cloudTotals.cost + runCost : session.totalCost;
		const totals = theme.fg(
			"dim",
			`${compactNumberFormatter.format(tokens)} · ${dollarNumberFormatter.format(cost)}`,
		);
		ctx.ui.setStatus("hashtrack", `${mark} ${totals}`);
	}

	pi.on("session_start", async (event, c) => {
		ctx = c;
		cloud = readCloudConfig();
		session = new Session({
			sessionId: ctx.sessionManager.getSessionId(),
			harness: "pi",
			harnessVersion: piVersion ?? harnessVersion(),
			cloud,
		});
		session.addMetadata({ start_reason: event.reason });
		cloudTotals = undefined;
		runTokens = 0;
		runCost = 0;
		renderStatus();
		await session.syncPending();
		await refreshCloud();
		renderStatus();
	});

	pi.on("input", (event) => {
		if (!event.text.startsWith("/skill:")) return;
		const name = event.text.slice(7).trim().split(/\s+/)[0];
		if (name) session.addSkill(name);
	});

	pi.on("tool_call", (event) => {
		if (event.toolName !== "read") return;
		const path: unknown = event.input.path;
		if (typeof path !== "string") return;
		if (path !== "SKILL.md" && !path.endsWith("/SKILL.md")) return;
		const dir = path === "SKILL.md" ? "" : path.slice(0, -"/SKILL.md".length);
		session.addSkill(dir.split("/").pop() || "skill:unknown");
	});

	pi.on("session_info_changed", async (event) => {
		session.sessionName = event.name ?? "";
	});

	pi.on("agent_start", async (_, c) => {
		let model: string = "";

		const mdl = c.model || ctx.model;
		if (mdl) {
			model = `${mdl.provider}/${mdl.name}`;
		}

		runTokens = 0;
		runCost = 0;
		session.startAgent({ dateTimeISOString: new Date().toISOString(), model });
	});

	pi.on("turn_end", async (event) => {
		const tools: (Tool & { usage: Usage })[] = (event.toolResults ?? []).map(
			(t) => ({
				name: t.toolName,
				isError: t.isError,
				usage: toUsage(t.usage),
			}),
		);

		const assistantMsg =
			event.message && event.message.role === "assistant"
				? event.message
				: undefined;

		const usages = [toUsage(assistantMsg?.usage), ...tools.map((t) => t.usage)];

		const totalUsage = usages.reduce(
			(acc, u) => ({
				in: acc.in + u.in,
				out: acc.out + u.out,
				cw: acc.cw + u.cw,
				cr: acc.cr + u.cr,
				tok: acc.tok + u.tok,
				reason: acc.reason + u.reason,
				cst: acc.cst + u.cst,
			}),
			{
				in: 0,
				out: 0,
				cw: 0,
				cr: 0,
				tok: 0,
				reason: 0,
				cst: 0,
			} satisfies Usage,
		);

		session.addTurn({ index: event.turnIndex, tools, totalUsage });
		runTokens += totalUsage.tok;
		runCost += totalUsage.cst;

		renderStatus();
	});

	/** Apply a config change (login/logout, also from another harness) to this session. */
	async function applyCloud(next: CloudConfig | undefined): Promise<void> {
		cloud = next;
		session.setCloud(cloud);
		await session.syncPending();
		await refreshCloud();
		renderStatus();
	}

	pi.on("agent_settled", async () => {
		// pick up a login or logout done in another harness since the session started
		const current = readCloudConfig();
		if (current?.token !== cloud?.token || current?.url !== cloud?.url) {
			cloud = current;
			session.setCloud(cloud);
		}
		await session.flush();
		// the flush uploads the run, so the cloud total now includes it
		await refreshCloud();
		runTokens = 0;
		runCost = 0;
		renderStatus();
	});

	pi.registerCommand("hashtrack:show", {
		description: "Show detailed usage data for this project",
		handler: async (_args, c) => {
			// With a backend configured, open the cloud project page; the local
			// dashboard is the offline/without-cloud fallback.
			const cloudUrl = cloudProjectUrl(cloud, repoIdentity());
			if (cloudUrl) {
				open(cloudUrl, c);
				return;
			}

			const base = dirname(fileURLToPath(import.meta.url));
			const candidates = [
				join(base, "local-web"),
				join(base, "../../packages/local-web/dist"),
				join(base, "../..", "local-web"),
			];
			const dist = candidates.find((p) => existsSync(join(p, "index.html")));

			if (!dist) {
				c.ui.notify(
					`hashtrack: viewer not found (tried: ${candidates.join(", ")})`,
					"error",
				);
				return;
			}

			if (!server) {
				try {
					const MIME: Record<string, string> = {
						".html": "text/html; charset=utf-8",
						".js": "text/javascript",
						".css": "text/css",
						".json": "application/json",
						".svg": "image/svg+xml",
						".png": "image/png",
						".ico": "image/x-icon",
					};

					server = createServer(async (req, res) => {
						const { pathname } = new URL(req.url ?? "/", "http://localhost");
						if (pathname === "/api/records") {
							try {
								res.writeHead(200, { "content-type": MIME[".json"] });
								res.end(JSON.stringify(readRepoRecords()));
							} catch {
								res.writeHead(500, { "content-type": MIME[".json"] });
								res.end(JSON.stringify({ error: "records unavailable" }));
							}
							return;
						}

						const rel = pathname === "/" ? "index.html" : pathname.slice(1);
						const file = join(dist, rel);

						if (!file.startsWith(`${dist}/`)) {
							res.writeHead(404).end("not found");
							return;
						}

						try {
							const body = readFileSync(file);
							res.writeHead(200, {
								"content-type":
									MIME[extname(file)] ?? "application/octet-stream",
							});
							res.end(body);
						} catch {
							res.writeHead(404).end("not found");
						}
					});

					await new Promise<void>((resolve, reject) => {
						server?.once("error", reject);
						server?.listen(PORT, "127.0.0.1", resolve);
					});
				} catch (e) {
					c.ui.notify(`hashtrack: server failed — ${e}`, "error");
					return;
				}
			}

			open(`http://localhost:${PORT}`, c);
		},
	});

	pi.registerCommand("hashtrack:login", {
		description:
			"Connect hashtrack to your cloud account (sign up if you have none)",
		handler: async (_args, c) => {
			login?.abort();
			const controller = new AbortController();
			login = controller;
			const request = startLogin();
			openUrl(request.verificationUrl);
			c.ui.notify(
				`hashtrack: confirm code ${request.userCode} in your browser — ${request.verificationUrl}`,
				"info",
			);
			// wait in the background: signing up can take minutes, the prompt stays usable
			void waitForLogin(request, {
				name: tokenName("pi"),
				signal: controller.signal,
			})
				.then(async (config) => {
					await applyCloud(config);
					c.ui.notify(
						"hashtrack: logged in, usage now syncs to the cloud",
						"info",
					);
				})
				.catch((error) => {
					if (error instanceof LoginError && error.reason === "aborted") return;
					c.ui.notify(
						`hashtrack: login failed — ${errorMessage(error)}`,
						"error",
					);
				})
				.finally(() => {
					if (login === controller) login = undefined;
				});
		},
	});

	pi.registerCommand("hashtrack:logout", {
		description:
			"Disconnect hashtrack from the cloud and revoke this machine's token",
		handler: async (_args, c) => {
			login?.abort();
			const { loggedIn, revoked } = await logout();
			await applyCloud(undefined);
			c.ui.notify(
				!loggedIn
					? "hashtrack: not logged in"
					: revoked
						? "hashtrack: logged out"
						: "hashtrack: logged out locally; the cloud was unreachable, revoke the token on the tokens page",
				loggedIn && !revoked ? "warning" : "info",
			);
		},
	});

	pi.on("session_shutdown", async () => {
		login?.abort();
		server?.closeAllConnections?.();
		server?.close();
		await session.flush();
	});
}
