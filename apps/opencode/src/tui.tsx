/** @jsxImportSource @opentui/solid */

import { hashtrackColor, hashtrackMark } from "@hashtrack/lib";
import { Plugin } from "@opencode/plugin/tui";
import { hashtrackText } from "./format";
import { watchTurns } from "./refresh";
import {
	Hashtrack,
	type LoginEvent,
	type LoginResult,
	type LogoutResult,
	type StatsResult,
} from "./rpc";
import { openInBrowser } from "./web";

// OpenTUI's span renders a text node that takes `fg`, but its props type omits it
const brandColor = { fg: hashtrackColor };

export default Plugin.define({
	id: "hashtrack.tui",
	async setup(context) {
		const directory = context.location?.directory;
		const [stats, updateStats] = context.storage.memory("repo", {
			initial: { tokens: 0, cost: 0, sessions: 0 },
		});

		const refresh = async () => {
			try {
				const result = (await context.client
					.rpc(Hashtrack)
					.stats(directory ? { directory } : {})) as StatsResult;
				updateStats((draft) => {
					draft.tokens = result.tokens;
					draft.cost = result.cost;
					draft.sessions = result.sessions;
				});
			} catch {
				// server unreachable or no records yet: keep the last known totals
			}
		};

		await refresh();

		const stopTurns = watchTurns(context.data, () => void refresh());

		// the code of the login this TUI started; the server reports every login
		let pendingLogin: string | undefined;
		const stopLogin = context.client
			.rpc(Hashtrack)
			.events.on("login", async (event) => {
				const data = event.data as unknown as LoginEvent;
				if (data.userCode !== pendingLogin) return;
				pendingLogin = undefined;
				if (data.status === "connected") {
					context.ui.toast.show({
						title: "Hashtrack",
						message: "Logged in. Usage now syncs to the cloud.",
						variant: "success",
					});
					await refresh();
				} else {
					context.ui.toast.show({
						title: "Hashtrack",
						message: `Login failed: ${data.message ?? "unknown error"}`,
						variant: "error",
					});
				}
			});

		const slots = [
			context.ui.slot({
				append: "prompt.footer.status",
				render: () => (
					<text fg={context.theme.text.base}>
						<span {...brandColor}>{hashtrackMark}</span>{" "}
						{hashtrackText(stats.tokens, stats.cost)}
					</text>
				),
			}),
			context.ui.slot({
				append: "home.footer.status",
				render: () => (
					<text fg={context.theme.text.base}>
						<span {...brandColor}>{hashtrackMark}</span>{" "}
						{hashtrackText(stats.tokens, stats.cost)}
					</text>
				),
			}),
		];

		context.keymap.layer(() => ({
			mode: "global",
			priority: 10,
			commands: [
				{
					id: "hashtrack.dashboard",
					title: "Hashtrack: open dashboard",
					description: "Show detailed token and cost stats for this repository",
					group: "Hashtrack",
					palette: true,
					slash: { name: "hashtrack" },
					run: async () => {
						try {
							const result = (await context.client
								.rpc(Hashtrack)
								.web(directory ? { directory } : {})) as { url: string };
							openInBrowser(result.url);
							context.ui.toast.show({
								title: "Hashtrack",
								message: result.url,
								variant: "success",
							});
						} catch (error) {
							context.ui.toast.show({
								title: "Hashtrack",
								message: `Could not open the dashboard: ${String(error)}`,
								variant: "error",
							});
						}
					},
				},
				{
					id: "hashtrack.login",
					title: "Hashtrack: log in",
					description:
						"Connect to your hashtrack cloud account (sign up if you have none) to sync usage",
					group: "Hashtrack",
					palette: true,
					slash: { name: "hashtrack-login" },
					run: async () => {
						try {
							const result = (await context.client
								.rpc(Hashtrack)
								.login({})) as LoginResult;
							pendingLogin = result.userCode;
							openInBrowser(result.verificationUrl);
							context.ui.toast.show({
								title: "Hashtrack",
								message: `Confirm code ${result.userCode} in your browser: ${result.verificationUrl}`,
								variant: "info",
								duration: 60_000,
							});
						} catch (error) {
							context.ui.toast.show({
								title: "Hashtrack",
								message: `Could not start the login: ${String(error)}`,
								variant: "error",
							});
						}
					},
				},
				{
					id: "hashtrack.logout",
					title: "Hashtrack: log out",
					description:
						"Stop syncing to the cloud and revoke this machine's token",
					group: "Hashtrack",
					palette: true,
					slash: { name: "hashtrack-logout" },
					run: async () => {
						try {
							pendingLogin = undefined;
							const result = (await context.client
								.rpc(Hashtrack)
								.logout({})) as LogoutResult;
							context.ui.toast.show({
								title: "Hashtrack",
								message: !result.loggedIn
									? "Not logged in."
									: result.revoked
										? "Logged out."
										: "Logged out here, but the cloud was unreachable. Revoke the token on the tokens page.",
								variant:
									result.loggedIn && !result.revoked ? "warning" : "success",
							});
							await refresh();
						} catch (error) {
							context.ui.toast.show({
								title: "Hashtrack",
								message: `Could not log out: ${String(error)}`,
								variant: "error",
							});
						}
					},
				},
			],
		}));

		return () => {
			stopLogin();
			stopTurns();
			for (const dispose of slots) dispose();
		};
	},
});
