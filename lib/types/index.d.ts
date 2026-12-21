/**
 * `dsh-industry-research` — industry and company research domain pack for
 * DeepSeek Harness. Mounts five workspace-bound research tools
 * (`industry_map` / `industry_track` / `company_scan` / `industry_report`),
 * publishes two methodology skills (`industry-research-method`,
 * `company-research-method`) from the packaged `skills/` directory, and emits
 * typed Cordis events after each committed artifact. The web capability
 * (`ctx.web`) and the report engine (`ctx.researchReport`) are optional and
 * looked up structurally at execution time — never injected. Research only;
 * not investment advice.
 *
 * Function plugin — no default export (the Loader unwraps
 * `exports.default ?? exports`, and a stray default would discard
 * `name`/`inject`/`Config`/`apply`).
 * @module dsh-industry-research
 */
import type { Context } from '@deepseek-ai/cordis';
import { Config } from './config.js';
export declare const name = "industry-research";
/** The five tools and the skill provider; web/engine stay optional lookups. */
export declare const inject: string[];
export { Config, resolveConfig } from './config.js';
export type { Config as IndustryResearchConfig, ResolvedConfig } from './config.js';
export { VERSION } from './version.js';
export { IndustryResearchService } from './service.js';
export { reportText } from './report-text.js';
export type { ReportLocale, ReportText } from './report-text.js';
export { listIndustries } from './industries.js';
export type { IndustrySummary } from './industries.js';
export { CHAIN_TIERS, COMPANY_STATUSES, chainGaps, isIsoDate, validateChainMap, validateStatus } from './chain.js';
export type { ChainEdge, ChainMap, ChainMetric, ChainNode, ChainTier, CompanyStatus } from './chain.js';
export { analyzeBottlenecks, renderChainSvg, xmlEscape } from './chain-svg.js';
export type { ChainBottleneck } from './chain-svg.js';
export { DEPTH_LEVELS, DEPTH_PROFILES, resolveDepth } from './depth.js';
export type { DepthProfile, ResearchDepth } from './depth.js';
export { INDUSTRY_TAXONOMY, taxonomyEntry } from './taxonomy.js';
export type { TaxonomyEntry } from './taxonomy.js';
export { ARTIFACT_CHANGES, latestHashes, readVersions, recordVersion, rootRelative, verifyVersion } from './versions.js';
export type { ArtifactChange, VersionRecord } from './versions.js';
export { lookupJobs } from './jobs.js';
export type { JobHooksLike, JobOutcomeLike, JobStartLike, JobsLike } from './jobs.js';
export { readResearchState, summarizeDelta, updateResearchState, writeResearchState } from './research-state.js';
export type { ResearchState, ResearchStateDelta } from './research-state.js';
export { adversarialCheck, renderRedReviewNote } from './adversarial.js';
export { PERSPECTIVE_SIDES, renderPerspectivesNote, synthesizePerspectives } from './perspectives.js';
export type { PerspectivePoint, PerspectivesSynthesis, PerspectiveSide } from './perspectives.js';
export { loadSources, registerSource, saveSources, sha256Of, SOURCE_KINDS } from './sources.js';
export type { RegisterSourceOptions, SourceContentKind, SourceEntry, SourceKind, SourceRegistry } from './sources.js';
export { citationLabel, findSource, markUnparseablePdfSegments, propagateOriginUnverified, resolveCitation, sourceKindLabel, UNPARSEABLE_PDF_MARKER } from './provenance.js';
export type { CitationCheck, PdfSegmentAudit } from './provenance.js';
export { EVIDENCE_CATEGORIES, mergeTimeline, normalizeUrl, readTimeline, sourceAllowed, validateEvidenceCategory } from './timeline.js';
export type { EvidenceCategory, TimelineEntry, TimelineMerge } from './timeline.js';
export { boundFigures, disclaimerOf, readCard, renderCardMarkdown, scanFile, validateCompanyCard, validateTicker, writeCard, DISCLAIMER, DISCLAIMER_EN, READABLE_EXTENSIONS, TICKER_FORMATS } from './company.js';
export type { CardSource, CardWebSource, CompanyCard, CompanyValuePoint, FigureCandidate, FileOutline, FinancialBasis, ScannedFile } from './company.js';
export { autoDraft, AUTO_SECTIONS, buildEvidence, renderFallbackMarkdown, reportDirName, validateDeliveryContract, validateDraft, writeFallbackReport } from './report.js';
export type { AutoSection, FallbackManifest, LoadedArtifacts, ReportClaim, ReportDraft } from './report.js';
export { lookupEngine } from './engine-bridge.js';
export type { AssembleReportRequest, AssembleReportResult, EvidenceInput, ReportSectionInput, ResearchReportLike, } from './engine-bridge.js';
export { lookupWeb, requestSignal, requireWeb, webErrorMessage } from './web.js';
export type { WebFetchOutcome, WebLike, WebSearchOutcome, WebSource } from './web.js';
export { resolveContained, resolveIndustryRoot, resolveWorkspaceFile, safeSegment } from './paths.js';
export { chainPathOf, chainSvgPathOf, companyDirOf, industryDirOf, notesDirOf, reportsDirOf, researchStatePathOf, sourcesPathOf, timelinePathOf, versionsPathOf, workspaceOf } from './toolkit.js';
export type { MapEventPayload, ReportEventPayload, SourceEventPayload, TrackEventPayload } from './events.js';
export { buildIndustryMapTool } from './tools/map.js';
export type { IndustryMapValue } from './tools/map.js';
export { buildIndustryTrackTool } from './tools/track.js';
export type { IndustryTrackValue } from './tools/track.js';
export { buildIndustrySourceTool } from './tools/source.js';
export type { IndustrySourceValue } from './tools/source.js';
export { buildCompanyScanTool } from './tools/company.js';
export type { CompanyScanBatchValue, CompanyScanValue } from './tools/company.js';
export { buildIndustryReportTool, loadArtifacts } from './tools/report.js';
export type { IndustryReportValue, ReviewOutcome } from './tools/report.js';
export { companyPresentationMeta, mapPresentationMeta, reportPresentationMeta, sourcePresentationMeta, trackPresentationMeta } from './presentation.js';
export type { CompanyPresentationMeta, MapPresentationMeta, PresentationCompany, PresentationEdge, PresentationMeta, PresentationNode, PresentationTimelineEntry, ReportPresentationMeta, SourcePresentationMeta, TrackPresentationMeta, } from './presentation.js';
/**
 * Mount the research pack: validate config (fail loud), publish the packaged
 * skills, and register the five tools. With `enabled: false` nothing is
 * registered and the plugin stays inert.
 * @param ctx - the plugin context (host).
 * @param config - raw plugin config.
 */
export declare function apply(ctx: Context, config?: Config): void;
//# sourceMappingURL=index.d.ts.map