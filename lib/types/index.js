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
import { existsSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { FileSystemSkillProvider } from '@deepseek-ai/dsh-skill-filesystem';
import { isFiberLive } from '@perrylink/dsh-core/runtime/lifecycle';
import { resolveConfig } from "./config.js";
import { buildIndustryMapTool } from "./tools/map.js";
import { buildIndustryTrackTool } from "./tools/track.js";
import { buildIndustrySourceTool } from "./tools/source.js";
import { buildCompanyScanTool } from "./tools/company.js";
import { buildIndustryReportTool } from "./tools/report.js";
import { registerResearchCommand } from "./commands.js";
import { IndustryResearchService } from "./service.js";
import { VERSION } from "./version.js";
export const name = 'industry-research';
/** The five tools and the skill provider; web/engine stay optional lookups. */
export const inject = ['skills', 'tools'];
// Service Definition — the public contract surface re-exported by the plugin:
// config, models, the five tool builders and their result value types, plus
// the frozen structural contracts of the optional web / researchReport seams.
export { Config, resolveConfig } from "./config.js";
export { VERSION } from "./version.js";
export { IndustryResearchService } from "./service.js";
export { reportText } from "./report-text.js";
export { listIndustries } from "./industries.js";
export { CHAIN_TIERS, COMPANY_STATUSES, chainGaps, isIsoDate, validateChainMap, validateStatus } from "./chain.js";
export { analyzeBottlenecks, renderChainSvg, xmlEscape } from "./chain-svg.js";
export { DEPTH_LEVELS, DEPTH_PROFILES, resolveDepth } from "./depth.js";
export { INDUSTRY_TAXONOMY, taxonomyEntry } from "./taxonomy.js";
export { ARTIFACT_CHANGES, latestHashes, readVersions, recordVersion, rootRelative, verifyVersion } from "./versions.js";
export { lookupJobs } from "./jobs.js";
export { readResearchState, summarizeDelta, updateResearchState, writeResearchState } from "./research-state.js";
export { adversarialCheck, renderRedReviewNote } from "./adversarial.js";
export { PERSPECTIVE_SIDES, renderPerspectivesNote, synthesizePerspectives } from "./perspectives.js";
export { loadSources, registerSource, saveSources, sha256Of, SOURCE_KINDS } from "./sources.js";
export { citationLabel, findSource, markUnparseablePdfSegments, propagateOriginUnverified, resolveCitation, sourceKindLabel, UNPARSEABLE_PDF_MARKER } from "./provenance.js";
export { EVIDENCE_CATEGORIES, mergeTimeline, normalizeUrl, readTimeline, sourceAllowed, validateEvidenceCategory } from "./timeline.js";
export { boundFigures, disclaimerOf, readCard, renderCardMarkdown, scanFile, validateCompanyCard, validateTicker, writeCard, DISCLAIMER, DISCLAIMER_EN, READABLE_EXTENSIONS, TICKER_FORMATS } from "./company.js";
export { autoDraft, AUTO_SECTIONS, buildEvidence, renderFallbackMarkdown, reportDirName, validateDeliveryContract, validateDraft, writeFallbackReport } from "./report.js";
export { lookupEngine } from "./engine-bridge.js";
export { lookupWeb, requestSignal, requireWeb, webErrorMessage } from "./web.js";
export { resolveContained, resolveIndustryRoot, resolveWorkspaceFile, safeSegment } from "./paths.js";
export { chainPathOf, chainSvgPathOf, companyDirOf, industryDirOf, notesDirOf, reportsDirOf, researchStatePathOf, sourcesPathOf, timelinePathOf, versionsPathOf, workspaceOf } from "./toolkit.js";
export { buildIndustryMapTool } from "./tools/map.js";
export { buildIndustryTrackTool } from "./tools/track.js";
export { buildIndustrySourceTool } from "./tools/source.js";
export { buildCompanyScanTool } from "./tools/company.js";
export { buildIndustryReportTool, loadArtifacts } from "./tools/report.js";
export { companyPresentationMeta, mapPresentationMeta, reportPresentationMeta, sourcePresentationMeta, trackPresentationMeta } from "./presentation.js";
/** Directory of this module: `src/` under tsx/vitest or `lib/` when built. */
const MODULE_DIR = dirname(fileURLToPath(import.meta.url));
/** Whether a directory contains at least one `<skill>/SKILL.md` bundle. */
function hasSkillBundles(dir) {
    if (!existsSync(dir))
        return false;
    let entries;
    try {
        entries = readdirSync(dir, { withFileTypes: true });
    }
    catch {
        return false;
    }
    return entries.some(entry => entry.isDirectory() && existsSync(join(dir, entry.name, 'SKILL.md')));
}
/**
 * Resolve the skills root to publish and fail loud on misconfiguration: an
 * explicit `skillsDir` must exist and hold bundles, and the packaged default
 * (`skills/` beside `src/` or `lib/`) must exist — never mount silently with
 * zero skills.
 * @param skillsDir - explicit config override, if any.
 * @returns the validated skills root.
 */
function resolveSkillsRoot(skillsDir, skillsLocale) {
    if (skillsDir !== undefined) {
        const root = resolve(skillsDir);
        if (!hasSkillBundles(root)) {
            throw new Error(`industry-research: config.skillsDir "${skillsDir}" does not exist or contains no <skill>/SKILL.md bundles`);
        }
        return root;
    }
    const root = join(MODULE_DIR, '..', skillsLocale === 'en' ? 'skills-en' : 'skills');
    if (!hasSkillBundles(root)) {
        throw new Error(`industry-research: packaged skills root ${root} is missing; expected ${skillsLocale === 'en' ? 'skills-en' : 'skills'}/<name>/SKILL.md bundles beside the built lib/. Set config.skillsDir to an explicit root.`);
    }
    return root;
}
/**
 * Mount the research pack: validate config (fail loud), publish the packaged
 * skills, and register the five tools. With `enabled: false` nothing is
 * registered and the plugin stays inert.
 * @param ctx - the plugin context (host).
 * @param config - raw plugin config.
 */
export function apply(ctx, config = {}) {
    if (!isFiberLive(ctx))
        return;
    const fiber = ctx.fiber;
    const resolved = resolveConfig(config);
    const logger = ctx.logger('industry-research');
    if (!resolved.enabled) {
        logger.info('disabled: enabled is false — no research capabilities are mounted');
        return;
    }
    const skillsRoot = resolveSkillsRoot(resolved.skillsDir, resolved.skillsLocale);
    // Service Provider — publishes the packaged methodology skills through
    // ctx.skills.registerProvider and registers the five research tools below.
    ctx.effect(function* () {
        yield ctx.skills.registerProvider(control => new FileSystemSkillProvider(ctx, control, {
            providerName: 'industry-research',
            includeDefaultRoots: false,
            customSkillDirs: [skillsRoot],
            watch: false,
        }));
    }, 'industry-research: skill provider');
    // Consumer — at execution time the tool handlers consume the optional
    // ctx.web and ctx.researchReport services (structural lookup, never injected).
    ctx.effect(() => {
        const disposers = [
            ctx.tools.register(buildIndustryMapTool(ctx, resolved)),
            ctx.tools.register(buildIndustryTrackTool(ctx, resolved)),
            ctx.tools.register(buildIndustrySourceTool(ctx, resolved)),
            ctx.tools.register(buildCompanyScanTool(ctx, resolved)),
            ctx.tools.register(buildIndustryReportTool(ctx, resolved)),
        ];
        return () => {
            for (let i = disposers.length - 1; i >= 0; i -= 1) {
                const dispose = disposers[i];
                if (typeof dispose === 'function')
                    dispose();
            }
        };
    }, 'industry-research: tools');
    // Programmatic read-only surface for sibling plugins and future UI.
    ctx.plugin(IndustryResearchService, resolved);
    // Optional human surface: only appears where the command service exists,
    // and never makes `commands` a required dependency of the plugin tree.
    ctx.inject(['commands'], (child) => {
        const childFiber = child.fiber;
        if (fiber?.isDisposed || fiber?.signal?.aborted || childFiber?.isDisposed || childFiber?.signal?.aborted)
            return;
        registerResearchCommand(child, resolved);
    });
    logger.info(`industry-research ${VERSION} mounted: 5 tools, skills from ${skillsRoot}`);
}
//# sourceMappingURL=index.js.map