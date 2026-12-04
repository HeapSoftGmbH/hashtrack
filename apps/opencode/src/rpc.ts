import { Rpc } from "@opencode/plugin/rpc";

const scope = {
	type: "object",
	properties: { directory: { type: "string" } },
	additionalProperties: false,
} as const;

const statsOutput = {
	type: "object",
	properties: {
		tokens: { type: "number" },
		cost: { type: "number" },
		sessions: { type: "number" },
		turns: { type: "number" },
		records: { type: "number" },
	},
	required: ["tokens", "cost", "sessions", "turns", "records"],
	additionalProperties: false,
} as const;

const webOutput = {
	type: "object",
	properties: { url: { type: "string" } },
	required: ["url"],
	additionalProperties: false,
} as const;

const empty = {
	type: "object",
	properties: {},
	additionalProperties: false,
} as const;

const loginOutput = {
	type: "object",
	properties: {
		verificationUrl: { type: "string" },
		userCode: { type: "string" },
	},
	required: ["verificationUrl", "userCode"],
	additionalProperties: false,
} as const;

const logoutOutput = {
	type: "object",
	properties: {
		loggedIn: { type: "boolean" },
		revoked: { type: "boolean" },
	},
	required: ["loggedIn", "revoked"],
	additionalProperties: false,
} as const;

const loginEvent = {
	type: "object",
	properties: {
		userCode: { type: "string" },
		status: { type: "string", enum: ["connected", "failed"] },
		message: { type: "string" },
	},
	required: ["userCode", "status"],
	additionalProperties: false,
} as const;

export interface StatsResult {
	tokens: number;
	cost: number;
	sessions: number;
	turns: number;
	records: number;
}

export interface WebResult {
	url: string;
}

export interface LoginResult {
	/** Open this in the browser; it signs in (or up) and approves the login. */
	verificationUrl: string;
	/** Shown next to the URL so the user can match it on the page. */
	userCode: string;
}

export interface LogoutResult {
	loggedIn: boolean;
	/** Whether the cloud confirmed the revoke; the local token is gone either way. */
	revoked: boolean;
}

/** Emitted once a `login` finishes; matched to its request by `userCode`. */
export interface LoginEvent {
	userCode: string;
	status: "connected" | "failed";
	message?: string;
}

/** Methods the hashtrack server part exposes to the TUI, the desktop app, and any client. */
export const Hashtrack = Rpc.define({
	id: "hashtrack",
	methods: {
		stats: { input: scope, output: statsOutput },
		web: { input: scope, output: webOutput },
		/** Start a browser login; completion arrives as the `login` event. */
		login: { input: empty, output: loginOutput },
		logout: { input: empty, output: logoutOutput },
	},
	events: {
		login: { schema: loginEvent },
	},
});
