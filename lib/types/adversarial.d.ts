/**
 * Deterministic red-team adversarial review. `adversarialCheck` is pure code
 * that always runs before a report ships (the machine-check baseline); the
 * optional red-review job writes `red-review-note.md` from the same findings.
 * It scans the report's claims and source artifacts for unsourced/undated
 * numbers, statuses without dates, and dead evidence links — never invoking a
 * model, so the result is byte-stable for the same inputs.
 * @module dsh-industry-research/adversarial
 */
import type { LoadedArtifacts, ReportDraft } from './report.js';
/**
 * Run the deterministic adversarial scan. Findings cover: claims referencing
 * unknown evidence (dead links), chain metrics with a value but no `sourceRef`
 * or no `asOf`, citations that do not resolve to a registered source (or that
 * cite a model-authored note), snippet-only citations, chain nodes with a
 * `status` but no `statusAsOf`, and card metrics missing `source`/`asOf` or
 * asserting a `status` without a date.
 * @param draft - the report draft under review.
 * @param artifacts - the source artifacts the report assembles from.
 * @param evidenceIds - registered evidence ids.
 * @returns adversarial findings (empty when the report is clean).
 */
export declare function adversarialCheck(draft: ReportDraft, artifacts: LoadedArtifacts, evidenceIds: ReadonlySet<string>): string[];
/**
 * Render the red-team review note (devil's-advocate framing) from the
 * deterministic findings.
 * @param draft - the report draft under review.
 * @param artifacts - the source artifacts.
 * @param evidenceIds - registered evidence ids.
 * @param generatedAt - ISO-8601 generation time.
 * @returns the `red-review-note.md` Markdown text.
 */
export declare function renderRedReviewNote(draft: ReportDraft, artifacts: LoadedArtifacts, evidenceIds: ReadonlySet<string>, generatedAt: string): string;
//# sourceMappingURL=adversarial.d.ts.map