/**
 * Durable, replay-safe presentation projections for the Web client tool cards.
 * These objects are persisted on `tool/result.meta` by DSH; they must contain
 * only lossless JSON values and must never perform I/O. The browser card reads
 * them through `tool.call.toolview` and opens the recorded workspace paths.
 * @module dsh-industry-research/presentation
 */
/** Build the `industry_map` card projection. */
export function mapPresentationMeta(value) {
    return {
        kind: 'industry-map',
        industry: value.industry,
        chainPath: value.chainPath,
        svgPath: value.svgPath,
        updated: value.updated,
        nodes: (value.chain?.nodes ?? []).map(node => ({
            id: node.id,
            name: node.name,
            tier: node.tier,
            ...(node.status === undefined ? {} : { status: node.status }),
        })),
        edges: (value.chain?.edges ?? []).map(edge => ({
            from: edge.from,
            to: edge.to,
            ...(edge.note === undefined ? {} : { note: edge.note }),
        })),
        gaps: value.gaps,
        bottlenecks: value.bottlenecks.map(bottleneck => ({ id: bottleneck.id, name: bottleneck.name, kind: bottleneck.kind })),
    };
}
/** Build the `industry_track` card projection. */
export function trackPresentationMeta(value) {
    return {
        kind: 'industry-track',
        industry: value.industry,
        path: value.path,
        addedCount: value.added.length,
        total: value.total,
        duplicates: value.duplicates,
        blocked: value.blocked,
        tooOld: value.tooOld,
        truncated: value.truncated,
        ...(value.background === undefined ? {} : { background: value.background }),
        added: value.added.slice(0, 20).map(entry => ({
            date: entry.date,
            title: entry.title,
            url: entry.url,
            ...(entry.sourceRef === undefined ? {} : { sourceRef: entry.sourceRef }),
            ...(entry.finalUrl === undefined ? {} : { finalUrl: entry.finalUrl }),
            ...(entry.evidenceCategory === undefined ? {} : { evidenceCategory: entry.evidenceCategory }),
        })),
    };
}
/** Project one persisted company card. */
function companyMeta(card, cardPath) {
    return {
        name: card.name,
        slug: card.slug,
        cardPath,
        ...(card.ticker === undefined ? {} : { ticker: card.ticker }),
        ...(card.status === undefined ? {} : { status: card.status }),
        ...(card.statusAsOf === undefined ? {} : { statusAsOf: card.statusAsOf }),
        metrics: (card.metrics ?? []).map(metric => ({
            key: metric.key,
            value: metric.value,
            ...(metric.unit === undefined ? {} : { unit: metric.unit }),
            asOf: metric.asOf,
            source: metric.source,
        })),
        ...(card.industries === undefined ? {} : { industries: card.industries }),
        gapCount: card.gaps.length,
        figureCount: card.figureCandidates.length,
        webSourceCount: card.webSources?.length ?? 0,
    };
}
/** Build the `company_scan` card projection. */
export function companyPresentationMeta(value) {
    if ('results' in value) {
        return {
            kind: 'company-scan-batch',
            mode: value.mode,
            results: value.results.map(result => ({
                name: result.name,
                slug: result.slug,
                cardPath: result.cardPath,
                ...(result.card.ticker === undefined ? {} : { ticker: result.card.ticker }),
                metricCount: (result.card.metrics ?? []).length,
                gapCount: result.card.gaps.length,
            })),
            failures: value.failures,
            ...(value.degraded === undefined ? {} : { degraded: value.degraded.reason }),
        };
    }
    return {
        kind: 'company-scan',
        ...companyMeta(value.card, value.cardPath),
    };
}
/** Build the `industry_report` card projection. */
export function reportPresentationMeta(value) {
    const verdictCounts = value.verdicts === null
        ? null
        : {
            verified: value.verdicts.filter(verdict => verdict.status === 'verified').length,
            unverified: value.verdicts.filter(verdict => verdict.status === 'unverified').length,
            contradicted: value.verdicts.filter(verdict => verdict.status === 'contradicted').length,
        };
    const reportFile = value.reportPath
        ?? (value.engine === 'research-report' ? `${value.reportDir}/report.md` : null);
    const manifestFile = value.manifestPath
        ?? (value.engine === 'research-report' ? `${value.reportDir}/manifest.json` : null);
    return {
        kind: 'industry-report',
        engine: value.engine,
        reportDir: value.reportDir,
        reportFile,
        manifestFile,
        sealHash: value.sealHash,
        claims: value.claims,
        evidence: value.evidence,
        verdictCounts,
        gaps: value.gaps,
        machineCheckCount: value.machineCheck.length,
        review: value.review,
        perspectives: value.perspectives,
        generatedAt: value.generatedAt,
    };
}
/** Build the `industry_source` card projection. */
export function sourcePresentationMeta(value) {
    return {
        kind: 'industry-source',
        industry: value.industry,
        sourceRef: value.sourceRef,
        origin: value.origin,
        title: value.title,
        sha256: value.sha256,
        bytes: value.bytes,
        ...(value.contentPath === null ? {} : { contentPath: value.contentPath }),
        ...(value.finalUrl === null ? {} : { finalUrl: value.finalUrl }),
        ...(value.truncated ? { truncated: true } : {}),
        ...(value.note === null ? {} : { note: value.note }),
    };
}
/**
 * The tool pipeline types `output.presentationMeta` as lossless `JsonValue`.
 * The projections above are plain JSON by construction; this single cast at
 * the boundary keeps their richer host-side types for tests and callers while
 * satisfying the tool contract.
 * @param value - one pure projection.
 * @returns the same value as the tool pipeline's JSON type.
 */
export function asJsonValue(value) {
    return value;
}
//# sourceMappingURL=presentation.js.map