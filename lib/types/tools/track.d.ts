/**
 * The `industry_track` tool: track public-source policy and news for one
 * industry through `ctx.web` (never a hand-rolled fetch). Searches per topic,
 * applies the host allow/block lists and the `since` filter, fetches page
 * snapshots for a SHA-256 provenance hash within the configured fetch budget,
 * and merges the surviving entries into `timeline.jsonl` (dedupe by
 * normalized URL, capped by `timelineMaxEntries`). Fails loud when the web
 * capability is unreachable; never fabricates an entry.
 * @module dsh-industry-research/tools/track
 */
import type { Context } from '@deepseek-ai/cordis';
import type { ResolvedConfig } from '../config.js';
import type { TimelineEntry } from '../timeline.js';
import type { ResearchStateDelta } from '../research-state.js';
/** The canonical value returned by `industry_track`. */
export interface IndustryTrackValue {
    industry: string;
    /** Absolute path of `timeline.jsonl`. */
    path: string;
    /** Entries appended by this call. */
    added: TimelineEntry[];
    /** Batch candidates dropped as duplicates of already-tracked URLs. */
    duplicates: number;
    /** Candidates dropped by the source allow/block lists. */
    blocked: number;
    /** Candidates dropped by the `since` filter. */
    tooOld: number;
    /** Sources whose snapshot fetch failed (kept as citation-only entries). */
    fetchFailed: Array<{
        url: string;
        note: string;
    }>;
    /** Topics whose search provider reported `truncated` (more results existed than maxResults). */
    searchTruncated: string[];
    /** Total entries retained after the merge. */
    total: number;
    /** Whether the retention cap dropped older entries. */
    truncated: boolean;
    /** Corrupt pre-existing lines skipped while reading the store. */
    corruptSkipped: number;
    /** Incremental "vs last run" summary. */
    delta: ResearchStateDelta;
    /** Present when the call was accepted for background execution. */
    background?: {
        jobId: string;
        note: string;
    };
}
/**
 * Build the `industry_track` tool definition.
 * @param ctx - the plugin context (event emission + optional web lookup).
 * @param config - the resolved plugin config.
 * @returns the tool definition to register.
 */
export declare function buildIndustryTrackTool(ctx: Context, config: ResolvedConfig): import("@deepseek-ai/dsh-tools").ToolDefinition;
//# sourceMappingURL=track.d.ts.map