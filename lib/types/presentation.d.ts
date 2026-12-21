/**
 * Durable, replay-safe presentation projections for the Web client tool cards.
 * These objects are persisted on `tool/result.meta` by DSH; they must contain
 * only lossless JSON values and must never perform I/O. The browser card reads
 * them through `tool.call.toolview` and opens the recorded workspace paths.
 * @module dsh-industry-research/presentation
 */
import type { ChainBottleneck } from './chain-svg.js';
import type { CompanyScanBatchValue, CompanyScanValue } from './tools/company.js';
import type { IndustryMapValue } from './tools/map.js';
import type { IndustryReportValue, ReviewOutcome } from './tools/report.js';
import type { IndustryTrackValue } from './tools/track.js';
import type { IndustrySourceValue } from './tools/source.js';
import type { JsonValue } from '@deepseek-ai/dsh-util-values';
/** One graph node as the browser needs it (no metrics or provenance). */
export interface PresentationNode {
    id: string;
    name: string;
    tier: string;
    status?: string;
}
/** One graph edge as the browser needs it. */
export interface PresentationEdge {
    from: string;
    to: string;
    note?: string;
}
/** `industry_map` card projection. */
export interface MapPresentationMeta {
    kind: 'industry-map';
    industry: string;
    chainPath: string;
    svgPath: string | null;
    updated: boolean;
    nodes: PresentationNode[];
    edges: PresentationEdge[];
    gaps: string[];
    bottlenecks: Array<Pick<ChainBottleneck, 'id' | 'name' | 'kind'>>;
}
/** One track entry as the browser needs it. */
export interface PresentationTimelineEntry {
    date: string | null;
    title: string;
    url: string;
    sourceRef?: string;
    finalUrl?: string;
    evidenceCategory?: string;
}
/** `industry_track` card projection. */
export interface TrackPresentationMeta {
    kind: 'industry-track';
    industry: string;
    path: string;
    addedCount: number;
    total: number;
    duplicates: number;
    blocked: number;
    tooOld: number;
    truncated: boolean;
    added: PresentationTimelineEntry[];
    /** Present when the call returned before the background job completed. */
    background?: {
        jobId: string;
        note: string;
    };
}
/** One company's compact card projection. */
export interface PresentationCompany {
    name: string;
    slug: string;
    cardPath: string;
    ticker?: string;
    status?: string;
    statusAsOf?: string;
    metrics: Array<{
        key: string;
        value: number;
        unit?: string;
        asOf: string;
        source: string;
    }>;
    industries?: string[];
    gapCount: number;
    figureCount: number;
    webSourceCount: number;
}
/** `company_scan` card projection (single or batch). */
export type CompanyPresentationMeta = ({
    kind: 'company-scan';
} & PresentationCompany) | {
    kind: 'company-scan-batch';
    mode: 'sequential' | 'parallel';
    results: Array<{
        name: string;
        slug: string;
        cardPath: string;
        ticker?: string;
        metricCount: number;
        gapCount: number;
    }>;
    failures: Array<{
        name: string;
        reason: string;
    }>;
    degraded?: string;
};
/** `industry_report` card projection. */
export interface ReportPresentationMeta {
    kind: 'industry-report';
    engine: 'research-report' | 'builtin-fallback';
    reportDir: string;
    reportFile: string | null;
    manifestFile: string | null;
    sealHash: string | null;
    claims: number;
    evidence: number;
    verdictCounts: {
        verified: number;
        unverified: number;
        contradicted: number;
    } | null;
    gaps: string[];
    machineCheckCount: number;
    review: ReviewOutcome;
    perspectives: ReviewOutcome;
    generatedAt: string;
}
/** `industry_source` card projection. */
export interface SourcePresentationMeta {
    kind: 'industry-source';
    industry: string;
    sourceRef: string;
    origin: string;
    title?: string;
    sha256: string;
    bytes: number;
    contentPath?: string;
    finalUrl?: string;
    truncated?: boolean;
    note?: string;
}
/** Build the `industry_map` card projection. */
export declare function mapPresentationMeta(value: IndustryMapValue): MapPresentationMeta;
/** Build the `industry_track` card projection. */
export declare function trackPresentationMeta(value: IndustryTrackValue): TrackPresentationMeta;
/** Build the `company_scan` card projection. */
export declare function companyPresentationMeta(value: CompanyScanValue | CompanyScanBatchValue): CompanyPresentationMeta;
/** Build the `industry_report` card projection. */
export declare function reportPresentationMeta(value: IndustryReportValue): ReportPresentationMeta;
/** Build the `industry_source` card projection. */
export declare function sourcePresentationMeta(value: IndustrySourceValue): SourcePresentationMeta;
/** Presentation metadata is a lossless JSON value by construction. */
export type PresentationMeta = MapPresentationMeta | TrackPresentationMeta | CompanyPresentationMeta | ReportPresentationMeta | SourcePresentationMeta;
/**
 * The tool pipeline types `output.presentationMeta` as lossless `JsonValue`.
 * The projections above are plain JSON by construction; this single cast at
 * the boundary keeps their richer host-side types for tests and callers while
 * satisfying the tool contract.
 * @param value - one pure projection.
 * @returns the same value as the tool pipeline's JSON type.
 */
export declare function asJsonValue(value: PresentationMeta): JsonValue;
//# sourceMappingURL=presentation.d.ts.map