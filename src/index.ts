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

import { existsSync, readdirSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import type { Context } from '@deepseek-ai/cordis'
import { FileSystemSkillProvider } from '@deepseek-ai/dsh-skill-filesystem'
import { isFiberLive } from '@perrylink/dsh-core/runtime/lifecycle'
// Type-only: registers the `ctx.skills` Context merge for the inject.
import type {} from '@deepseek-ai/dsh-skill'
import { Config, resolveConfig } from './config.ts'
import { buildIndustryMapTool } from './tools/map.ts'
import { buildIndustryTrackTool } from './tools/track.ts'
import { buildIndustrySourceTool } from './tools/source.ts'
import { buildCompanyScanTool } from './tools/company.ts'
import { buildIndustryReportTool } from './tools/report.ts'
import { registerResearchCommand } from './commands.ts'
import { IndustryResearchService } from './service.ts'
import { VERSION } from './version.ts'

export const name = 'industry-research'
/** The five tools and the skill provider; web/engine stay optional lookups. */
export const inject = ['skills', 'tools']

// Service Definition — the public contract surface re-exported by the plugin:
// config, models, the five tool builders and their result value types, plus
// the frozen structural contracts of the optional web / researchReport seams.
export { Config, resolveConfig } from './config.ts'
export type { Config as IndustryResearchConfig, ResolvedConfig } from './config.ts'
export { VERSION } from './version.ts'
export { IndustryResearchService } from './service.ts'
export { reportText } from './report-text.ts'
export type { ReportLocale, ReportText } from './report-text.ts'
export { listIndustries } from './industries.ts'
export type { IndustrySummary } from './industries.ts'
export { CHAIN_TIERS, COMPANY_STATUSES, chainGaps, isIsoDate, validateChainMap, validateStatus } from './chain.ts'
export type { ChainEdge, ChainMap, ChainMetric, ChainNode, ChainTier, CompanyStatus } from './chain.ts'
export { analyzeBottlenecks, renderChainSvg, xmlEscape } from './chain-svg.ts'
export type { ChainBottleneck } from './chain-svg.ts'
export { DEPTH_LEVELS, DEPTH_PROFILES, resolveDepth } from './depth.ts'
export type { DepthProfile, ResearchDepth } from './depth.ts'
export { INDUSTRY_TAXONOMY, taxonomyEntry } from './taxonomy.ts'
export type { TaxonomyEntry } from './taxonomy.ts'
export { ARTIFACT_CHANGES, latestHashes, readVersions, recordVersion, rootRelative, verifyVersion } from './versions.ts'
export type { ArtifactChange, VersionRecord } from './versions.ts'
export { lookupJobs } from './jobs.ts'
export type { JobHooksLike, JobOutcomeLike, JobStartLike, JobsLike } from './jobs.ts'
export { readResearchState, summarizeDelta, updateResearchState, writeResearchState } from './research-state.ts'
export type { ResearchState, ResearchStateDelta } from './research-state.ts'
export { adversarialCheck, renderRedReviewNote } from './adversarial.ts'
export { PERSPECTIVE_SIDES, renderPerspectivesNote, synthesizePerspectives } from './perspectives.ts'
export type { PerspectivePoint, PerspectivesSynthesis, PerspectiveSide } from './perspectives.ts'
export { loadSources, registerSource, saveSources, sha256Of, SOURCE_KINDS } from './sources.ts'
export type { RegisterSourceOptions, SourceContentKind, SourceEntry, SourceKind, SourceRegistry } from './sources.ts'
export { citationLabel, findSource, markUnparseablePdfSegments, propagateOriginUnverified, resolveCitation, sourceKindLabel, UNPARSEABLE_PDF_MARKER } from './provenance.ts'
export type { CitationCheck, PdfSegmentAudit } from './provenance.ts'
export { EVIDENCE_CATEGORIES, mergeTimeline, normalizeUrl, readTimeline, sourceAllowed, validateEvidenceCategory } from './timeline.ts'
export type { EvidenceCategory, TimelineEntry, TimelineMerge } from './timeline.ts'
export { boundFigures, disclaimerOf, readCard, renderCardMarkdown, scanFile, validateCompanyCard, validateTicker, writeCard, DISCLAIMER, DISCLAIMER_EN, READABLE_EXTENSIONS, TICKER_FORMATS } from './company.ts'
export type { CardSource, CardWebSource, CompanyCard, CompanyValuePoint, FigureCandidate, FileOutline, FinancialBasis, ScannedFile } from './company.ts'
export { autoDraft, AUTO_SECTIONS, buildEvidence, renderFallbackMarkdown, reportDirName, validateDeliveryContract, validateDraft, writeFallbackReport } from './report.ts'
export type { AutoSection, FallbackManifest, LoadedArtifacts, ReportClaim, ReportDraft } from './report.ts'
export { lookupEngine } from './engine-bridge.ts'
export type {
  AssembleReportRequest,
  AssembleReportResult,
  EvidenceInput,
  ReportSectionInput,
  ResearchReportLike,
} from './engine-bridge.ts'
export { lookupWeb, requestSignal, requireWeb, webErrorMessage } from './web.ts'
export type { WebFetchOutcome, WebLike, WebSearchOutcome, WebSource } from './web.ts'
export { resolveContained, resolveIndustryRoot, resolveWorkspaceFile, safeSegment } from './paths.ts'
export { chainPathOf, chainSvgPathOf, companyDirOf, industryDirOf, notesDirOf, reportsDirOf, researchStatePathOf, sourcesPathOf, timelinePathOf, versionsPathOf, workspaceOf } from './toolkit.ts'
export type { MapEventPayload, ReportEventPayload, SourceEventPayload, TrackEventPayload } from './events.ts'
export { buildIndustryMapTool } from './tools/map.ts'
export type { IndustryMapValue } from './tools/map.ts'
export { buildIndustryTrackTool } from './tools/track.ts'
export type { IndustryTrackValue } from './tools/track.ts'
export { buildIndustrySourceTool } from './tools/source.ts'
export type { IndustrySourceValue } from './tools/source.ts'
export { buildCompanyScanTool } from './tools/company.ts'
export type { CompanyScanBatchValue, CompanyScanValue } from './tools/company.ts'
export { buildIndustryReportTool, loadArtifacts } from './tools/report.ts'
export type { IndustryReportValue, ReviewOutcome } from './tools/report.ts'
export { companyPresentationMeta, mapPresentationMeta, reportPresentationMeta, sourcePresentationMeta, trackPresentationMeta } from './presentation.ts'
export type {
  CompanyPresentationMeta,
  MapPresentationMeta,
  PresentationCompany,
  PresentationEdge,
  PresentationMeta,
  PresentationNode,
  PresentationTimelineEntry,
  ReportPresentationMeta,
  SourcePresentationMeta,
  TrackPresentationMeta,
} from './presentation.ts'

/** Directory of this module: `src/` under tsx/vitest or `lib/` when built. */
const MODULE_DIR = dirname(fileURLToPath(import.meta.url))

/** Whether a directory contains at least one `<skill>/SKILL.md` bundle. */
function hasSkillBundles(dir: string): boolean {
  if (!existsSync(dir)) return false
  let entries
  try {
    entries = readdirSync(dir, { withFileTypes: true })
  } catch {
    return false
  }
  return entries.some(entry => entry.isDirectory() && existsSync(join(dir, entry.name, 'SKILL.md')))
}

/**
 * Resolve the skills root to publish and fail loud on misconfiguration: an
 * explicit `skillsDir` must exist and hold bundles, and the packaged default
 * (`skills/` beside `src/` or `lib/`) must exist — never mount silently with
 * zero skills.
 * @param skillsDir - explicit config override, if any.
 * @returns the validated skills root.
 */
function resolveSkillsRoot(skillsDir: string | undefined, skillsLocale: 'zh' | 'en'): string {
  if (skillsDir !== undefined) {
    const root = resolve(skillsDir)
    if (!hasSkillBundles(root)) {
      throw new Error(`industry-research: config.skillsDir "${skillsDir}" does not exist or contains no <skill>/SKILL.md bundles`)
    }
    return root
  }
  const root = join(MODULE_DIR, '..', skillsLocale === 'en' ? 'skills-en' : 'skills')
  if (!hasSkillBundles(root)) {
    throw new Error(`industry-research: packaged skills root ${root} is missing; expected ${skillsLocale === 'en' ? 'skills-en' : 'skills'}/<name>/SKILL.md bundles beside the built lib/. Set config.skillsDir to an explicit root.`)
  }
  return root
}

/**
 * Mount the research pack: validate config (fail loud), publish the packaged
 * skills, and register the five tools. With `enabled: false` nothing is
 * registered and the plugin stays inert.
 * @param ctx - the plugin context (host).
 * @param config - raw plugin config.
 */
export function apply(ctx: Context, config: Config = {}): void {
  if (!isFiberLive(ctx)) return
  const fiber = (ctx as { fiber?: { isDisposed?: boolean; signal?: AbortSignal } }).fiber
  const resolved = resolveConfig(config)
  const logger = ctx.logger('industry-research')
  if (!resolved.enabled) {
    logger.info('disabled: enabled is false — no research capabilities are mounted')
    return
  }

  const skillsRoot = resolveSkillsRoot(resolved.skillsDir, resolved.skillsLocale)
  // Service Provider — publishes the packaged methodology skills through
  // ctx.skills.registerProvider and registers the five research tools below.
  ctx.effect(function* () {
    yield ctx.skills.registerProvider(control => new FileSystemSkillProvider(ctx, control, {
      providerName: 'industry-research',
      includeDefaultRoots: false,
      customSkillDirs: [skillsRoot],
      watch: false,
    }))
  }, 'industry-research: skill provider')

  // Consumer — at execution time the tool handlers consume the optional
  // ctx.web and ctx.researchReport services (structural lookup, never injected).
  ctx.effect(() => {
    const disposers = [
      ctx.tools.register(buildIndustryMapTool(ctx, resolved)),
      ctx.tools.register(buildIndustryTrackTool(ctx, resolved)),
      ctx.tools.register(buildIndustrySourceTool(ctx, resolved)),
      ctx.tools.register(buildCompanyScanTool(ctx, resolved)),
      ctx.tools.register(buildIndustryReportTool(ctx, resolved)),
    ]
    return () => {
      for (let i = disposers.length - 1; i >= 0; i -= 1) {
        const dispose = disposers[i]
        if (typeof dispose === 'function') dispose()
      }
    }
  }, 'industry-research: tools')

  // Programmatic read-only surface for sibling plugins and future UI.
  ctx.plugin(IndustryResearchService, resolved)

  // Optional human surface: only appears where the command service exists,
  // and never makes `commands` a required dependency of the plugin tree.
  ctx.inject(['commands'], (child) => {
    const childFiber = (child as { fiber?: { isDisposed?: boolean; signal?: AbortSignal } }).fiber
    if (fiber?.isDisposed || fiber?.signal?.aborted || childFiber?.isDisposed || childFiber?.signal?.aborted) return
    registerResearchCommand(child, resolved)
  })
  logger.info(`industry-research ${VERSION} mounted: 5 tools, skills from ${skillsRoot}`)
}
