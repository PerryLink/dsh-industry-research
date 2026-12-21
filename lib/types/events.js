/**
 * Typed Cordis events emitted after a tool commits its artifacts. These are
 * live observability events (other plugins may listen); they are NOT appended
 * to the session log. The durable record is the workspace artifacts
 * themselves, and model-visible tool results ride the durable `tool/result`
 * session event; out-of-repo `industry-research/*` session events would only
 * ever be skippable log noise, so none are appended.
 * @module dsh-industry-research/events
 */
export {};
//# sourceMappingURL=events.js.map