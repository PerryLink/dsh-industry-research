/**
 * The `industry_report` tool: assemble one industry's report from the
 * workspace artifacts (chain map, timeline, company cards). With a mounted
 * `ctx.researchReport` engine the evidence/sections/claims go to its
 * `assemble` and the sealed directory plus per-claim verdicts come back;
 * without one the builtin fallback renders versioned Markdown
 * (`reports/<YYYYMMDD-HHmmss>/report.md` + `manifest.json` with the
 * source-traceability table) and says so honestly (`engine:
 * 'builtin-fallback'`). The model may author the draft (sections + claims) or
 * leave it to the mechanical auto-draft.
 * @module dsh-industry-research/tools/report
 */
import type { Context } from '@deepseek-ai/cordis';
import type { ResolvedConfig } from '../config.js';
import type { LoadedArtifacts } from '../report.js';
/** The red-team review outcome attached to a report. */
export type ReviewOutcome = {
    mode: 'job';
    jobId: string;
} | {
    mode: 'skipped';
    note: string;
};
/** The canonical value returned by `industry_report`. */
export interface IndustryReportValue {
    industry: string;
    /** Which engine produced the report. */
    engine: 'research-report' | 'builtin-fallback';
    /** Absolute report directory (sealed engine dir or fallback dir). */
    reportDir: string;
    /** Absolute `report.md` path (fallback only; null on the engine path). */
    reportPath: string | null;
    /** Absolute `manifest.json` path (fallback only; null on the engine path). */
    manifestPath: string | null;
    /** SHA-256 of the engine's manifest (engine path only; null on fallback). */
    sealHash: string | null;
    /** Per-claim verdicts (engine path only; null on fallback). */
    verdicts: Array<{
        claimId: string;
        status: 'verified' | 'unverified' | 'contradicted';
        note?: string;
    }> | null;
    /** Claim count of the report. */
    claims: number;
    /** Evidence count of the report. */
    evidence: number;
    /** Artifact-level gaps recorded at assembly. */
    gaps: string[];
    /** ISO-8601 generation time. */
    generatedAt: string;
    /** Deterministic adversarial-check findings (machine-check baseline). */
    machineCheck: string[];
    /** Red-team review outcome (spawned job or skipped). */
    review: ReviewOutcome;
    /** Deterministic multi-perspective (bull/bear) synthesis outcome (spawned job or skipped). */
    perspectives: ReviewOutcome;
}
/**
 * Load every artifact a report assembles from. Missing artifacts are gaps,
 * not failures; unreadable ones are gaps with the reason recorded.
 * @param config - resolved plugin config.
 * @param cwd - absolute workspace root.
 * @param industry - validated industry argument.
 * @param companies - optional company-name filter for card inclusion.
 * @returns the loaded artifacts.
 */
export declare function loadArtifacts(config: ResolvedConfig, cwd: string, industry: string, companies?: readonly string[]): Promise<LoadedArtifacts>;
/**
 * Build the `industry_report` tool definition.
 * @param ctx - the plugin context (event emission + optional engine lookup).
 * @param config - the resolved plugin config.
 * @returns the tool definition to register.
 */
export declare function buildIndustryReportTool(ctx: Context, config: ResolvedConfig): import("@deepseek-ai/dsh-tools").ToolDefinition;
//# sourceMappingURL=report.d.ts.map