/**
 * The per-industry timeline store (`timeline.jsonl`): one JSON entry per line,
 * appended by `industry_track`, deduplicated by normalized URL, and capped by
 * `timelineMaxEntries` (oldest entries dropped first). Pure file store — the
 * web retrieval policy lives in `tools/track.ts`.
 * @module dsh-industry-research/timeline
 */
/** Evidence category labels for timeline entries. */
export declare const EVIDENCE_CATEGORIES: readonly ["confirmed-catalyst", "market-narrative", "forum-buzz", "technical-confirmation", "macro-amplifier", "background-noise"];
/** One legal evidence category. */
export type EvidenceCategory = (typeof EVIDENCE_CATEGORIES)[number];
/** One timeline entry: a dated, sourced industry event. */
export type TimelineEntry = {
    /** Event date (ISO-8601) from the source's publication time; null when the provider gave none. */
    date: string | null;
    /** Headline. */
    title: string;
    /** Source URL (citation). */
    url: string;
    /** Short summary (search snippet); null when unavailable. */
    summary: string | null;
    /** SHA-256 of the fetched page snapshot; null when the snapshot fetch failed or was outside the fetch budget. */
    snapshotHash: string | null;
    /** ISO-8601 time this entry was captured by `industry_track`. */
    capturedAt: string;
    /** Search topics that surfaced this entry. */
    topics: string[];
    /** Optional caveat (e.g. why the snapshot hash is missing). */
    note?: string;
    /** Optional evidence category; validated against {@link EVIDENCE_CATEGORIES} on write. */
    evidenceCategory?: EvidenceCategory;
    /** Final URL after redirects, when it differs from the requested URL. */
    finalUrl?: string;
    /** Registered sources.json ref for the page or search snippet backing this entry. */
    sourceRef?: string;
    /** Industry-root-relative stored snapshot path (when the fulfilled page was stored). */
    snapshotPath?: string;
    /** True when the provider capped the fetched body that produced snapshotHash. */
    snapshotTruncated?: boolean;
    /** Version number when this URL's snapshot hash changed (first entry has no version). */
    version?: number;
    /** The previous snapshot hash this version supersedes. */
    contentChangedFrom?: string;
    /** How the date was normalized (relative provider age, or unavailable). */
    dateNote?: string;
};
/** The normalized publication date plus a human note when it was approximated. */
export interface NormalizedDate {
    /** ISO-8601 date string, or null when the provider supplied nothing usable. */
    date: string | null;
    /** True when a relative age was converted against the capture time. */
    approximate: boolean;
    /** Explanation for an approximated/unavailable date, when any. */
    note?: string;
}
/**
 * Normalize a provider-supplied publication value. DSH's web seam documents
 * `publishedAt` as ISO-8601, but some search providers forward a relative
 * `page_age` (for example "3 days ago"); filter logic must not silently treat
 * that as an absent date, and the stored entry must say when it was derived.
 * @param value - raw provider value.
 * @param capturedAt - ISO-8601 capture time used as the anchor for relative ages.
 * @returns the normalized date and any caveat.
 */
export declare function normalizePublishedAt(value: string | null | undefined, capturedAt: string): NormalizedDate;
/** The outcome of merging a batch into the store. */
export interface TimelineMerge {
    /** Entries actually appended (new URLs). */
    added: TimelineEntry[];
    /** Batch entries dropped because their URL was already tracked. */
    duplicates: number;
    /** Total entries in the store after the merge. */
    total: number;
    /** Whether the cap dropped older entries during this merge. */
    truncated: boolean;
}
/**
 * Normalize a URL for dedupe: lowercase scheme and host, strip default ports,
 * strip a lone trailing slash on the path. Unparseable URLs are returned
 * verbatim (dedupe then falls back to exact string equality).
 * @param url - the raw URL.
 * @returns the normalized dedupe key.
 */
export declare function normalizeUrl(url: string): string;
/**
 * Decide whether a source URL passes the host allow/block lists. Entries are
 * host suffixes (`gov.cn` matches `www.gov.cn`) or URL prefixes
 * (`https://www.gov.cn/zhengce/`). The blocklist wins. An empty allowlist
 * allows every host.
 * @param url - the candidate URL.
 * @param allowlist - configured allow entries.
 * @param blocklist - configured block entries.
 * @returns whether the URL may be tracked.
 */
export declare function sourceAllowed(url: string, allowlist: readonly string[], blocklist: readonly string[]): boolean;
/**
 * Read a timeline store, tolerating a missing file. Corrupt lines are skipped
 * and counted (never silently: the caller surfaces the count), because a
 * single torn line must not drop the rest of a durable log.
 * @param path - absolute path of the JSONL file.
 * @returns the parsed entries plus the number of skipped corrupt lines.
 */
export declare function readTimeline(path: string): Promise<{
    entries: TimelineEntry[];
    corrupt: number;
}>;
/**
 * Validate an evidence category against the legal enum. Absent categories are
 * legal; an illegal value fails loud so a mistyped label never lands in the
 * durable store.
 * @param value - the candidate category.
 * @returns validation problems (empty when valid).
 */
export declare function validateEvidenceCategory(value: unknown): string[];
/** Serialize timeline merges per path so concurrent tools never overwrite each other. */
export declare function mergeTimeline(path: string, batch: readonly TimelineEntry[], maxEntries: number): Promise<TimelineMerge>;
//# sourceMappingURL=timeline.d.ts.map