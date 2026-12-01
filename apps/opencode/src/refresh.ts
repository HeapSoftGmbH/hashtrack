// same cadence as the TUI footer: a fallback for turns whose events we missed
export const REFRESH_MS = 10_000;

const TURN_END_EVENTS = [
	"session.idle",
	"session.execution.succeeded",
	"session.execution.failed",
	"session.execution.interrupted",
] as const;

export type TurnEndEvent = (typeof TURN_END_EVENTS)[number];

type TurnEvents = {
	on(type: TurnEndEvent, handler: () => void): () => void;
};

/** Refreshes when a turn ends, plus on a timer for events we missed. Returns the stop. */
export function watchTurns(data: TurnEvents, refresh: () => void): () => void {
	const stops = TURN_END_EVENTS.map((type) => data.on(type, refresh));
	const timer = setInterval(refresh, REFRESH_MS);
	return () => {
		for (const stop of stops) stop();
		clearInterval(timer);
	};
}
