/**
 * Optional access to the `ctx.jobs` background-job registry. The service is
 * never injected: it is looked up structurally at execution time, and tools
 * degrade to a deterministic sequential path when no job registry is mounted.
 * Only the minimal `start` surface this plugin uses is declared — everything
 * else stays opaque to the caller.
 * @module dsh-industry-research/jobs
 */

import type { Context } from '@deepseek-ai/cordis'

/** The job kind this plugin registers; the DSH job registry treats it as an opaque id namespace. */
export const RESEARCH_JOB_KIND = 'industry-research'

/** Terminal outcome a producer reports through its job hooks. */
export interface JobOutcomeLike {
  status: 'completed' | 'killed' | 'failed'
  output?: string
}

/** The hooks a job starter returns to the registry. */
export interface JobHooksLike {
  cancel(reason?: string): void
  done: Promise<JobOutcomeLike>
}

/** The minimal job-start spec this plugin passes to the registry. */
export interface JobStartLike {
  kind: string
  label: string
  owner?: string | undefined
  /** Optional link back to the tool call that produced the job (host 0.2.x). */
  toolCall?: { callId: string; rootCallId: string }
  run(): JobHooksLike
}

/** The minimal background-job registry surface this plugin uses. */
export interface JobsLike {
  start(spec: JobStartLike): string
}

/** The result of a best-effort job start. */
export type JobStartOutcome =
  | { readonly started: true; readonly id: string }
  | { readonly started: false; readonly reason: string }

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
function isJobsLike(value: unknown): value is JobsLike {
  if (typeof value !== 'object' || value === null) return false
  return typeof (value as { start?: unknown }).start === 'function'
}

/**
 * Look up the optional background-job registry.
 * @param ctx - the plugin context.
 * @returns the registry surface, or undefined when no job service is mounted.
 */
export function lookupJobs(ctx: Context): JobsLike | undefined {
  const candidate: unknown = ctx.get('jobs')
  return isJobsLike(candidate) ? candidate : undefined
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
export function tryStartJob(jobs: JobsLike, spec: JobStartLike): JobStartOutcome {
  try {
    return { started: true, id: jobs.start(spec) }
  } catch (error) {
    if (error instanceof Error) {
      const code = (error as { code?: unknown }).code
      return { started: false, reason: typeof code === 'string' && code.length > 0 ? `${code}: ${error.message}` : error.message }
    }
    return { started: false, reason: String(error) }
  }
}
