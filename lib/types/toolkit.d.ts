/**
 * Shared helpers for the four research tools: workspace resolution from the
 * calling agent's session and per-industry directory layout. The layout is:
 *
 * ```
 * <cwd>/<industryRoot>/<industry>/chain.json      industry_map
 * <cwd>/<industryRoot>/<industry>/timeline.jsonl  industry_track
 * <cwd>/<industryRoot>/<industry>/sources.json    source registry
 * <cwd>/<industryRoot>/<industry>/notes/          seed notes
 * <cwd>/<industryRoot>/<industry>/reports/<ts>/   industry_report
 * <cwd>/<industryRoot>/companies/<slug>/card.*    company_scan
 * ```
 * @module dsh-industry-research/toolkit
 */
import type { ToolRunContext } from '@deepseek-ai/dsh-tools';
import type { ResolvedConfig } from './config.js';
/**
 * Resolve the session workspace the calling agent operates in. The tools are
 * workspace-bound by design; without an agent-owned session cwd there is no
 * honest place to persist artifacts, so this fails loud.
 * @param exec - the tool execution context.
 * @returns the absolute workspace root.
 */
export declare function workspaceOf(exec: ToolRunContext): string;
/**
 * Resolve and validate the directory of one industry under the configured
 * root. The industry name is validated as a single safe path segment.
 * @param config - resolved plugin config.
 * @param cwd - absolute workspace root.
 * @param industry - the raw industry argument.
 * @returns `{ root, dir, name }` — absolute industry root, absolute industry directory, and the validated segment.
 */
export declare function industryDirOf(config: ResolvedConfig, cwd: string, industry: string): {
    root: string;
    dir: string;
    name: string;
};
/**
 * Resolve and validate the directory of one company card under the shared
 * companies root.
 * @param config - resolved plugin config.
 * @param cwd - absolute workspace root.
 * @param company - the raw company name argument.
 * @returns `{ root, dir, slug }` — absolute industry root, absolute company directory, and the validated slug.
 */
export declare function companyDirOf(config: ResolvedConfig, cwd: string, company: string): {
    root: string;
    dir: string;
    slug: string;
};
/** The `chain.json` path of an industry directory. */
export declare function chainPathOf(dir: string): string;
/** The `chain.svg` path of an industry directory. */
export declare function chainSvgPathOf(dir: string): string;
/** The `timeline.jsonl` path of an industry directory. */
export declare function timelinePathOf(dir: string): string;
/** The `sources.json` path of an industry directory. */
export declare function sourcesPathOf(dir: string): string;
/** The `research-state.json` path of an industry directory. */
export declare function researchStatePathOf(dir: string): string;
/** The `versions.jsonl` ledger path at the industry-research root. */
export declare function versionsPathOf(root: string): string;
/** The `notes/` directory of an industry directory. */
export declare function notesDirOf(dir: string): string;
/** The `reports/` directory of an industry directory. */
export declare function reportsDirOf(dir: string): string;
//# sourceMappingURL=toolkit.d.ts.map