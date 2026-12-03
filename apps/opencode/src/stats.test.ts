import { afterEach, describe, expect, test } from "bun:test";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { AgentTurnRecord } from "@hashtrack/core";
import { repoStats } from "./stats";

const dirs: string[] = [];

const repo = (files: Record<string, string[]> = {}): string => {
	const dir = mkdtempSync(join(tmpdir(), "hashtrack-stats-"));
	dirs.push(dir);
	mkdirSync(join(dir, ".hashtrack"), { recursive: true });
	for (const [name, lines] of Object.entries(files)) {
		writeFileSync(join(dir, ".hashtrack", name), lines.join("\n"));
	}
	return dir;
};

const record = (
	sid: string,
	turns: Array<{ tok: number; cst: number }>,
): string =>
	JSON.stringify({
		t: "2026-01-01T00:00:00.000Z",
		sid,
		sn: "",
		h: "test",
		rep: "",
		mod: "test/model",
		turns: turns.map((usage, ti) => ({
			ti,
			tools: [],
			totalUsage: {
				in: 0,
				out: 0,
				cw: 0,
				cr: 0,
				tok: usage.tok,
				reason: 0,
				cst: usage.cst,
			},
		})),
	} satisfies AgentTurnRecord);

afterEach(() => {
	for (const dir of dirs.splice(0))
		rmSync(dir, { recursive: true, force: true });
});

describe("repoStats", () => {
	test("empty repo has zero totals", async () => {
		expect(await repoStats(repo())).toEqual({
			tokens: 0,
			cost: 0,
			sessions: 0,
			turns: 0,
			records: 0,
		});
	});

	test("caches totals until a file changes", async () => {
		const dir = repo({
			"usage.jsonl": [record("ses-1", [{ tok: 1, cst: 0.01 }])],
		});

		const first = await repoStats(dir);
		expect(await repoStats(dir)).toBe(first);

		writeFileSync(
			join(dir, ".hashtrack", "usage.jsonl"),
			`${record("ses-1", [{ tok: 12_345, cst: 0.02 }])}\n`,
		);
		expect((await repoStats(dir)).tokens).toBe(12_345);
	});

	test("sums tokens and cost across pending and synced records", async () => {
		const dir = repo({
			"usage.jsonl": [
				record("ses-1", [
					{ tok: 100, cst: 0.1 },
					{ tok: 50, cst: 0.05 },
				]),
			],
			"synced.jsonl": [
				record("ses-1", [{ tok: 25, cst: 0.02 }]),
				record("ses-2", [{ tok: 10, cst: 0.01 }]),
			],
		});

		const stats = await repoStats(dir);
		expect(stats).toMatchObject({
			tokens: 185,
			// one session appears in both files: deduped by id
			sessions: 2,
			turns: 4,
			records: 3,
		});
		expect(stats.cost).toBeCloseTo(0.18, 10);
	});

	test("malformed lines and missing usage are skipped", async () => {
		const dir = repo({
			"usage.jsonl": [
				"{ not json",
				JSON.stringify({ sid: "ses-1", h: "test", turns: [] }),
				JSON.stringify({ sid: "ses-2", h: "test" }),
			],
		});

		expect(await repoStats(dir)).toMatchObject({
			sessions: 2,
			turns: 0,
			tokens: 0,
		});
	});

	test("prefers cloud totals and falls back to local ones", async () => {
		const dir = repo({
			"usage.jsonl": [record("ses-1", [{ tok: 100, cst: 0.1 }])],
		});
		const originalFetch = globalThis.fetch;
		const calls: string[] = [];
		globalThis.fetch = (async (input: string | URL | Request) => {
			calls.push(String(input));
			return Response.json({ tokens: 900, cost: 0.9 });
		}) as unknown as typeof fetch;

		try {
			const stats = await repoStats(dir, {
				url: "https://api.example.com",
				token: "tok",
			});
			expect(stats).toMatchObject({ tokens: 900, sessions: 1, turns: 1 });
			expect(stats.cost).toBeCloseTo(0.9, 10);
			expect(calls[0]).toContain("/api/project?rep=");

			globalThis.fetch = (async () =>
				new Response("nope", { status: 500 })) as unknown as typeof fetch;
			const local = await repoStats(dir, {
				url: "https://api.example.com",
				token: "tok",
			});
			expect(local.tokens).toBe(100);
			expect(local.cost).toBeCloseTo(0.1, 10);
		} finally {
			globalThis.fetch = originalFetch;
		}
	});
});
