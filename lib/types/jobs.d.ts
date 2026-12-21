/**
 * Optional access to the `ctx.jobs` background-job registry. The service is
 * never injected: it is looked up structurally at execution time, and tools
 * degrade to a deterministic sequential path when no job registry is mounted.
 * Only the minimal `start` surface this plugin uses is declared — everything
 * else stays opaque to the caller.
 * @module dsh-industry-research/jobs
 */
import type { Context } from '@deepseek-ai/cordis';
/** The job kind this plugin registers; the DSH job registry treats it as an opaque id namespace. */
export declare const RESEARCH_JOB_KIND = "industry-research";
/** Terminal outcome a producer reports through its job hooks. */
export interface JobOutcomeLike {
    status: 'completed' | 'killed' | 'failed';
    output?: string;
}
/** The hooks a job starter returns to the registry. */
export interface JobHooksLike {
    cancel(reason?: string): void;
    done: Promise<JobOutcomeLike>;
}
/** The minimal job-start spec this plugin passes to the registry. */
export interface JobStartLike {
    kind: string;
    label: string;
    owner?: string | undefined;
    /** Optional link back to the tool call that produced the job (host 0.2.x). */
    toolCall?: {
        callId: string;
        rootCallId: string;
    };
    run(): JobHooksLike;
}
/** The minimal background-job registry surface this plugin uses. */
export interface JobsLike {
    start(spec: JobStartLike): string;
}
/** The result of a best-effort job start. */
export type JobStartOutcome = {
    readonly started: true;
    readonly id: string;
} | {
    readonly started: false;
    readonly reason: string;
};
/**
 * Look up the optional background-job registry.
 * @param ctx - the plugin context.
 * @returns the registry surface, or undefined when no job service is mounted.
 */
export declare function lookupJobs(ctx: Context): JobsLike | undefined;
/**
 * Start a job without letting an optional capability failure abort the main
 * tool. DSH may have the registry mounted while the calling agent's
 * composition has no job controller (`JOB_CONTROLLER_UNAVAILABLE`); the
 * caller must degrade instead of losing the report or the scan.
 * @param jobs - the looked-up registry.
 * @param spec - the job to start.
 * @returns either the job id or the reason it could not start.
 */
export declare function tryStartJob(jobs: JobsLike, spec: JobStartLike): JobStartOutcome;
//# sourceMappingURL=jobs.d.ts.map