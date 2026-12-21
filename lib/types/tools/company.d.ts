/**
 * The `company_scan` tool: scan one or many companies from user-supplied
 * workspace data files (primary) plus an optional `ctx.web` public-source
 * complement, and persist a company card (`card.json` + `card.md`) whose every
 * figure can be cited back to a file and a line. Single-company mode (`name`)
 * fails loud on a bad company; batch mode (`companies`) isolates each
 * company's failure so one bad company never aborts the batch. Paid/login-walled
 * sources are out of scope — the user passes their exports in via `dataFiles`.
 * v1 reads text formats only (no PDF).
 * @module dsh-industry-research/tools/company
 */
import type { Context } from '@deepseek-ai/cordis';
import type { ResolvedConfig } from '../config.js';
import type { CompanyCard } from '../company.js';
/** The canonical value returned by a single-company `company_scan`. */
export type CompanyScanValue = {
    name: string;
    slug: string;
    /** Absolute company card directory. */
    dir: string;
    cardPath: string;
    cardJsonPath: string;
    /** The persisted card. */
    card: CompanyCard;
    /** Data files rejected this call, with the reason. */
    rejected: Array<{
        path: string;
        reason: string;
    }>;
};
/** The canonical value returned by a batch `company_scan`. */
export type CompanyScanBatchValue = {
    /** Companies scanned successfully. */
    results: CompanyScanValue[];
    /** Companies that failed this call, with the reason. */
    failures: Array<{
        name: string;
        reason: string;
    }>;
    /** How the batch was executed (parallel fan-out or sequential fallback). */
    mode: 'sequential' | 'parallel';
    /**
     * Present only when the caller asked for something the deployment cannot
     * provide: `parallel: true` without a mounted `ctx.jobs` registry silently
     * ran the batch sequentially. Declared so the downgrade is visible in the
     * tool result instead of being inferred from `mode`.
     */
    degraded?: {
        capability: 'ctx.jobs';
        reason: string;
    };
};
/**
 * Build the `company_scan` tool definition.
 * @param ctx - the plugin context (optional web lookup).
 * @param config - the resolved plugin config.
 * @returns the tool definition to register.
 */
export declare function buildCompanyScanTool(ctx: Context, config: ResolvedConfig): import("@deepseek-ai/dsh-tools").ToolDefinition;
//# sourceMappingURL=company.d.ts.map