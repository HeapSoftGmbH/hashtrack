import { spawn } from "node:child_process";
import { createHash, randomBytes } from "node:crypto";
import {
	chmodSync,
	existsSync,
	mkdirSync,
	readFileSync,
	renameSync,
	rmSync,
	statSync,
	writeFileSync,
} from "node:fs";
import { homedir, hostname } from "node:os";
import { join } from "node:path";

export const DEFAULT_CLOUD_URL = "https://www.hashtrack.ai";

export interface CloudConfig {
	url?: string; // API base URL; defaults to DEFAULT_CLOUD_URL
	token?: string; // Bearer token from `login`
}

/** `~/.hashtrack`, shared by every harness; `HASHTRACK_CONFIG_DIR` overrides it. */
export function configDir(): string {
	return process.env.HASHTRACK_CONFIG_DIR || join(homedir(), ".hashtrack");
}

export function configFile(): string {
	return join(configDir(), "config.json");
}

/** The API base without a trailing slash. */
export function cloudBaseUrl(url: string | undefined): string {
	return (url || DEFAULT_CLOUD_URL).replace(/\/$/, "");
}

function parseConfig(file: string): CloudConfig | undefined {
	let cfg: { token?: unknown; url?: unknown };
	try {
		cfg = JSON.parse(readFileSync(file, "utf8"));
	} catch {
		return undefined;
	}
	if (!cfg || typeof cfg !== "object") return undefined;
	return {
		...(typeof cfg.url === "string" ? { url: cfg.url } : {}),
		...(typeof cfg.token === "string" ? { token: cfg.token } : {}),
	};
}

/** Atomic and owner-only: the file holds a Bearer token. */
export function writeConfig(config: CloudConfig): void {
	const dir = configDir();
	mkdirSync(dir, { recursive: true, mode: 0o700 });
	const file = configFile();
	const tmp = `${file}.${process.pid}.tmp`;
	writeFileSync(tmp, `${JSON.stringify(config, null, "\t")}\n`, {
		mode: 0o600,
	});
	renameSync(tmp, file);
}

function dropLegacy(legacy: string[]): void {
	for (const file of legacy) {
		try {
			rmSync(file, { force: true });
		} catch {
			// best effort: the shared file already wins
		}
	}
}

/** Move the first readable per-harness config into the shared file. */
function migrateLegacy(legacy: string[]): void {
	const found = legacy.find((file) => existsSync(file));
	if (!found) return;
	const config = parseConfig(found);
	if (!config) return; // unreadable: leave it for the user to fix
	writeConfig(config);
}

/**
 * The shared config, `{}` when there is none. `legacy` lists the adapter's old
 * per-harness config files. They are migrated only while the shared file has
 * never existed (logout empties it, never deletes it), and deleted once the
 * shared file reads, so an old token can never come back after a logout.
 */
export function readConfig({
	legacy = [],
}: {
	legacy?: string[];
} = {}): CloudConfig {
	const file = configFile();
	if (!existsSync(file)) migrateLegacy(legacy);
	if (!existsSync(file)) return {};
	try {
		// only when too open: a chmod is a metadata write, and this runs often
		if (statSync(file).mode & 0o077) chmodSync(file, 0o600);
	} catch {
		// best effort: a read-only config file still works, it just stays world-readable
	}
	const config = parseConfig(file);
	// an unreadable shared file keeps the legacy copies, so no token is lost
	if (config) dropLegacy(legacy);
	return config ?? {};
}

/** The config when it holds a token: what `Session` needs to upload. */
export function readCloudConfig(
	options: { legacy?: string[] } = {},
): CloudConfig | undefined {
	const config = readConfig(options);
	return config.token ? config : undefined;
}

/** Token label on the cloud /tokens page, so a machine's token can be told apart. */
export function tokenName(harness: string): string {
	return `${harness} on ${hostname().replace(/\.local$/, "")}`.slice(0, 100);
}

export interface LoginRequest {
	/** The secret the extension polls with; never shown to the user. */
	code: string;
	/** What the browser page shows, so the user can match it to the terminal. */
	userCode: string;
	/** The page that approves the login (signs in or signs up first). */
	verificationUrl: string;
	/** API base the token is valid for. */
	url: string;
}

/** Mirrors `cli_user_code` in the cloud: the first 8 hex chars of sha256(code). */
export function userCodeFor(code: string): string {
	return createHash("sha256").update(code).digest("hex").slice(0, 8);
}

export function startLogin({ url }: { url?: string } = {}): LoginRequest {
	const base = cloudBaseUrl(url ?? readConfig().url);
	const code = randomBytes(32).toString("base64url");
	return {
		code,
		userCode: userCodeFor(code),
		verificationUrl: `${base}/cli/authorize?code=${encodeURIComponent(code)}`,
		url: base,
	};
}

export type LoginFailure = "expired" | "timeout" | "aborted" | "rejected";

export class LoginError extends Error {
	// a plain field, not a parameter property: Node's type stripping (the
	// local-web vite config imports core) rejects those
	readonly reason: LoginFailure;

	constructor(reason: LoginFailure, message: string) {
		super(message);
		this.name = "LoginError";
		this.reason = reason;
	}
}

// Signing up includes confirming an email address, so give the user time.
const LOGIN_TIMEOUT_MS = 15 * 60 * 1000;
const POLL_INTERVAL_MS = 2_000;

function sleep(ms: number, signal?: AbortSignal): Promise<void> {
	return new Promise((resolve) => {
		const timer = setTimeout(done, ms);
		function done() {
			clearTimeout(timer);
			signal?.removeEventListener("abort", done);
			resolve();
		}
		signal?.addEventListener("abort", done, { once: true });
	});
}

/**
 * Poll until the browser approves the request, then save the token to the
 * shared config (keeping its `url`). Network errors and server errors keep
 * polling; an expired or rejected code throws a `LoginError`.
 */
export async function waitForLogin(
	request: LoginRequest,
	{
		name,
		signal,
		timeoutMs = LOGIN_TIMEOUT_MS,
		intervalMs = POLL_INTERVAL_MS,
	}: {
		name: string;
		signal?: AbortSignal;
		timeoutMs?: number;
		intervalMs?: number;
	},
): Promise<CloudConfig> {
	const deadline = Date.now() + timeoutMs;
	while (!signal?.aborted && Date.now() < deadline) {
		let response: Response | undefined;
		try {
			response = await fetch(`${request.url}/api/cli/token`, {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({ code: request.code, name }),
				signal: AbortSignal.timeout(10_000),
			});
		} catch {
			// offline for a moment: try again on the next tick
		}

		if (response?.status === 200) {
			const body = (await response.json().catch(() => null)) as {
				token?: unknown;
			} | null;
			if (typeof body?.token !== "string") {
				throw new LoginError("rejected", "The server sent no token.");
			}
			const config: CloudConfig = {
				...readConfig(),
				url: request.url,
				token: body.token,
			};
			// the default host stays implicit, so a later default change applies
			if (config.url === DEFAULT_CLOUD_URL) delete config.url;
			writeConfig(config);
			return config;
		}
		if (response?.status === 410) {
			throw new LoginError(
				"expired",
				"The login code expired. Run login again.",
			);
		}
		if (response?.status === 400) {
			throw new LoginError("rejected", "The server rejected the login code.");
		}

		await sleep(intervalMs, signal);
	}
	if (signal?.aborted) throw new LoginError("aborted", "Login cancelled.");
	throw new LoginError(
		"timeout",
		"Timed out waiting for the browser. Run login again.",
	);
}

/**
 * Revoke the token on the cloud, then remove it from the shared config (the
 * `url` stays). The local token is removed even when the cloud is unreachable,
 * so logout always stops uploads; `revoked` says whether the cloud confirmed.
 */
export async function logout(): Promise<{
	loggedIn: boolean;
	revoked: boolean;
}> {
	const { token, ...rest } = readConfig();
	if (!token) return { loggedIn: false, revoked: false };

	let revoked = false;
	try {
		const response = await fetch(`${cloudBaseUrl(rest.url)}/api/cli/token`, {
			method: "DELETE",
			headers: { authorization: `Bearer ${token}` },
			signal: AbortSignal.timeout(10_000),
		});
		// 401: already revoked (e.g. from the /tokens page)
		revoked = response.ok || response.status === 401;
	} catch {
		revoked = false;
	}

	// keep the file, even empty: a missing one would let readConfig migrate an
	// old per-harness token back in, one this logout never revoked
	writeConfig(rest);
	return { loggedIn: true, revoked };
}

/**
 * Open a URL in the default browser; `false` when there is no opener to try
 * or `HASHTRACK_NO_BROWSER` is set (SSH sessions, tests), so the caller shows it.
 */
export function openUrl(url: string): boolean {
	if (process.env.HASHTRACK_NO_BROWSER) return false;
	const [command, args] =
		process.platform === "darwin"
			? ["open", [url]]
			: process.platform === "win32"
				? ["cmd", ["/c", "start", '""', url]]
				: ["xdg-open", [url]];
	try {
		const child = spawn(command, args, { stdio: "ignore", detached: true });
		child.on("error", () => {});
		child.unref();
		return true;
	} catch {
		return false;
	}
}
