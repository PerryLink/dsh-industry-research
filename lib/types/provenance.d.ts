/**
 * Source-citation resolution shared by chain validation, the report delivery
 * contract, and the adversarial check. A numeric `sourceRef` must resolve to
 * a registered `sources.json` entry (by ref or by its registered origin), the
 * entry must carry a provenance kind, and a model-authored note may never
 * back a numeric value. A search snippet is allowed but flagged: the page
 * itself was never fetched, so the citation is only as good as the summary.
 * @module dsh-industry-research/provenance
 */
import type { SourceEntry, SourceKind } from './sources.js';
/** Human label for a provenance kind (legacy/absent included). */
export declare function sourceKindLabel(kind: SourceKind | undefined): string;
/** Find a registered source by ref first, then by registered origin (URL/path) or final URL. */
export declare function findSource(sources: readonly SourceEntry[], sourceRef: string): SourceEntry | undefined;
/** The outcome of resolving one citation against the registry. */
export interface CitationCheck {
    /** The resolved entry, when the ref/origin is registered. */
    entry?: SourceEntry;
    /** Hard provenance problem (unregistered, legacy, or model-authored); blocks delivery. */
    problem?: string;
    /** Non-blocking provenance caveat (a search snippet, not the fetched page). */
    note?: string;
}
/**
 * Resolve one `sourceRef` and classify it for value-bearing citations.
 * @param sources - the registered sources of the industry.
 * @param sourceRef - the ref (or registered origin) a metric cites.
 * @param subject - human label of the citing slot (for the message).
 * @returns the resolved entry plus any hard problem / soft note.
 */
export declare function resolveCitation(sources: readonly SourceEntry[], sourceRef: string, subject: string): CitationCheck;
/** Render a citation ref for report prose, annotating snippets/notes honestly. */
export declare function citationLabel(entry: SourceEntry | undefined, sourceRef: string): string;
/** Explicit marker inserted whenever a PDF segment cannot be extracted cleanly. */
export declare const UNPARSEABLE_PDF_MARKER = "[\u9700OCR/\u4EBA\u5DE5\u6838\u67E5]";
/**
 * Immutable provenance propagation: once any upstream record carries
 * `originUnverified: true`, the derived record MUST inherit `originUnverified: true`
 * and cannot downgrade it back to `false`.
 * @param parents - upstream records contributing to the derived item.
 * @param derived - candidate derived record.
 * @returns the derived record with immutable `originUnverified` enforced.
 */
export declare function propagateOriginUnverified<T extends object>(parents: readonly {
    readonly originUnverified?: boolean;
}[], derived: T & {
    readonly originUnverified?: boolean;
}): T & {
    readonly originUnverified?: boolean;
};
/** Result of scanning extracted PDF segments for unparseable/scanned regions. */
export interface PdfSegmentAudit {
    readonly text: string;
    readonly unparseableCount: number;
    readonly originUnverified: boolean;
}
/**
 * Audit extracted PDF page segments: replace empty or replacement-character-heavy
 * segments with {@link UNPARSEABLE_PDF_MARKER} and mark `originUnverified: true`
 * whenever any segment requires OCR or manual review.
 * @param pages - per-page extracted text segments from an external PDF bridge.
 * @returns audited combined text plus unparseable count and provenance flag.
 */
export declare function markUnparseablePdfSegments(pages: readonly string[]): PdfSegmentAudit;
//# sourceMappingURL=provenance.d.ts.map