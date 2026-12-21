/**
 * Deterministic multi-perspective (bull/bear) synthesis synthesis for `industry_report`. Like
 * the red-team review, the synthesis is deterministic code over the already
 * loaded artifacts: the bull (利好/支撑) side lists sourced, dated values and
 * coverage, and the bear (利空/风险) side lists declared gaps and data-quality
 * findings — every point cites its evidence id or is an honest gap, never an
 * invented number. A background note job writes the rendered deterministic note into the
 * workspace and appends it to the versions.jsonl SHA-256 ledger.
 * @module dsh-industry-research/perspectives
 */
import type { LoadedArtifacts, ReportDraft } from './report.js';
/** One side of the debate. */
export declare const PERSPECTIVE_SIDES: readonly ["bull", "bear"];
/** One debate side. */
export type PerspectiveSide = (typeof PERSPECTIVE_SIDES)[number];
/** One synthesized point: a claim and the evidence ids backing it. */
export interface PerspectivePoint {
    /** The point text (a sourced observation or an honest gap). */
    text: string;
    /** Evidence ids backing the point (empty when the point is a declared gap). */
    evidenceIds: string[];
}
/** The bull/bear synthesis for one report assembly. */
export interface PerspectivesSynthesis {
    /** Positive/supporting observations (sourced, dated values and coverage). */
    bull: PerspectivePoint[];
    /** Negative/risk observations (gaps and data-quality findings). */
    bear: PerspectivePoint[];
}
export declare function synthesizePerspectives(draft: ReportDraft, artifacts: LoadedArtifacts, evidenceIds: ReadonlySet<string>): PerspectivesSynthesis;
/**
 * Render the multi-perspective note (`perspectives-note.md`): bull and bear
 * sections over the same source-traceability table, then a synthesis line. The
 * note is written into the industry workspace by the deterministic note job and
 * appended to the versions.jsonl SHA-256 ledger.
 * @param industry - the industry display name.
 * @param draft - the report draft.
 * @param artifacts - the source artifacts.
 * @param evidenceIds - registered evidence ids.
 * @param generatedAt - ISO-8601 generation time.
 * @returns the note Markdown text.
 */
export declare function renderPerspectivesNote(industry: string, draft: ReportDraft, artifacts: LoadedArtifacts, evidenceIds: ReadonlySet<string>, generatedAt: string): string;
//# sourceMappingURL=perspectives.d.ts.map