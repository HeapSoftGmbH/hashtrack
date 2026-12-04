import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import type { StatsResult } from "./rpc";
import tui from "./tui";

interface Claim {
	append: string;
	render: (input: unknown) => unknown;
}

interface Command {
	id: string;
	title: string;
	palette?: boolean;
	slash?: { name: string };
	run: () => Promise<void>;
}

const stats: StatsResult = {
	tokens: 12_345,
	cost: 0.42,
	sessions: 3,
	turns: 9,
	records: 4,
};

let slots: Claim[];
let commands: Command[];
let toasts: Array<Record<string, unknown>>;
let spawns: unknown[][];
let statsCalls: unknown[];
let webCalls: unknown[];
let loginListener: ((event: { data: unknown }) => Promise<void>) | undefined;
let logoutResult: { loggedIn: boolean; revoked: boolean };
let cleanup: Awaited<ReturnType<typeof tui.setup>>;
let originalSpawn: typeof Bun.spawn;

const start = async (
	directory = "/repo",
	options: { failing?: boolean; failingStatsOnly?: boolean } = {},
) => {
	slots = [];
	commands = [];
	toasts = [];
	statsCalls = [];
	webCalls = [];
	loginListener = undefined;

	const fail = () => {
		throw new Error("down");
	};

	const context = {
		location: directory ? { directory } : undefined,
		app: { version: "2.2.1" },
		theme: { text: { base: "#ffffff" } },
		storage: {
			memory: <V extends object>(
				_key: string,
				initial: { initial: V },
			): readonly [V, (mutation: (draft: V) => void) => void] => {
				const value = { ...initial.initial };
				return [value, (mutation) => mutation(value)];
			},
		},
		keymap: {
			layer: (factory: () => { commands?: readonly Command[] }) => {
				commands.push(...((factory().commands ?? []) as Command[]));
			},
		},
		data: {
			on: () => () => {},
		},
		ui: {
			slot: (claim: Claim) => {
				slots.push(claim);
				return () => {};
			},
			toast: {
				show: (toast: Record<string, unknown>) => toasts.push(toast),
			},
		},
		client: {
			rpc: () => ({
				stats: async (input: unknown) => {
					statsCalls.push(input);
					if (options.failing || options.failingStatsOnly) return fail();
					return stats;
				},
				web: async (input: unknown) => {
					webCalls.push(input);
					if (options.failing) return fail();
					return {
						url: `http://127.0.0.1:4447/?dir=${encodeURIComponent(directory)}`,
					};
				},
				login: async () => {
					if (options.failing) return fail();
					return {
						verificationUrl: "https://www.hashtrack.ai/cli/authorize?code=c",
						userCode: "abcd1234",
					};
				},
				logout: async () => logoutResult,
				events: {
					on: (
						name: string,
						handler: (event: { data: unknown }) => Promise<void>,
					) => {
						if (name === "login") loginListener = handler;
						return () => {};
					},
				},
			}),
		},
	};

	cleanup = await tui.setup(context as never);
};

beforeEach(() => {
	logoutResult = { loggedIn: true, revoked: true };
	originalSpawn = Bun.spawn;
	spawns = [];
	Bun.spawn = ((command: unknown) => {
		spawns.push(command as unknown[]);
		return { exited: Promise.resolve(0) };
	}) as typeof Bun.spawn;
});

afterEach(() => {
	cleanup?.();
	cleanup = undefined;
	Bun.spawn = originalSpawn;
});

describe("hashtrack TUI part", () => {
	test("contributes the repo total to both footer slots", async () => {
		await start();

		expect(slots.map((slot) => slot.append)).toEqual([
			"prompt.footer.status",
			"home.footer.status",
		]);
		for (const slot of slots) expect(typeof slot.render).toBe("function");
		expect(statsCalls).toEqual([{ directory: "/repo" }]);
	});

	test("registers a /hashtrack command that opens the dashboard", async () => {
		await start();

		const command = commands.find((entry) => entry.slash?.name === "hashtrack");
		expect(command).toBeDefined();
		expect(command?.palette).toBe(true);

		await command?.run();

		expect(webCalls).toEqual([{ directory: "/repo" }]);
		expect(spawns).toHaveLength(1);
		const spawn = spawns[0] ?? [];
		expect(String(spawn[spawn.length - 1])).toBe(
			"http://127.0.0.1:4447/?dir=%2Frepo",
		);
		expect(toasts.at(-1)).toMatchObject({ variant: "success" });
	});

	test("omits the directory when the TUI location is unknown", async () => {
		await start("");
		await commands[0]?.run();
		expect(statsCalls[0]).toEqual({});
		expect(webCalls[0]).toEqual({});
	});

	test("reports a failed dashboard call as an error toast", async () => {
		await start("/repo", { failing: true });
		await commands[0]?.run();
		expect(toasts.at(-1)).toMatchObject({ variant: "error" });
	});

	test("stays quiet when only the first stats refresh fails", async () => {
		await start("/repo", { failingStatsOnly: true });
		// no toast on refresh failure; the footer keeps its initial zeros
		expect(toasts).toHaveLength(0);
	});

	test("/hashtrack-login opens the authorize page and reports the result", async () => {
		await start();
		const command = commands.find(
			(entry) => entry.slash?.name === "hashtrack-login",
		);
		await command?.run();

		expect(spawns.at(-1)?.at(-1)).toBe(
			"https://www.hashtrack.ai/cli/authorize?code=c",
		);
		expect(toasts.at(-1)?.message).toContain("abcd1234");

		// another client's login is not ours
		await loginListener?.({ data: { userCode: "other", status: "connected" } });
		expect(toasts).toHaveLength(1);

		const before = statsCalls.length;
		await loginListener?.({
			data: { userCode: "abcd1234", status: "connected" },
		});
		expect(toasts.at(-1)).toMatchObject({ variant: "success" });
		expect(statsCalls.length).toBe(before + 1);
	});

	test("a failed login shows its reason", async () => {
		await start();
		await commands
			.find((entry) => entry.slash?.name === "hashtrack-login")
			?.run();
		await loginListener?.({
			data: { userCode: "abcd1234", status: "failed", message: "expired" },
		});
		expect(toasts.at(-1)).toMatchObject({
			variant: "error",
			message: "Login failed: expired",
		});
	});

	test("/hashtrack-logout reports an unreachable cloud as a warning", async () => {
		await start();
		const logout = commands.find(
			(entry) => entry.slash?.name === "hashtrack-logout",
		);
		await logout?.run();
		expect(toasts.at(-1)).toMatchObject({
			variant: "success",
			message: "Logged out.",
		});

		logoutResult = { loggedIn: true, revoked: false };
		await logout?.run();
		expect(toasts.at(-1)).toMatchObject({ variant: "warning" });

		logoutResult = { loggedIn: false, revoked: false };
		await logout?.run();
		expect(toasts.at(-1)).toMatchObject({ message: "Not logged in." });
	});
});
