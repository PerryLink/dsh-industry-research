/**
 * Report assembly for `industry_report`: load nothing itself — it turns the
 * already-loaded artifacts (chain map, timeline, company cards) into the
 * frozen evidence/sections/claims contract, validates model-authored drafts,
 * auto-drafts when the model supplied none, and renders the builtin-fallback
 * Markdown + manifest when no `ctx.researchReport` engine is mounted.
 * @module dsh-industry-research/report
 */
import type { ChainMap } from './chain.js';
import type { TimelineEntry } from './timeline.js';
import type { CompanyCard } from './company.js';
import type { SourceEntry } from './sources.js';
import type { ReportLocale } from './report-text.js';
import type { EvidenceInput, ReportSectionInput } from './engine-bridge.js';
import type { PerspectivesSynthesis } from './perspectives.js';
/** One claim of the report draft (frozen-contract shape). */
export type ReportClaim = {
    id: string;
    text: string;
    evidenceIds: string[];
};
/** A complete report draft: model-authored or auto-built. */
export interface ReportDraft {
    title: string;
    sections: ReportSectionInput[];
    claims: ReportClaim[];
}
/** The artifacts an industry report assembles from. */
export interface LoadedArtifacts {
    /** The chain map with its raw file content; absent when no map exists. */
    chain?: {
        path: string;
        content: string;
        map: ChainMap;
    };
    /** The timeline with its raw file content; absent when no entries exist. */
    timeline?: {
        path: string;
        content: string;
        entries: TimelineEntry[];
    };
    /** Company cards with their raw `card.json` content. */
    cards: Array<{
        path: string;
        content: string;
        card: CompanyCard;
    }>;
    /** Registered sources (`sources.json`); empty when the industry has none. */
    sources: SourceEntry[];
    /** Artifact-level gaps (missing map, empty timeline, unreadable cards, …). */
    gaps: string[];
}
/** The standard auto-draft section keys selectable via the `sections` argument. */
export declare const AUTO_SECTIONS: readonly ["overview", "chain", "timeline", "companies", "gaps"];
/** One standard auto-draft section key. */
export type AutoSection = (typeof AUTO_SECTIONS)[number];
/**
 * Build the frozen-contract evidence list from the loaded artifacts: one
 * entry per artifact file, carrying the verbatim content for byte-level
 * checks. Origins are root-relative (never absolute local paths) so a shared
 * report cannot leak the user's home directory or workspace layout.
 * @param artifacts - the loaded artifacts.
 * @param capturedAt - ISO-8601 assembly time recorded on every entry.
 * @param industryRoot - absolute industry-research root the origins are relative to.
 * @returns the evidence list.
 */
export declare function buildEvidence(artifacts: LoadedArtifacts, capturedAt: string, industryRoot: string): EvidenceInput[];
/**
 * Validate a draft against the registered evidence: every claim's
 * `evidenceIds` must reference registered evidence, and every `claimIds`
 * reference in the sections must resolve to a registered claim.
 * @param draft - the candidate draft.
 * @param evidenceIds - registered evidence ids.
 * @returns human-readable problems (empty when valid).
 */
export declare function validateDraft(draft: ReportDraft, evidenceIds: ReadonlySet<string>): string[];
/**
 * Validate the deterministic delivery contract a report must satisfy before it
 * is produced: every block is complete (title, section headings + paragraphs,
 * claims with evidence), no placeholder residue remains in any text, every
 * status assertion in the source artifacts carries a valid non-future
 * `statusAsOf`, and every value assertion (card metric / chain metric) carries
 * a source that resolves to a registered entry (a model-authored note never
 * does), plus a valid non-future `asOf` for cards. Any problem fails loud so a
 * half-assembled report is never emitted.
 * @param draft - the validated draft.
 * @param artifacts - the loaded artifacts the report assembles from.
 * @param evidenceIds - registered evidence ids.
 * @returns delivery-contract problems (empty when the contract holds).
 */
export declare function validateDeliveryContract(draft: ReportDraft, artifacts: LoadedArtifacts, evidenceIds: ReadonlySet<string>): string[];
/**
 * Build the mechanical draft when the model supplied none: sourced chain
 * metrics and recent timeline entries become claims bound to their artifact
 * evidence; everything unsourced stays a declared gap, never prose.
 * @param industry - the industry display name.
 * @param artifacts - the loaded artifacts.
 * @param sections - which standard sections to include (default all).
 * @param locale - fixed boilerplate language (default zh).
 * @returns the auto-built draft.
 */
export declare function autoDraft(industry: string, artifacts: LoadedArtifacts, sections?: readonly AutoSection[], locale?: ReportLocale): ReportDraft;
/**
 * Render the builtin-fallback Markdown report: sections with claim footnote
 * markers, a source-traceability appendix with SHA-256 per evidence, and the
 * unverified claims appendix. The fallback never claims independent
 * verification.
 * @param industry - the industry display name.
 * @param draft - the validated draft.
 * @param evidence - the registered evidence.
 * @param generatedAt - ISO-8601 generation time.
 * @param machineCheck - deterministic adversarial-check findings (empty = clean).
 * @param perspectives - the bull/bear synthesis for the multi-perspective section.
 * @param sources - registered sources rendered as the provenance appendix.
 * @param industryRoot - when supplied, absolute local source paths render root-relative.
 * @param locale - fixed boilerplate language (default zh).
 * @returns the Markdown text.
 */
export declare function renderFallbackMarkdown(industry: string, draft: ReportDraft, evidence: readonly EvidenceInput[], generatedAt: string, machineCheck?: readonly string[], perspectives?: PerspectivesSynthesis, sources?: readonly SourceEntry[], industryRoot?: string, locale?: ReportLocale): string;
/** The fallback manifest shape (`manifest.json`). */
export interface FallbackManifest {
    engine: 'builtin-fallback';
    industry: string;
    title: string;
    generatedAt: string;
    disclaimer: string;
    evidence: Array<{
        id: string;
        title: string;
        origin: string;
        sha256: string;
        capturedAt: string;
        bytes: number;
    }>;
    /** Per-claim records (fallback never verifies, so every claim is unverified). */
    claims: Array<ReportClaim & {
        status: 'unverified';
    }>;
    /** Registered sources with their provenance kind (snippet/model-note/fetched/file). */
    sources: Array<{
        ref: string;
        kind?: string;
        contentKind?: string;
        origin: string;
        note?: string;
        sha256: string;
        contentPath?: string;
        bytes?: number;
        finalUrl?: string;
    }>;
    gaps: string[];
    machineCheck: string[];
    /** The bull/bear synthesis included in the multi-perspective section. */
    perspectives: PerspectivesSynthesis;
}
/**
 * Write the fallback report directory: `report.md` + `manifest.json`.
 * @param reportDir - absolute target directory (created).
 * @param industry - the industry display name.
 * @param draft - the validated draft.
 * @param evidence - the registered evidence.
 * @param gaps - artifact-level gaps to record in the manifest.
 * @param generatedAt - ISO-8601 generation time.
 * @param machineCheck - deterministic adversarial-check findings.
 * @param perspectives - the bull/bear synthesis to embed in report.md + manifest.
 * @param sources - registered sources to embed in report.md + manifest.
 * @param industryRoot - when supplied, absolute local source paths render root-relative.
 * @param locale - fixed boilerplate language (default zh).
 * @returns the written file paths.
 */
export declare function writeFallbackReport(reportDir: string, industry: string, draft: ReportDraft, evidence: readonly EvidenceInput[], gaps: readonly string[], generatedAt: string, machineCheck?: readonly string[], perspectives?: PerspectivesSynthesis, sources?: readonly SourceEntry[], industryRoot?: string, locale?: ReportLocale): Promise<{
    reportPath: string;
    manifestPath: string;
}>;
/**
 * The report directory name for one generation: `<YYYYMMDD-HHmmss>` with a
 * numeric suffix when the same second collides.
 * @param at - the generation time.
 * @param exists - whether a candidate directory already exists.
 * @returns the directory name (not a path).
 */
export declare function reportDirName(at: Date, exists: (name: string) => boolean): string;
//# sourceMappingURL=report.d.ts.map