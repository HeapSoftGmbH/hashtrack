import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import {
	existsSync,
	mkdirSync,
	mkdtempSync,
	readFileSync,
	rmSync,
	statSync,
	writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { Server } from "bun";
import {
	configFile,
	LoginError,
	logout,
	readCloudConfig,
	readConfig,
	Session,
	startLogin,
	tokenName,
	userCodeFor,
	waitForLogin,
	writeConfig,
} from "./index";

let dir: string;
let prevConfigDir: string | undefined;

beforeEach(() => {
	dir = mkdtempSync(join(tmpdir(), "hashtrack-auth-"));
	prevConfigDir = process.env.HASHTRACK_CONFIG_DIR;
	process.env.HASHTRACK_CONFIG_DIR = join(dir, "shared");
});

afterEach(() => {
	if (prevConfigDir === undefined) delete process.env.HASHTRACK_CONFIG_DIR;
	else process.env.HASHTRACK_CONFIG_DIR = prevConfigDir;
	rmSync(dir, { recursive: true, force: true });
});

const legacyFile = (name: string, content?: string) => {
	const file = join(dir, name, "config.json");
	mkdirSync(join(dir, name), { recursive: true });
	if (content !== undefined) writeFileSync(file, content);
	return file;
};

const savedConfig = () => JSON.parse(readFileSync(configFile(), "utf8"));

describe("shared config", () => {
	test("reads nothing when no config exists", () => {
		expect(readConfig()).toEqual({});
		expect(readCloudConfig()).toBeUndefined();
	});

	test("writes owner-only and reads it back", () => {
		writeConfig({ token: "ht_a", url: "http://localhost:5173" });
		expect(statSync(configFile()).mode & 0o777).toBe(0o600);
		expect(readCloudConfig()).toEqual({
			token: "ht_a",
			url: "http://localhost:5173",
		});
	});

	test("reading an owner-only file writes nothing to it", async () => {
		writeConfig({ token: "ht_a" });
		const before = statSync(configFile()).ctimeMs;
		await Bun.sleep(20);
		readConfig();
		expect(statSync(configFile()).ctimeMs).toBe(before);
	});

	test("a url without a token is config, not cloud config", () => {
		writeConfig({ url: "http://localhost:5173" });
		expect(readConfig()).toEqual({ url: "http://localhost:5173" });
		expect(readCloudConfig()).toBeUndefined();
	});

	test("moves the first legacy file into the shared one and deletes the rest", () => {
		const first = legacyFile("pi", '{"token":"ht_pi"}');
		const second = legacyFile("witness", '{"token":"wit_old"}');
		expect(readCloudConfig({ legacy: [first, second] })).toEqual({
			token: "ht_pi",
		});
		expect(savedConfig()).toEqual({ token: "ht_pi" });
		expect(existsSync(first)).toBe(false);
		expect(existsSync(second)).toBe(false);
	});

	test("the shared file wins over legacy files, which are removed", () => {
		writeConfig({ token: "ht_shared" });
		const legacy = legacyFile("pi", '{"token":"ht_pi"}');
		expect(readCloudConfig({ legacy: [legacy] })?.token).toBe("ht_shared");
		expect(existsSync(legacy)).toBe(false);
	});

	test("an unreadable shared file keeps the legacy files", () => {
		mkdirSync(process.env.HASHTRACK_CONFIG_DIR ?? "", { recursive: true });
		writeFileSync(configFile(), "not json");
		const legacy = legacyFile("pi", '{"token":"ht_pi"}');
		expect(readCloudConfig({ legacy: [legacy] })).toBeUndefined();
		expect(existsSync(legacy)).toBe(true);
	});

	test("an unreadable legacy file is left alone", () => {
		const legacy = legacyFile("pi", "not json");
		expect(readCloudConfig({ legacy: [legacy] })).toBeUndefined();
		expect(existsSync(legacy)).toBe(true);
		expect(existsSync(configFile())).toBe(false);
	});
});

test("tokenName names the harness and the machine", () => {
	expect(tokenName("pi")).toMatch(/^pi on \S+/);
});

describe("login", () => {
	let server: Server<undefined>;
	let approvedCodes: Set<string>;
	let tokenRequests: Array<{ code: string; name: string }>;
	let revoked: string[];
	let status: number | undefined;

	beforeEach(() => {
		approvedCodes = new Set();
		tokenRequests = [];
		revoked = [];
		status = undefined;
		server = Bun.serve({
			port: 0,
			fetch: async (request) => {
				const url = new URL(request.url);
				if (url.pathname !== "/api/cli/token")
					return new Response(null, { status: 404 });
				if (request.method === "DELETE") {
					const token = request.headers.get("authorization")?.slice(7) ?? "";
					if (token !== "ht_live") return Response.json({}, { status: 401 });
					revoked.push(token);
					return new Response(null, { status: 204 });
				}
				const body = (await request.json()) as { code: string; name: string };
				tokenRequests.push(body);
				if (status) return Response.json({}, { status });
				if (!approvedCodes.has(body.code))
					return Response.json({ status: "pending" }, { status: 202 });
				approvedCodes.delete(body.code);
				return Response.json({ token: "ht_live" });
			},
		});
	});

	afterEach(() => server.stop(true));

	const base = () => `http://localhost:${server.port}`;

	test("startLogin points at the authorize page with a matching user code", () => {
		const request = startLogin({ url: `${base()}/` });
		expect(request.url).toBe(base());
		expect(request.userCode).toBe(userCodeFor(request.code));
		expect(request.userCode).toMatch(/^[0-9a-f]{8}$/);
		expect(request.verificationUrl).toBe(
			`${base()}/cli/authorize?code=${request.code}`,
		);
	});

	test("startLogin uses the configured url", () => {
		writeConfig({ url: base() });
		expect(startLogin().url).toBe(base());
	});

	test("polls until approved, then saves the token with its url", async () => {
		const request = startLogin({ url: base() });
		const done = waitForLogin(request, { name: "pi on box", intervalMs: 5 });
		await Bun.sleep(30);
		approvedCodes.add(request.code);
		const config = await done;

		expect(config).toEqual({ url: base(), token: "ht_live" });
		expect(savedConfig()).toEqual({ url: base(), token: "ht_live" });
		expect(statSync(configFile()).mode & 0o777).toBe(0o600);
		expect(tokenRequests.length).toBeGreaterThan(1);
		expect(tokenRequests[0]).toEqual({ code: request.code, name: "pi on box" });
	});

	test("an expired code throws", async () => {
		status = 410;
		const request = startLogin({ url: base() });
		const error = await waitForLogin(request, {
			name: "x",
			intervalMs: 5,
		}).catch((e) => e);
		expect(error).toBeInstanceOf(LoginError);
		expect(error.reason).toBe("expired");
		expect(existsSync(configFile())).toBe(false);
	});

	test("server errors keep polling until the timeout", async () => {
		status = 500;
		const error = await waitForLogin(startLogin({ url: base() }), {
			name: "x",
			intervalMs: 5,
			timeoutMs: 40,
		}).catch((e) => e);
		expect(error.reason).toBe("timeout");
		expect(tokenRequests.length).toBeGreaterThan(1);
	});

	test("an abort stops polling", async () => {
		const controller = new AbortController();
		const done = waitForLogin(startLogin({ url: base() }), {
			name: "x",
			intervalMs: 1_000,
			signal: controller.signal,
		}).catch((e) => e);
		await Bun.sleep(20);
		controller.abort();
		expect((await done).reason).toBe("aborted");
	});

	test("logout revokes the token and keeps the url", async () => {
		writeConfig({ url: base(), token: "ht_live" });
		expect(await logout()).toEqual({ loggedIn: true, revoked: true });
		expect(revoked).toEqual(["ht_live"]);
		expect(savedConfig()).toEqual({ url: base() });
	});

	test("logout of an already revoked token still clears it", async () => {
		writeConfig({ url: base(), token: "ht_gone" });
		expect(await logout()).toEqual({ loggedIn: true, revoked: true });
		expect(readCloudConfig()).toBeUndefined();
	});

	test("logout clears the token even when the cloud is unreachable", async () => {
		writeConfig({ token: "ht_live", url: "http://127.0.0.1:1" });
		expect(await logout()).toEqual({ loggedIn: true, revoked: false });
		expect(readCloudConfig()).toBeUndefined();
		expect(savedConfig()).toEqual({ url: "http://127.0.0.1:1" });
	});

	test("a logged-out token is not revived from a legacy file", async () => {
		writeConfig({ url: base(), token: "ht_live" });
		// pi's old file, which a logout from another harness cannot see
		const legacy = legacyFile("pi", '{"token":"ht_old"}');
		await logout();
		expect(readCloudConfig({ legacy: [legacy] })).toBeUndefined();
		expect(existsSync(legacy)).toBe(false);
	});

	test("logout without a token is a no-op", async () => {
		expect(await logout()).toEqual({ loggedIn: false, revoked: false });
	});
});

describe("Session.setCloud", () => {
	test("a session created without cloud starts uploading after setCloud", async () => {
		const cwd = mkdtempSync(join(tmpdir(), "hashtrack-cloud-"));
		const prevDir = process.env.HASHTRACK_DIR;
		process.env.HASHTRACK_DIR = join(cwd, ".hashtrack");
		const received: unknown[] = [];
		const server = Bun.serve({
			port: 0,
			fetch: async (request) => {
				received.push(await request.json());
				return Response.json({ inserted: 1 });
			},
		});
		try {
			const session = new Session({ sessionId: "s", harness: "test", cwd });
			const usage = { in: 0, out: 0, cw: 0, cr: 0, tok: 1, reason: 0, cst: 0 };
			session.addTurn({ tools: [], totalUsage: usage });
			await session.flush();
			expect(received).toHaveLength(0);

			session.setCloud({
				token: "ht_live",
				url: `http://localhost:${server.port}`,
			});
			await session.syncPending();
			expect(received).toHaveLength(1);

			session.setCloud(undefined);
			session.addTurn({ tools: [], totalUsage: usage });
			await session.flush();
			expect(received).toHaveLength(1);
		} finally {
			server.stop(true);
			if (prevDir === undefined) delete process.env.HASHTRACK_DIR;
			else process.env.HASHTRACK_DIR = prevDir;
			rmSync(cwd, { recursive: true, force: true });
		}
	});
});
