/**
 * The per-industry source registry (`sources.json`). Every artifact a metric
 * or claim may cite — a user note, a supplied data file, a fetched page — is
 * registered here with a stable ref (`S1`, `S2`, …), its origin (workspace
 * path or URL), a provenance `kind`, and a SHA-256 content hash, so reports
 * can render a source-traceability appendix and byte-level checks can replay.
 *
 * The `kind` is what keeps a model-authored note from masquerading as
 * external evidence: `model-note` entries may be cited by prose, never by a
 * numeric value; `search-snippet` entries carry `contentKind: 'snippet'` and
 * are annotated as an unfetched summary by report/validation code.
 * @module dsh-industry-research/sources
 */
/** The provenance kinds a registered source can carry. */
export declare const SOURCE_KINDS: readonly ["model-note", "search-snippet", "fetched-page", "workspace-file"];
/** One source provenance kind. */
export type SourceKind = (typeof SOURCE_KINDS)[number];
/** The content form of a registered source (a search snippet is not the page). */
export type SourceContentKind = 'snippet';
/** One registered source. */
export type SourceEntry = {
    /** Stable citation ref (e.g. `S1`). */
    ref: string;
    /** Where the content came from: an absolute workspace path or a URL. */
    origin: string;
    /**
     * Provenance kind. Absent only on registries written by versions before
     * source typing; such legacy entries fail citation checks until re-registered.
     */
    kind?: SourceKind;
    /** Content form when it is not the full source document (currently `snippet`). */
    contentKind?: SourceContentKind;
    /** SHA-256 of the registered content snapshot. */
    sha256: string;
    /** ISO-8601 time the snapshot was registered. */
    capturedAt: string;
    /** Optional human note (e.g. the page title). */
    note?: string;
    /** Industry-root-relative stored snapshot path for a fetched page. */
    contentPath?: string;
    /** UTF-8 byte length of the hashed content. */
    bytes?: number;
    /** True when the provider capped the fetched body that was stored. */
    truncated?: boolean;
    /** Final URL after redirects, when it differs from `origin`. */
    finalUrl?: string;
};
/** The on-disk registry shape. */
export type SourceRegistry = {
    /** Next ref number (refs are never reused). */
    next: number;
    items: SourceEntry[];
};
/** SHA-256 hex digest of a UTF-8 string. */
export declare function sha256Of(content: string): string;
/**
 * Load a registry from disk, tolerating a missing file (empty registry).
 * A corrupt file fails loud — durable data must not be silently dropped.
 * @param path - absolute path of the registry JSON.
 * @returns the parsed registry, or a fresh one when the file does not exist.
 */
export declare function loadSources(path: string): Promise<SourceRegistry>;
/**
 * Persist a registry, creating the parent directory.
 * @param path - absolute path of the registry JSON.
 * @param registry - the registry to write.
 */
export declare function serializeSources(registry: SourceRegistry): string;
export declare function saveSources(path: string, registry: SourceRegistry): Promise<string>;
/** Provenance options for {@link registerSource}. */
export interface RegisterSourceOptions {
    /** Provenance kind; defaults to `workspace-file` for direct callers. */
    kind?: SourceKind;
    /** Content form when the content is only a snippet. */
    contentKind?: SourceContentKind;
    /** Industry-root-relative stored snapshot path for a fetched page. */
    contentPath?: string;
    /** UTF-8 byte length of the hashed content. */
    bytes?: number;
    /** True when the provider capped the fetched body that was stored. */
    truncated?: boolean;
    /** Final URL after redirects, when it differs from `origin`. */
    finalUrl?: string;
}
/**
 * Register one source and return its ref. Re-registering the same origin
 * refreshes the hash/timestamp/kind of the existing entry instead of
 * duplicating it, so refs stay stable across re-runs (and a snippet can
 * upgrade to a fetched page).
 * @param registry - the registry to mutate.
 * @param origin - workspace path or URL the content came from.
 * @param content - the verbatim content snapshot (hashed).
 * @param capturedAt - ISO-8601 registration time.
 * @param note - optional human note (e.g. page title).
 * @param options - provenance kind/content form; `workspace-file` by default.
 * @returns the stable ref of the entry.
 */
export declare function registerSource(registry: SourceRegistry, origin: string, content: string, capturedAt: string, note?: string, options?: RegisterSourceOptions): string;
//# sourceMappingURL=sources.d.ts.map