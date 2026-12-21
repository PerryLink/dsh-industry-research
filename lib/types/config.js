/**
 * Config schema and resolution for `dsh-industry-research`. Every tunable is a
 * validated {@link Config} field changeable from cordis.yml; the resolution
 * step validates bounds so misconfiguration fails loud at mount. With
 * `enabled: false` the plugin registers nothing and stays inert.
 * @module dsh-industry-research/config
 */
import z from '@deepseek-ai/schemastery';
/** Schemastery schema: the loader validates and fills defaults before `apply`. */
export const Config = z.object({
    enabled: z.boolean().default(true),
    industryRoot: z.string().default('industry-research'),
    fetchTimeoutMs: z.number().default(20_000),
    timelineMaxEntries: z.number().default(500),
    sourceAllowlist: z.array(z.string()).default([]),
    sourceBlocklist: z.array(z.string()).default([]),
    offline: z.boolean().default(false),
    skillsDir: z.string(),
    skillsLocale: z.union(['zh', 'en']).default('zh'),
    reportLocale: z.union(['zh', 'en']).default('zh'),
    track: z.object({
        maxResultsPerTopic: z.number().default(10),
        maxFetchesPerCall: z.number().default(10),
        storeSnapshots: z.boolean().default(true),
        maxSnapshotBytes: z.number().default(1_000_000),
    }).default({ maxResultsPerTopic: 10, maxFetchesPerCall: 10, storeSnapshots: true, maxSnapshotBytes: 1_000_000 }),
    scan: z.object({
        maxFileBytes: z.number().default(1_048_576),
        maxFigureCandidates: z.number().default(100),
        strictTicker: z.boolean().default(true),
    }).default({ maxFileBytes: 1_048_576, maxFigureCandidates: 100, strictTicker: true }),
});
/** Throw unless `value` is a positive safe integer. */
function assertPositiveInt(name, value) {
    if (!Number.isSafeInteger(value) || value <= 0) {
        throw new TypeError(`${name} must be a positive safe integer, got ${String(value)}`);
    }
}
/** Throw unless every entry is a non-empty string. */
function assertStringList(name, value) {
    for (const entry of value) {
        if (typeof entry !== 'string' || entry.trim().length === 0) {
            throw new TypeError(`${name} entries must be non-empty strings, got ${JSON.stringify(entry)}`);
        }
    }
}
/**
 * Validate raw values and fill explicit defaults. Invalid bounds throw here —
 * misconfiguration fails loud at mount even without the Schemastery loader.
 * @param config - raw (possibly partial) plugin config.
 * @returns the fully resolved config.
 */
export function resolveConfig(config = {}) {
    const industryRoot = config.industryRoot ?? 'industry-research';
    if (typeof industryRoot !== 'string' || industryRoot.trim().length === 0) {
        throw new TypeError('industryRoot must be a non-empty path');
    }
    const fetchTimeoutMs = config.fetchTimeoutMs ?? 20_000;
    assertPositiveInt('fetchTimeoutMs', fetchTimeoutMs);
    const timelineMaxEntries = config.timelineMaxEntries ?? 500;
    assertPositiveInt('timelineMaxEntries', timelineMaxEntries);
    const sourceAllowlist = config.sourceAllowlist ?? [];
    assertStringList('sourceAllowlist', sourceAllowlist);
    const sourceBlocklist = config.sourceBlocklist ?? [];
    assertStringList('sourceBlocklist', sourceBlocklist);
    const skillsDir = config.skillsDir;
    if (skillsDir !== undefined && (typeof skillsDir !== 'string' || skillsDir.trim().length === 0)) {
        throw new TypeError('skillsDir must be a non-empty path when set');
    }
    const skillsLocale = config.skillsLocale ?? 'zh';
    if (skillsLocale !== 'zh' && skillsLocale !== 'en') {
        throw new TypeError(`skillsLocale must be "zh" or "en", got ${JSON.stringify(skillsLocale)}`);
    }
    const reportLocale = config.reportLocale ?? 'zh';
    if (reportLocale !== 'zh' && reportLocale !== 'en') {
        throw new TypeError(`reportLocale must be "zh" or "en", got ${JSON.stringify(reportLocale)}`);
    }
    const maxResultsPerTopic = config.track?.maxResultsPerTopic ?? 10;
    assertPositiveInt('track.maxResultsPerTopic', maxResultsPerTopic);
    const maxFetchesPerCall = config.track?.maxFetchesPerCall ?? 10;
    assertPositiveInt('track.maxFetchesPerCall', maxFetchesPerCall);
    const storeSnapshots = config.track?.storeSnapshots ?? true;
    const maxSnapshotBytes = config.track?.maxSnapshotBytes ?? 1_000_000;
    assertPositiveInt('track.maxSnapshotBytes', maxSnapshotBytes);
    const maxFileBytes = config.scan?.maxFileBytes ?? 1_048_576;
    assertPositiveInt('scan.maxFileBytes', maxFileBytes);
    const maxFigureCandidates = config.scan?.maxFigureCandidates ?? 100;
    assertPositiveInt('scan.maxFigureCandidates', maxFigureCandidates);
    const strictTicker = config.scan?.strictTicker ?? true;
    return {
        enabled: config.enabled ?? true,
        industryRoot,
        fetchTimeoutMs,
        timelineMaxEntries,
        sourceAllowlist,
        sourceBlocklist,
        offline: config.offline ?? false,
        skillsDir,
        skillsLocale,
        reportLocale,
        track: { maxResultsPerTopic, maxFetchesPerCall, storeSnapshots, maxSnapshotBytes },
        scan: { maxFileBytes, maxFigureCandidates, strictTicker },
    };
}
//# sourceMappingURL=config.js.map