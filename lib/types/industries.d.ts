/**
 * Read-only industry roster for the optional command and service. It reports
 * artifact presence and declared gaps without loading attestations.
 * @module dsh-industry-research/industries
 */
import type { ResolvedConfig } from './config.js';
/** One industry directory summary. */
export interface IndustrySummary {
    name: string;
    hasChain: boolean;
    hasTimeline: boolean;
    reports: number;
    gaps: number;
}
/**
 * List industries under the configured root.
 * @param config - resolved config.
 * @param cwd - session workspace root.
 * @param filter - optional substring filter.
 * @returns summaries sorted by name.
 */
export declare function listIndustries(config: ResolvedConfig, cwd: string, filter?: string): Promise<IndustrySummary[]>;
//# sourceMappingURL=industries.d.ts.map