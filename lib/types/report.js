/**
 * Report assembly for `industry_report`: load nothing itself — it turns the
 * already-loaded artifacts (chain map, timeline, company cards) into the
 * frozen evidence/sections/claims contract, validates model-authored drafts,
 * auto-drafts when the model supplied none, and renders the builtin-fallback
 * Markdown + manifest when no `ctx.researchReport` engine is mounted.
 * @module dsh-industry-research/report
 */
import { writeFile, mkdir } from 'node:fs/promises';
import { basename, isAbsolute, join } from 'node:path';
import { isIsoDate, validateStatus } from "./chain.js";
import { EVIDENCE_CATEGORIES } from "./timeline.js";
import { disclaimerOf } from "./company.js";
import { sha256Of } from "./sources.js";
import { reportText } from "./report-text.js";
import { citationLabel, findSource, resolveCitation } from "./provenance.js";
import { rootRelative } from "./versions.js";
/** The standard auto-draft section keys selectable via the `sections` argument. */
export const AUTO_SECTIONS = ['overview', 'chain', 'timeline', 'companies', 'gaps'];
/** How many timeline entries the auto-draft cites with claims. */
const AUTO_TIMELINE_CLAIMS = 10;
/** Render a source origin without leaking an absolute local path (local paths become root-relative). */
function reportOrigin(origin, industryRoot) {
    if (industryRoot === undefined || !isAbsolute(origin))
        return origin;
    const relative = rootRelative(industryRoot, origin);
    return relative.startsWith('..') ? basename(origin) : relative;
}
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
export function buildEvidence(artifacts, capturedAt, industryRoot) {
    const evidence = [];
    if (artifacts.chain !== undefined) {
        evidence.push({ id: 'E-chain', title: '产业链结构图 chain.json', origin: rootRelative(industryRoot, artifacts.chain.path), content: artifacts.chain.content, capturedAt });
    }
    if (artifacts.timeline !== undefined) {
        evidence.push({ id: 'E-timeline', title: '政策与动态时间线 timeline.jsonl', origin: rootRelative(industryRoot, artifacts.timeline.path), content: artifacts.timeline.content, capturedAt });
    }
    for (const { path, content, card } of artifacts.cards) {
        evidence.push({ id: `E-company-${card.slug}`, title: `公司速览卡 ${card.name}`, origin: rootRelative(industryRoot, path), content, capturedAt });
    }
    return evidence;
}
/**
 * Validate a draft against the registered evidence: every claim's
 * `evidenceIds` must reference registered evidence, and every `claimIds`
 * reference in the sections must resolve to a registered claim.
 * @param draft - the candidate draft.
 * @param evidenceIds - registered evidence ids.
 * @returns human-readable problems (empty when valid).
 */
export function validateDraft(draft, evidenceIds) {
    const problems = [];
    if (typeof draft.title !== 'string' || draft.title.trim().length === 0)
        problems.push('draft.title must be a non-empty string');
    if (draft.sections.length === 0)
        problems.push('draft.sections must not be empty');
    const claimIds = new Set();
    for (const claim of draft.claims) {
        if (typeof claim.id !== 'string' || claim.id.trim().length === 0) {
            problems.push('a claim has an empty id');
            continue;
        }
        if (claimIds.has(claim.id))
            problems.push(`duplicate claim id "${claim.id}"`);
        claimIds.add(claim.id);
        for (const evidenceId of claim.evidenceIds) {
            if (!evidenceIds.has(evidenceId))
                problems.push(`claim "${claim.id}" references unknown evidence "${evidenceId}"`);
        }
    }
    for (const section of draft.sections) {
        for (const paragraph of section.paragraphs) {
            for (const claimId of paragraph.claimIds ?? []) {
                if (!claimIds.has(claimId))
                    problems.push(`section "${section.heading}" references unregistered claim "${claimId}"`);
            }
        }
    }
    return problems;
}
/** Placeholder tokens a finished report must never ship. */
const PLACEHOLDER_RE = /\{\{|\}\}|TODO|FIXME|TBD/u;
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
export function validateDeliveryContract(draft, artifacts, evidenceIds) {
    const problems = [];
    if (typeof draft.title !== 'string' || draft.title.trim().length === 0)
        problems.push('delivery contract: draft.title is empty');
    if (draft.sections.length === 0)
        problems.push('delivery contract: draft has no sections');
    for (const [sectionIndex, section] of draft.sections.entries()) {
        if (typeof section.heading !== 'string' || section.heading.trim().length === 0) {
            problems.push(`delivery contract: section[${sectionIndex}] has an empty heading`);
        }
        if (section.paragraphs.length === 0)
            problems.push(`delivery contract: section "${section.heading}" has no paragraphs`);
        for (const [paragraphIndex, paragraph] of section.paragraphs.entries()) {
            if (typeof paragraph.text !== 'string' || paragraph.text.trim().length === 0) {
                problems.push(`delivery contract: section "${section.heading}" paragraph[${paragraphIndex}] is empty`);
            }
        }
    }
    for (const claim of draft.claims) {
        if (typeof claim.text !== 'string' || claim.text.trim().length === 0)
            problems.push(`delivery contract: claim "${claim.id}" has empty text`);
        if (claim.evidenceIds.length === 0)
            problems.push(`delivery contract: claim "${claim.id}" has no evidence`);
        for (const evidenceId of claim.evidenceIds) {
            if (!evidenceIds.has(evidenceId))
                problems.push(`delivery contract: claim "${claim.id}" references unknown evidence "${evidenceId}"`);
        }
    }
    for (const text of [draft.title, ...draft.sections.flatMap(section => section.paragraphs.map(paragraph => paragraph.text)), ...draft.claims.map(claim => claim.text)]) {
        if (PLACEHOLDER_RE.test(text))
            problems.push(`delivery contract: placeholder residue in ${JSON.stringify(text.slice(0, 60))}`);
    }
    const now = new Date();
    if (artifacts.chain !== undefined) {
        for (const node of artifacts.chain.map.nodes) {
            problems.push(...validateStatus(node.status, node.statusAsOf, `chain node "${node.id}"`, now));
            for (const [metricIndex, metric] of node.metrics.entries()) {
                if (metric.value !== undefined && (typeof metric.sourceRef !== 'string' || metric.sourceRef.trim().length === 0)) {
                    problems.push(`delivery contract: chain node "${node.id}" metric[${metricIndex}] carries a value without a sourceRef`);
                }
                else if (metric.value !== undefined && metric.sourceRef !== undefined) {
                    const citation = resolveCitation(artifacts.sources, metric.sourceRef, `chain node "${node.id}" metric[${metricIndex}]`);
                    if (citation.problem !== undefined)
                        problems.push(`delivery contract: ${citation.problem}`);
                }
            }
        }
    }
    for (const { card } of artifacts.cards) {
        problems.push(...validateStatus(card.status, card.statusAsOf, `company card "${card.name}"`, now));
        for (const [metricIndex, metric] of (card.metrics ?? []).entries()) {
            if (typeof metric.source !== 'string' || metric.source.trim().length === 0) {
                problems.push(`delivery contract: company card "${card.name}" metric[${metricIndex}] carries a value without a source`);
            }
            else {
                const citation = resolveCitation(artifacts.sources, metric.source, `company card "${card.name}" metric[${metricIndex}]`);
                if (citation.problem !== undefined)
                    problems.push(`delivery contract: ${citation.problem}`);
            }
            if (typeof metric.asOf !== 'string' || metric.asOf.trim().length === 0) {
                problems.push(`delivery contract: company card "${card.name}" metric[${metricIndex}] carries a value without an asOf`);
            }
            else if (!isIsoDate(metric.asOf)) {
                problems.push(`delivery contract: company card "${card.name}" metric[${metricIndex}] asOf ${JSON.stringify(metric.asOf)} is not a valid ISO-8601 date`);
            }
            else if (Date.parse(metric.asOf) > now.getTime()) {
                problems.push(`delivery contract: company card "${card.name}" metric[${metricIndex}] asOf ${JSON.stringify(metric.asOf)} is in the future`);
            }
        }
    }
    return problems;
}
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
export function autoDraft(industry, artifacts, sections = [...AUTO_SECTIONS], locale = 'zh') {
    const R = reportText(locale);
    const wanted = new Set(sections);
    const claims = [];
    const draftSections = [];
    if (wanted.has('overview')) {
        const presence = [
            artifacts.chain !== undefined ? R.chainPresence(artifacts.chain.map.nodes.length, artifacts.chain.map.edges.length) : R.chainMissing,
            artifacts.timeline !== undefined ? R.timelinePresence(artifacts.timeline.entries.length) : R.timelineMissing,
            R.cardsPresence(artifacts.cards.length),
        ];
        draftSections.push({
            heading: R.headings.overview,
            paragraphs: [{ text: R.overview(industry, presence.join(R.presenceSeparator)) }],
        });
    }
    if (wanted.has('chain')) {
        const paragraphs = [];
        if (artifacts.chain !== undefined) {
            const map = artifacts.chain.map;
            for (const tier of ['upstream', 'midstream', 'downstream']) {
                const names = map.nodes.filter(node => node.tier === tier).map(node => node.name);
                paragraphs.push({ text: `${R.tier(tier)}: ${names.length > 0 ? names.join(locale === 'en' ? ', ' : '、') : R.noNodes}` });
            }
            const edgeText = map.edges.map(edge => {
                const from = map.nodes.find(node => node.id === edge.from)?.name ?? edge.from;
                const to = map.nodes.find(node => node.id === edge.to)?.name ?? edge.to;
                return R.edge(from, to, edge.note);
            });
            if (edgeText.length > 0)
                paragraphs.push({ text: R.chainRelations(edgeText.join(R.presenceSeparator)) });
            const metricClaims = [];
            for (const node of map.nodes) {
                node.metrics.forEach((metric, index) => {
                    // A reportable numeric claim needs a fully sourced value: source + asOf.
                    if (metric.value === undefined || metric.sourceRef === undefined || metric.asOf === undefined)
                        return;
                    const id = `C-chain-${node.id}-${index}`;
                    const sourceLabel = citationLabel(findSource(artifacts.sources, metric.sourceRef), metric.sourceRef);
                    claims.push({
                        id,
                        text: R.chainMetricClaim(node.name, metric.key, metric.value, metric.unit, metric.asOf, sourceLabel),
                        evidenceIds: ['E-chain'],
                    });
                    metricClaims.push(id);
                });
            }
            if (metricClaims.length > 0) {
                paragraphs.push({ text: R.chainMetricsIntro, claimIds: metricClaims });
            }
            else {
                paragraphs.push({ text: R.chainNoMetrics });
            }
        }
        else {
            paragraphs.push({ text: R.chainPending });
        }
        draftSections.push({ heading: R.headings.chain, paragraphs });
    }
    if (wanted.has('timeline')) {
        const paragraphs = [];
        if (artifacts.timeline !== undefined && artifacts.timeline.entries.length > 0) {
            const recent = artifacts.timeline.entries.slice(-AUTO_TIMELINE_CLAIMS);
            let claimIndex = 0;
            for (const category of [...EVIDENCE_CATEGORIES, null]) {
                const group = recent.filter(entry => (entry.evidenceCategory ?? null) === category);
                if (group.length === 0)
                    continue;
                paragraphs.push({ text: R.timelineCategory(category) });
                for (const entry of group) {
                    const id = `C-timeline-${claimIndex}`;
                    claimIndex += 1;
                    claims.push({ id, text: R.timelineClaim(entry.date, entry.title, entry.url), evidenceIds: ['E-timeline'] });
                    paragraphs.push({ text: R.timelineParagraph(entry.date, entry.title), claimIds: [id] });
                }
            }
            if (artifacts.timeline.entries.length > recent.length) {
                paragraphs.push({ text: R.timelineMore(artifacts.timeline.entries.length, recent.length) });
            }
        }
        else {
            paragraphs.push({ text: R.timelinePending });
        }
        draftSections.push({ heading: R.headings.timeline, paragraphs });
    }
    if (wanted.has('companies')) {
        const paragraphs = [];
        if (artifacts.cards.length > 0) {
            for (const { card } of artifacts.cards) {
                const claimIds = [];
                for (const [index, metric] of (card.metrics ?? []).entries()) {
                    const id = `C-card-${card.slug}-${index}`;
                    claims.push({
                        id,
                        text: R.companyMetricClaim(card.name, metric.key, metric.value, metric.unit, metric.asOf, metric.source),
                        evidenceIds: [`E-company-${card.slug}`],
                    });
                    claimIds.push(id);
                }
                paragraphs.push({
                    text: R.companyParagraph(card.name, card.asOf, card.sources.length, card.figureCandidates.length, card.gaps.length),
                    ...(claimIds.length === 0 ? {} : { claimIds }),
                });
            }
        }
        else {
            paragraphs.push({ text: R.companyPending });
        }
        draftSections.push({ heading: R.headings.companies, paragraphs });
    }
    if (wanted.has('gaps')) {
        draftSections.push({
            heading: R.headings.gaps,
            paragraphs: artifacts.gaps.length > 0
                ? artifacts.gaps.map(gap => ({ text: gap }))
                : [{ text: R.gapsEmpty }],
        });
    }
    const title = R.title(industry);
    return { title, sections: draftSections, claims };
}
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
export function renderFallbackMarkdown(industry, draft, evidence, generatedAt, machineCheck = [], perspectives = { bull: [], bear: [] }, sources = [], industryRoot, locale = 'zh') {
    const R = reportText(locale);
    const lines = [
        `# ${draft.title}`,
        '',
        ...R.fallbackHeader(industry, generatedAt, disclaimerOf(locale)).split('\n'),
        '',
    ];
    for (const section of draft.sections) {
        lines.push(`## ${section.heading}`, '');
        for (const paragraph of section.paragraphs) {
            const markers = (paragraph.claimIds ?? []).map(id => `[${id}]`).join('');
            lines.push(`${paragraph.text}${markers}`, '');
        }
    }
    lines.push(R.appendixSources, '', R.sourceTableHeader, '|---|---|---|---|');
    for (const item of evidence) {
        lines.push(`| ${item.id} | ${R.evidenceOrigin(item.title, item.origin)} | \`${sha256Of(item.content)}\` | ${item.capturedAt} |`);
    }
    lines.push('', R.appendixClaims, '');
    if (draft.claims.length > 0) {
        lines.push(R.claimsTableHeader, '|---|---|---|---|');
        for (const claim of draft.claims) {
            lines.push(`| ${claim.id} | ${claim.text} | ${claim.evidenceIds.join(', ')} | unverified |`);
        }
    }
    else {
        lines.push(R.noClaims);
    }
    lines.push('', R.appendixSourceRegistry, '');
    if (sources.length > 0) {
        lines.push(R.sourceRegistryHeader, '|---|---|---|---|---|---|---|');
        for (const source of sources) {
            const origin = source.finalUrl !== undefined && source.finalUrl !== source.origin
                ? `${reportOrigin(source.origin, industryRoot)} → ${source.finalUrl}`
                : `\`${reportOrigin(source.origin, industryRoot)}\``;
            lines.push(`| ${source.ref} | ${R.sourceKind(source.kind)} | ${source.contentKind ?? R.fullText} | ${origin} | \`${source.contentPath ?? ''}\` | ${source.note ?? ''} | \`${source.sha256}\` |`);
        }
    }
    else {
        lines.push(R.noSources);
    }
    lines.push('', R.multiPerspective, '', R.bullHeading);
    if (perspectives.bull.length > 0) {
        for (const point of perspectives.bull) {
            lines.push(`- ${point.text}${point.evidenceIds.length > 0 ? R.evidenceSuffix(point.evidenceIds.join(', ')) : ''}`);
        }
    }
    else {
        lines.push(R.none);
    }
    lines.push('', R.bearHeading);
    if (perspectives.bear.length > 0) {
        for (const point of perspectives.bear)
            lines.push(`- ${point.text}`);
    }
    else {
        lines.push(R.none);
    }
    lines.push('', R.machineCheck, '');
    if (machineCheck.length > 0) {
        for (const finding of machineCheck)
            lines.push(`- ${finding}`);
    }
    else {
        lines.push(R.noMachineCheck);
    }
    lines.push('');
    return lines.join('\n');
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
export async function writeFallbackReport(reportDir, industry, draft, evidence, gaps, generatedAt, machineCheck = [], perspectives = { bull: [], bear: [] }, sources = [], industryRoot, locale = 'zh') {
    await mkdir(reportDir, { recursive: true });
    const reportPath = join(reportDir, 'report.md');
    const manifestPath = join(reportDir, 'manifest.json');
    const manifest = {
        engine: 'builtin-fallback',
        industry,
        title: draft.title,
        generatedAt,
        disclaimer: disclaimerOf(locale),
        evidence: evidence.map(item => ({
            id: item.id,
            title: item.title,
            origin: item.origin,
            sha256: sha256Of(item.content),
            capturedAt: item.capturedAt,
            bytes: Buffer.byteLength(item.content, 'utf8'),
        })),
        claims: draft.claims.map(claim => ({ ...claim, status: 'unverified' })),
        sources: sources.map(source => ({
            ref: source.ref,
            origin: reportOrigin(source.origin, industryRoot),
            sha256: source.sha256,
            ...(source.kind !== undefined ? { kind: source.kind } : {}),
            ...(source.contentKind !== undefined ? { contentKind: source.contentKind } : {}),
            ...(source.note !== undefined ? { note: source.note } : {}),
            ...(source.contentPath !== undefined ? { contentPath: source.contentPath } : {}),
            ...(source.bytes !== undefined ? { bytes: source.bytes } : {}),
            ...(source.finalUrl !== undefined ? { finalUrl: source.finalUrl } : {}),
        })),
        gaps: [...gaps],
        machineCheck: [...machineCheck],
        perspectives: { bull: [...perspectives.bull], bear: [...perspectives.bear] },
    };
    await writeFile(reportPath, renderFallbackMarkdown(industry, draft, evidence, generatedAt, machineCheck, perspectives, sources, industryRoot, locale), 'utf8');
    await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
    return { reportPath, manifestPath };
}
/**
 * The report directory name for one generation: `<YYYYMMDD-HHmmss>` with a
 * numeric suffix when the same second collides.
 * @param at - the generation time.
 * @param exists - whether a candidate directory already exists.
 * @returns the directory name (not a path).
 */
export function reportDirName(at, exists) {
    const pad = (value) => String(value).padStart(2, '0');
    const base = `${at.getFullYear()}${pad(at.getMonth() + 1)}${pad(at.getDate())}-${pad(at.getHours())}${pad(at.getMinutes())}${pad(at.getSeconds())}`;
    if (!exists(base))
        return base;
    for (let suffix = 2;; suffix += 1) {
        const candidate = `${base}-${suffix}`;
        if (!exists(candidate))
            return candidate;
    }
}
//# sourceMappingURL=report.js.map