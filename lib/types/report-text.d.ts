/**
 * Localized fixed report boilerplate. Data, evidence summaries, source notes,
 * adversarial findings, and perspective points keep their source language;
 * this table covers the generated headings, tables, disclaimers, and
 * mechanical auto-draft templates.
 * @module dsh-industry-research/report-text
 */
import type { SourceKind } from './sources.js';
/** Languages the report boilerplate can be rendered in. */
export type ReportLocale = 'zh' | 'en';
/** One localized report-boilerplate table. */
export interface ReportText {
    title(industry: string): string;
    headings: {
        overview: string;
        chain: string;
        timeline: string;
        companies: string;
        gaps: string;
    };
    presenceSeparator: string;
    overview(industry: string, presence: string): string;
    chainPresence(nodes: number, edges: number): string;
    chainMissing: string;
    timelinePresence(count: number): string;
    timelineMissing: string;
    cardsPresence(count: number): string;
    tier(tier: 'upstream' | 'midstream' | 'downstream'): string;
    noNodes: string;
    edge(from: string, to: string, note: string | undefined): string;
    chainRelations(edges: string): string;
    unitSuffix(unit: string | undefined): string;
    chainMetricClaim(node: string, key: string, value: number, unit: string | undefined, asOf: string, source: string): string;
    chainMetricsIntro: string;
    chainNoMetrics: string;
    chainPending: string;
    timelineCategory(category: string | null): string;
    timelineDateUnknown: string;
    timelineClaim(date: string | null, title: string, url: string): string;
    timelineParagraph(date: string | null, title: string): string;
    timelineMore(total: number, recent: number): string;
    timelinePending: string;
    companyMetricClaim(name: string, key: string, value: number, unit: string | undefined, asOf: string, source: string): string;
    companyParagraph(name: string, asOf: string, sources: number, figures: number, gaps: number): string;
    companyPending: string;
    gapsEmpty: string;
    fallbackHeader(industry: string, generatedAt: string, disclaimer: string): string;
    appendixSources: string;
    sourceTableHeader: string;
    evidenceOrigin(title: string, origin: string): string;
    appendixClaims: string;
    claimsTableHeader: string;
    noClaims: string;
    appendixSourceRegistry: string;
    sourceRegistryHeader: string;
    fullText: string;
    noSources: string;
    multiPerspective: string;
    bullHeading: string;
    bearHeading: string;
    none: string;
    evidenceSuffix(ids: string): string;
    machineCheck: string;
    noMachineCheck: string;
    sourceKind(kind: SourceKind | undefined): string;
}
/**
 * Select the report-boilerplate table.
 * @param locale - report language.
 * @returns the localized table.
 */
export declare function reportText(locale: ReportLocale): ReportText;
//# sourceMappingURL=report-text.d.ts.map