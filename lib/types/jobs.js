/**
 * Optional access to the `ctx.jobs` background-job registry. The service is
 * never injected: it is looked up structurally at execution time, and tools
 * degrade to a deterministic sequential path when no job registry is mounted.
 * Only the minimal `start` surface this plugin uses is declared — everything
 * else stays opaque to the caller.
 * @module dsh-industry-research/jobs
 */
/** The job kind this plugin registers; the DSH job registry treats it as an opaque id namespace. */
export const RESEARCH_JOB_KIND = 'industry-research';
/**
 * Structural guard for the optional background-job registry.
 *
 * `ctx.get()` is untyped, so the looked-up value is proven to carry the one
 * method this plugin calls rather than asserted with a cast. A service mounted
 * under `jobs` without a callable `start` would otherwise be accepted here and
 * fail inside the batch path.
 * @param value - the value returned by `ctx.get('jobs')`.
 * @returns true when the value exposes a callable `start`.
 */
function isJobsLike(value) {
    if (typeof value !== 'object' || value === null)
        return false;
    return typeof value.start === 'function';
}
/**
 * Look up the optional background-job registry.
 * @param ctx - the plugin context.
 * @returns the registry surface, or undefined when no job service is mounted.
 */
export function lookupJobs(ctx) {
    const candidate = ctx.get('jobs');
    return isJobsLike(candidate) ? candidate : undefined;
}
/**
 * Start a job without letting an optional capability failure abort the main
 * tool. DSH may have the registry mounted while the calling agent's
 * composition has no job controller (`JOB_CONTROLLER_UNAVAILABLE`); the
 * caller must degrade instead of losing the report or the scan.
 * @param jobs - the looked-up registry.
 * @param spec - the job to start.
 * @returns either the job id or the reason it could not start.
 */
export function tryStartJob(jobs, spec) {
    try {
        return { started: true, id: jobs.start(spec) };
    }
    catch (error) {
        if (error instanceof Error) {
            const code = error.code;
            return { started: false, reason: typeof code === 'string' && code.length > 0 ? `${code}: ${error.message}` : error.message };
        }
        return { started: false, reason: String(error) };
    }
}
//# sourceMappingURL=jobs.js.map