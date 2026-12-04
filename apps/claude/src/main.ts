import { spawn } from "node:child_process";
import { join } from "node:path";
import {
	LoginError,
	logout,
	openUrl,
	readCloudProject,
	repoIdentity,
	repoRoot,
	repoTally,
	startLogin,
	tokenName,
	waitForLogin,
} from "@hashtrack/core";
import {
	type Action,
	type HookInput,
	readCloudConfig,
	runHook,
	stateDir,
} from "./hook";
import { usageSummary } from "./summary";

const ACTIONS: Action[] = ["start", "stop", "subagent-stop", "end", "sync"];

async function readStdin(): Promise<string> {
	if (process.stdin.isTTY) return "";
	const chunks: Buffer[] = [];
	for await (const chunk of process.stdin) chunks.push(chunk as Buffer);
	return Buffer.concat(chunks).toString("utf8");
}

async function main(): Promise<void> {
	// Not a hook: the UI module (hooks/register.tsx) runs
	// `node dist/hook.js totals [session-id]` in the session's directory and
	// draws the JSON it prints.
	if (process.argv[2] === "totals") {
		const summary = usageSummary(
			repoTally(repoRoot(process.cwd()), join(stateDir(), "totals")),
			process.argv[3],
		);
		// With cloud sync configured, the repo total comes from the project
		// summary instead; the session line stays local.
		const cloud = readCloudConfig();
		if (cloud?.token) {
			const remote = await readCloudProject(cloud, repoIdentity());
			if (remote) summary.repo = { tokens: remote.tokens, cost: remote.cost };
		}
		process.stdout.write(JSON.stringify(summary));
		return;
	}

	// Not hooks either: the UI module's /hashtrack-login and /hashtrack-logout.
	// Each prints one JSON object per line.
	if (process.argv[2] === "login") {
		await login();
		return;
	}
	if (process.argv[2] === "logout") {
		writeLine(await logout());
		return;
	}

	const action = process.argv[2] as Action;
	if (!ACTIONS.includes(action)) return;

	let input: HookInput = {};
	if (action === "sync") {
		input = { cwd: process.argv[3] };
	} else {
		try {
			input = JSON.parse(await readStdin());
		} catch {
			return;
		}
	}

	const result = await runHook(action, input);
	if (result.output) process.stdout.write(JSON.stringify(result.output));

	if (result.upload) uploadInBackground(input.cwd ?? process.cwd());
}

function writeLine(value: object): void {
	process.stdout.write(`${JSON.stringify(value)}\n`);
}

/** Upload outside the hook: detached, so neither the prompt nor a `claude -p` teardown waits for (or kills) the network request. */
function uploadInBackground(cwd: string): void {
	if (!process.argv[1]) return;
	spawn(process.execPath, [process.argv[1], "sync", cwd], {
		detached: true,
		stdio: "ignore",
	}).unref();
}

/**
 * `{"status":"pending",verificationUrl,userCode}` at once, then
 * `{"status":"connected"}` or `{"status":"failed",message}` when the browser
 * finishes (signing up included) or the code expires.
 */
async function login(): Promise<void> {
	const request = startLogin();
	openUrl(request.verificationUrl);
	writeLine({
		status: "pending",
		verificationUrl: request.verificationUrl,
		userCode: request.userCode,
	});
	try {
		await waitForLogin(request, { name: tokenName("claude") });
	} catch (error) {
		writeLine({
			status: "failed",
			message: error instanceof LoginError ? error.message : String(error),
		});
		return;
	}
	// what this repo recorded before the login goes up now
	uploadInBackground(process.cwd());
	writeLine({ status: "connected" });
}

// tracking must never break the user's session: swallow everything, exit 0
main().catch(() => {});
