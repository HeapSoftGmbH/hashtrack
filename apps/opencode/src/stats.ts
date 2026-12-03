import {
	type CloudConfig,
	readCloudProject,
	repoIdentity,
	repoRoot,
	repoTally,
	type UsageTally,
} from "@hashtrack/core";

export interface RepoStats {
	tokens: number;
	cost: number;
	sessions: number;
	turns: number;
	records: number;
}

// core hands back the same tally while no log file changed
const cache = new WeakMap<UsageTally, RepoStats>();

/**
 * Totals for one repository. The session/turn/record counts come from every
 * local record in `.hashtrack` (pending `usage.jsonl` plus archived
 * `synced.jsonl`). With cloud configured, tokens and cost come from the cloud
 * project instead, so the badge includes usage from other machines and
 * contributors; a failed request falls back to the local totals.
 *
 * The TUI polls this while it is open; the local tally is cached by core and
 * only reads bytes appended since the last call.
 */
export async function repoStats(
	directory?: string,
	cloud?: CloudConfig,
): Promise<RepoStats> {
	const tally = repoTally(repoRoot(directory));
	let stats = cache.get(tally);
	if (!stats) {
		stats = {
			tokens: tally.tokens,
			cost: tally.cost,
			sessions: tally.sessions.size,
			turns: tally.turns,
			records: tally.records,
		};
		cache.set(tally, stats);
	}

	if (!cloud?.token) return stats;

	const remote = await readCloudProject(cloud, repoIdentity(directory));
	return remote
		? { ...stats, tokens: remote.tokens, cost: remote.cost }
		: stats;
}
