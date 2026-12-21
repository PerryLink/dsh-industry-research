/**
 * The `industry_source` tool: register one explicit URL or workspace file as
 * a citable source. It is the missing bridge between "I found this policy
 * page / annual report" and the `sourceRef` discipline the other tools
 * enforce: a fetched page is stored as a bounded snapshot and becomes a
 * `fetched-page` entry; a workspace file becomes a `workspace-file` entry.
 * @module dsh-industry-research/tools/source
 */
import type { Context } from '@deepseek-ai/cordis';
import type { ResolvedConfig } from '../config.js';
/** The canonical value returned by `industry_source`. */
export interface IndustrySourceValue {
    industry: string;
    sourceRef: string;
    kind: 'fetched-page' | 'workspace-file';
    origin: string;
    title: string;
    sha256: string;
    bytes: number;
    contentPath: string | null;
    finalUrl: string | null;
    truncated: boolean;
    note: string | null;
}
/**
 * Build the `industry_source` tool definition.
 * @param ctx - the plugin context (optional web lookup).
 * @param config - the resolved plugin config.
 * @returns the tool definition to register.
 */
export declare function buildIndustrySourceTool(ctx: Context, config: ResolvedConfig): import("@deepseek-ai/dsh-tools").ToolDefinition;
//# sourceMappingURL=source.d.ts.map