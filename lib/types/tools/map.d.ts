/**
 * The `industry_map` tool: build or update one industry's chain map. The
 * model authors the ChainMap (guided by the industry-research-method skill);
 * the tool validates it (dangling edges, unsourced numbers, illegal tiers),
 * persists `chain.json`, registers seed/web material as citable sources, and
 * lists the explicit gap slots. Called without a `chain` argument it returns
 * the current map plus the registered sources, so the model can iterate.
 * @module dsh-industry-research/tools/map
 */
import type { Context } from '@deepseek-ai/cordis';
import type { ResolvedConfig } from '../config.js';
import type { ChainMap } from '../chain.js';
import type { ChainBottleneck } from '../chain-svg.js';
import type { SourceEntry } from '../sources.js';
import type { WebSource } from '../web.js';
import type { ResearchStateDelta } from '../research-state.js';
/** The canonical value returned by `industry_map`. */
export interface IndustryMapValue {
    industry: string;
    /** Absolute industry directory. */
    dir: string;
    /** Absolute path of `chain.json` (present once a map was committed). */
    chainPath: string;
    /** Whether this call committed a new map. */
    updated: boolean;
    /** The current map after this call; null when none exists yet. */
    chain: ChainMap | null;
    /** Explicit gap slots of the current map. */
    gaps: string[];
    /** All registered citable sources of this industry. */
    sources: SourceEntry[];
    /** Refs registered by this call (seed note, seed files, web digest). */
    seedRefs: string[];
    /** Web-assist digest; null when the assist did not run. */
    webDigest: WebSource[] | null;
    /** Why the web assist did not run; null when it ran or was not requested. */
    webNote: string | null;
    /** Bottleneck nodes of the current map (funnel/hub rules); empty when none. */
    bottlenecks: ChainBottleneck[];
    /** Absolute path of the rendered `chain.svg`; null when `renderSvg` was not requested or no map exists. */
    svgPath: string | null;
    /** Incremental "vs last run" summary. */
    delta: ResearchStateDelta;
}
/**
 * Build the `industry_map` tool definition.
 * @param ctx - the plugin context (event emission + optional web lookup).
 * @param config - the resolved plugin config.
 * @returns the tool definition to register.
 */
export declare function buildIndustryMapTool(ctx: Context, config: ResolvedConfig): import("@deepseek-ai/dsh-tools").ToolDefinition;
//# sourceMappingURL=map.d.ts.map