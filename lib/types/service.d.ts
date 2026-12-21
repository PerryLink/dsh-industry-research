/**
 * Optional programmatic surface (`ctx.industryResearch`) for sibling plugins
 * and future UI. It reads the same verified artifacts as the tools; it does
 * not bypass provenance checks or write files.
 * @module dsh-industry-research/service
 */
import { Service } from '@deepseek-ai/cordis';
import type { Context } from '@deepseek-ai/cordis';
import type { ResolvedConfig } from './config.js';
import type { IndustrySummary } from './industries.js';
import type { LoadedArtifacts } from './report.js';
declare module '@deepseek-ai/cordis' {
    interface Context {
        /** Read-only industry research roster and verified artifact loader. */
        industryResearch: IndustryResearchService;
    }
}
/** Service facade over the plugin's read-only artifact operations. */
export declare class IndustryResearchService extends Service {
    private readonly config;
    /**
     * @param ctx - service context.
     * @param config - resolved plugin config.
     */
    constructor(ctx: Context, config: ResolvedConfig);
    /**
     * List industry directories with artifact presence and gap counts.
     * @param cwd - session workspace root.
     * @param filter - optional substring filter.
     * @returns sorted summaries.
     */
    listIndustries(cwd: string, filter?: string): Promise<IndustrySummary[]>;
    /**
     * Load one industry's artifacts through the same verification path as the
     * report tool.
     * @param cwd - session workspace root.
     * @param industry - industry name.
     * @param companies - optional company slug filter.
     * @returns verified artifacts or honest gaps.
     */
    readArtifacts(cwd: string, industry: string, companies?: readonly string[]): Promise<LoadedArtifacts>;
}
//# sourceMappingURL=service.d.ts.map