/**
 * Source-citation resolution shared by chain validation, the report delivery
 * contract, and the adversarial check. A numeric `sourceRef` must resolve to
 * a registered `sources.json` entry (by ref or by its registered origin), the
 * entry must carry a provenance kind, and a model-authored note may never
 * back a numeric value. A search snippet is allowed but flagged: the page
 * itself was never fetched, so the citation is only as good as the summary.
 * @module dsh-industry-research/provenance
 */

import type { SourceEntry, SourceKind } from './sources.ts'

/** Human labels for the provenance kinds (report/appendix rendering). */
const KIND_LABELS: Record<SourceKind, string> = {
  'model-note': '模型笔记',
  'search-snippet': '搜索摘要',
  'fetched-page': '已抓取页面',
  'workspace-file': '工作区文件',
}

/** Human label for a provenance kind (legacy/absent included). */
export function sourceKindLabel(kind: SourceKind | undefined): string {
  return kind === undefined ? '未标注' : KIND_LABELS[kind]
}

/** Find a registered source by ref first, then by registered origin (URL/path) or final URL. */
export function findSource(sources: readonly SourceEntry[], sourceRef: string): SourceEntry | undefined {
  const ref = sourceRef.trim()
  return sources.find(item => item.ref === ref)
    ?? sources.find(item => item.origin === ref)
    ?? sources.find(item => item.finalUrl === ref)
}

/** The outcome of resolving one citation against the registry. */
export interface CitationCheck {
  /** The resolved entry, when the ref/origin is registered. */
  entry?: SourceEntry
  /** Hard provenance problem (unregistered, legacy, or model-authored); blocks delivery. */
  problem?: string
  /** Non-blocking provenance caveat (a search snippet, not the fetched page). */
  note?: string
}

/**
 * Resolve one `sourceRef` and classify it for value-bearing citations.
 * @param sources - the registered sources of the industry.
 * @param sourceRef - the ref (or registered origin) a metric cites.
 * @param subject - human label of the citing slot (for the message).
 * @returns the resolved entry plus any hard problem / soft note.
 */
export function resolveCitation(sources: readonly SourceEntry[], sourceRef: string, subject: string): CitationCheck {
  const ref = sourceRef.trim()
  const entry = findSource(sources, ref)
  if (entry === undefined) {
    return {
      problem: `${subject} cites ${JSON.stringify(ref)}, which is not registered in sources.json — register the source before citing it`,
    }
  }
  if (entry.kind === undefined) {
    return {
      entry,
      problem: `${subject} cites ${entry.ref}, a legacy source with no recorded kind — re-register it so its provenance is explicit`,
    }
  }
  if (entry.kind === 'model-note') {
    return {
      entry,
      problem: `${subject} cites ${entry.ref}, a model-authored note (kind=model-note) — model notes cannot back a numeric value`,
    }
  }
  if (entry.kind === 'search-snippet') {
    return {
      entry,
      note: `${subject} cites ${entry.ref}, a search snippet (contentKind=snippet) — only the result summary is registered, the page itself was never fetched`,
    }
  }
  return { entry }
}

/** Render a citation ref for report prose, annotating snippets/notes honestly. */
export function citationLabel(entry: SourceEntry | undefined, sourceRef: string): string {
  if (entry?.kind === 'search-snippet') return `${sourceRef}（搜索摘要，页面未抓取）`
  if (entry?.kind === 'model-note') return `${sourceRef}（模型笔记）`
  return sourceRef
}

/** Explicit marker inserted whenever a PDF segment cannot be extracted cleanly. */
export const UNPARSEABLE_PDF_MARKER = '[需OCR/人工核查]'

/**
 * Immutable provenance propagation: once any upstream record carries
 * `originUnverified: true`, the derived record MUST inherit `originUnverified: true`
 * and cannot downgrade it back to `false`.
 * @param parents - upstream records contributing to the derived item.
 * @param derived - candidate derived record.
 * @returns the derived record with immutable `originUnverified` enforced.
 */
export function propagateOriginUnverified<T extends object>(
  parents: readonly { readonly originUnverified?: boolean }[],
  derived: T & { readonly originUnverified?: boolean },
): T & { readonly originUnverified?: boolean } {
  const tainted = derived.originUnverified === true || parents.some(parent => parent.originUnverified === true)
  if (!tainted) return derived
  return { ...derived, originUnverified: true }
}

/** Result of scanning extracted PDF segments for unparseable/scanned regions. */
export interface PdfSegmentAudit {
  readonly text: string
  readonly unparseableCount: number
  readonly originUnverified: boolean
}

/**
 * Audit extracted PDF page segments: replace empty or replacement-character-heavy
 * segments with {@link UNPARSEABLE_PDF_MARKER} and mark `originUnverified: true`
 * whenever any segment requires OCR or manual review.
 * @param pages - per-page extracted text segments from an external PDF bridge.
 * @returns audited combined text plus unparseable count and provenance flag.
 */
export function markUnparseablePdfSegments(pages: readonly string[]): PdfSegmentAudit {
  let unparseableCount = 0
  const normalized = pages.map((page, idx) => {
    const trimmed = page.trim()
    const replacementCount = (trimmed.match(/\uFFFD/gu) ?? []).length
    const isGarbled = trimmed.length === 0 || (trimmed.length > 0 && replacementCount / trimmed.length > 0.15)
    if (isGarbled) {
      unparseableCount += 1
      return `Page ${idx + 1}: ${UNPARSEABLE_PDF_MARKER}`
    }
    return trimmed
  })
  return {
    text: normalized.join('\n\n'),
    unparseableCount,
    originUnverified: unparseableCount > 0,
  }
}
