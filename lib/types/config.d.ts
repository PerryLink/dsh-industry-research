/**
 * Config schema and resolution for `dsh-industry-research`. Every tunable is a
 * validated {@link Config} field changeable from cordis.yml; the resolution
 * step validates bounds so misconfiguration fails loud at mount. With
 * `enabled: false` the plugin registers nothing and stays inert.
 * @module dsh-industry-research/config
 */
import z from '@deepseek-ai/schemastery';
/** Public-source tracking bounds. */
export interface TrackConfig {
    /** `web_search` maxResults per topic. */
    maxResultsPerTopic?: number;
    /** Maximum snapshot fetches per `industry_track` call; sources beyond the budget stay citation-only entries. */
    maxFetchesPerCall?: number;
    /** Store fetched page bodies as bounded content-addressed snapshots. */
    storeSnapshots?: boolean;
    /** Maximum UTF-8 bytes of one page body to store (larger bodies keep only their hash). */
    maxSnapshotBytes?: number;
}
/** Company scan bounds. */
export interface ScanConfig {
    /** Maximum bytes read per user-supplied data file. */
    maxFileBytes?: number;
    /** Maximum figure-candidate lines surfaced per company scan. */
    maxFigureCandidates?: number;
    /** When true, a company-card ticker must match a built-in format; false exempts the format check. */
    strictTicker?: boolean;
}
/** Raw plugin config — every field optional; {@link resolveConfig} supplies the defaults. */
export interface Config {
    /** Master switch; `false` mounts nothing. */
    enabled?: boolean;
    /** Root directory (relative to the session workspace, or absolute) holding every industry artifact. */
    industryRoot?: string;
    /** Per-request timeout (ms) applied to `ctx.web` search/fetch calls. */
    fetchTimeoutMs?: number;
    /** Maximum entries retained per industry `timeline.jsonl` (oldest dropped). */
    timelineMaxEntries?: number;
    /** Host allowlist for tracked sources (empty = all hosts allowed). Entries are host suffixes (`gov.cn`) or URL prefixes (`https://www.gov.cn/`). */
    sourceAllowlist?: string[];
    /** Host blocklist for tracked sources; wins over the allowlist. */
    sourceBlocklist?: string[];
    /** Offline mode: never touch `ctx.web`; only local workspace data is used. */
    offline?: boolean;
    /** Explicit skills root override; defaults to the packaged `skills/` (zh) or `skills-en/` edition. */
    skillsDir?: string;
    /** Packaged methodology-skill language when `skillsDir` is not set. */
    skillsLocale?: 'zh' | 'en';
    /** Fixed report boilerplate language (headings, disclaimer, appendices). */
    reportLocale?: 'zh' | 'en';
    track?: TrackConfig;
    scan?: ScanConfig;
}
/** Fully resolved config handed to the runtime. */
export interface ResolvedConfig {
    readonly enabled: boolean;
    readonly industryRoot: string;
    readonly fetchTimeoutMs: number;
    readonly timelineMaxEntries: number;
    readonly sourceAllowlist: readonly string[];
    readonly sourceBlocklist: readonly string[];
    readonly offline: boolean;
    readonly skillsDir: string | undefined;
    readonly skillsLocale: 'zh' | 'en';
    readonly reportLocale: 'zh' | 'en';
    readonly track: {
        readonly maxResultsPerTopic: number;
        readonly maxFetchesPerCall: number;
        readonly storeSnapshots: boolean;
        readonly maxSnapshotBytes: number;
    };
    readonly scan: {
        readonly maxFileBytes: number;
        readonly maxFigureCandidates: number;
        readonly strictTicker: boolean;
    };
}
/** Schemastery schema: the loader validates and fills defaults before `apply`. */
export declare const Config: z<Config>;
/**
 * Validate raw values and fill explicit defaults. Invalid bounds throw here —
 * misconfiguration fails loud at mount even without the Schemastery loader.
 * @param config - raw (possibly partial) plugin config.
 * @returns the fully resolved config.
 */
export declare function resolveConfig(config?: Config): ResolvedConfig;
//# sourceMappingURL=config.d.ts.map