/**
 * Optional programmatic surface (`ctx.industryResearch`) for sibling plugins
 * and future UI. It reads the same verified artifacts as the tools; it does
 * not bypass provenance checks or write files.
 * @module dsh-industry-research/service
 */
import { Service } from '@deepseek-ai/cordis';
import { listIndustries } from "./industries.js";
import { loadArtifacts } from "./tools/report.js";
/** Service facade over the plugin's read-only artifact operations. */
export class IndustryResearchService extends Service {
    config;
    /**
     * @param ctx - service context.
     * @param config - resolved plugin config.
     */
    constructor(ctx, config) {
        super(ctx, 'industryResearch');
        this.config = config;
    }
    /**
     * List industry directories with artifact presence and gap counts.
     * @param cwd - session workspace root.
     * @param filter - optional substring filter.
     * @returns sorted summaries.
     */
    async listIndustries(cwd, filter = '') {
        return listIndustries(this.config, cwd, filter);
    }
    /**
     * Load one industry's artifacts through the same verification path as the
     * report tool.
     * @param cwd - session workspace root.
     * @param industry - industry name.
     * @param companies - optional company slug filter.
     * @returns verified artifacts or honest gaps.
     */
    async readArtifacts(cwd, industry, companies) {
        return loadArtifacts(this.config, cwd, industry, companies);
    }
}
//# sourceMappingURL=service.js.map