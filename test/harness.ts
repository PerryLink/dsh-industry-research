/**
 * Shared test harness: REAL Cordis `Context`, REAL `SessionStore`/`Session`
 * with a per-suite temp workspace as the session cwd, the REAL
 * SystemPrompt/ToolRuntime/SkillRegistry from the 0.2.3-alpha.4 peers, and the
 * REAL `WebRuntime` seam when a suite mounts web (providers at that pluggable
 * edge are scripted, exactly as the harness's own tool-web tests do). The
 * optional `ctx.researchReport` engine is mounted through the REAL Cordis
 * service mechanism. Nothing here hand-writes a harness service.
 * @module dsh-industry-research/test/harness
 */

import { Context, Service } from '@deepseek-ai/cordis'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { buildSessionHeader, checkSessionLog, SessionId } from '@deepseek-ai/dsh-session'
import type { Session, SessionHeaderMeta } from '@deepseek-ai/dsh-session'
import { ArraySessionData } from '@deepseek-ai/dsh-session-data'
import PersistedSessionDataService from '@deepseek-ai/dsh-session-data-persisted'
import SessionProjectionRegistry from '@deepseek-ai/dsh-session-projection'
import SessionStore from '@deepseek-ai/dsh-session-store'
import * as NativeToolRegistry from '@deepseek-ai/dsh-tool-registry-native'
import SystemPrompt from '@deepseek-ai/dsh-system-prompt'
import ToolRuntime, { type ToolExecutionResult } from '@deepseek-ai/dsh-tools'
import SkillRegistry from '@deepseek-ai/dsh-skill'
import WebRuntime from '@deepseek-ai/dsh-web'
import type { WebFetchProvider, WebSearchProvider } from '@deepseek-ai/dsh-web'
import type { Agent } from '@deepseek-ai/dsh-agent'
import { CallId } from './call-id.ts'
import type { AssembleReportRequest, AssembleReportResult } from '../src/engine-bridge.ts'

/** Everything a mounted base hands back to a test. */
export interface BaseHarness {
  /** The mounting context (session store + system prompt + tools + skills). */
  readonly ctx: Context
  /** A real session whose header cwd is the temp workspace. */
  readonly session: Session
  /** A minimal real-shaped agent pointing at the session. */
  readonly agent: Agent
  /** The temp workspace root (owned by the caller; removed on teardown). */
  readonly workspace: string
}

const TEMP_PREFIX = 'dsh-industry-research-test-'

/**
 * Create a store-owned session from array-backed data, preserving the removed
 * synchronous store-create contract (synchronous return,
 * `session/created` announced). The effect releases the store entry and the
 * data on unload.
 * @param ctx - context owning the mounted `SessionStore`.
 * @param id - explicit session id (the alpha.4 API has no auto-id).
 * @param meta - header fields (the harness passes the temp workspace cwd).
 * @returns the entered and announced session.
 */
function createSession(ctx: Context, id: SessionId, meta?: SessionHeaderMeta): Session {
  const header = buildSessionHeader(id, meta)
  // 0.3.0: array data binds the `sessionData` service that creates it.
  const data = new ArraySessionData(checkSessionLog(id, header, undefined, undefined, 'snapshot'), ctx.sessionData)
  const session = ctx.sessions.prepare(data, { mode: 'create' })
  ctx.effect(function* () {
    const detach = ctx.sessions.enter(session)
    try {
      ctx.sessions.announce(session)
    } catch (error) {
      detach()
      throw error
    }
    yield async () => {
      await data.close()
      detach()
    }
  }, 'test: createSession')
  return session
}

/**
 * Mount the real services the plugin injects, plus a real session rooted in a
 * fresh temp workspace and a minimal agent for tool execution.
 * @param sessionId - session id to create (defaults to `ir-harness`).
 * @returns the mounted base.
 */
export async function mountBase(sessionId = 'ir-harness'): Promise<BaseHarness> {
  const ctx = new Context()
  await ctx.plugin(SessionStore)
  // 0.3.0: `SessionProjectionRegistry` statically injects `sessionData`; the
  // provider mounts before it (and before the first SessionData) so the
  // registry activates and every state read has a backing service.
  await ctx.plugin(PersistedSessionDataService)
  await ctx.plugin(SessionProjectionRegistry)
  const workspace = await mkdtemp(path.join(tmpdir(), TEMP_PREFIX))
  const session = createSession(ctx, SessionId(sessionId), { cwd: workspace })
  await ctx.plugin(SystemPrompt, { personaPrefix: '' })
  await ctx.plugin(ToolRuntime)
  // 0.2.3-alpha.4: tools execute through a root registry; the deployment
  // default is the native registry plugin.
  await ctx.plugin(NativeToolRegistry)
  await ctx.plugin(SkillRegistry)
  const agent = {
    session,
    status: 'idle',
    options: {},
    reserveTurnAdmission: () => () => undefined,
  } as unknown as Agent
  return { ctx, session, agent, workspace }
}

/** Remove the temp workspace a base was mounted on (only own mkdtemp dirs). */
export async function unmountBase(base: BaseHarness): Promise<void> {
  const expected = path.join(tmpdir(), TEMP_PREFIX)
  if (!base.workspace.startsWith(expected)) throw new Error(`refusing to remove non-harness dir: ${base.workspace}`)
  // The async red-review job appends red-review-note.md after the report is
  // produced, racing teardown: its O_CREAT append can re-create a file between
  // the recursive unlink pass and the final rmdir (ENOTEMPTY on Linux). Retry
  // briefly to close that window.
  for (let attempt = 0; ; attempt++) {
    try {
      await rm(base.workspace, { recursive: true, force: true })
      return
    } catch (error) {
      if (attempt >= 20) throw error
      await new Promise(resolve => setTimeout(resolve, 25))
    }
  }
}

/** Mount the plugin under test on a harness context. */
export async function mountPlugin(base: BaseHarness, config: Record<string, unknown> = {}) {
  const plugin = await import('../src/index.ts')
  return base.ctx.plugin(plugin as never, config as never)
}

let callCounter = 0

/** Execute one tool through the real registry pipeline as the harness agent. */
export async function callTool(base: BaseHarness, name: string, args: unknown): Promise<ToolExecutionResult> {
  callCounter += 1
  // 0.2.2: execute() takes a whole batch and settles one result per call.
  const encoded = JSON.stringify(args)
  if (encoded === undefined) throw new TypeError('tool arguments must encode as JSON')
  const batch = await base.ctx.tools.execute({
    calls: [{ type: 'tool-call', id: CallId(`ir-call-${callCounter}`), name, arguments: encoded }],
    signal: new AbortController().signal,
    agent: base.agent,
  })
  const outcome = batch.results[0]
  if (outcome === undefined) throw new Error(`tool executor settled no result for ${name}`)
  return outcome.result
}

/**
 * Mount the REAL web seam with scripted providers at its pluggable edge.
 * @param base - the mounted base.
 * @param search - scripted search provider, if any.
 * @param fetchProvider - scripted fetch provider, if any.
 */
export async function mountWeb(base: BaseHarness, search?: WebSearchProvider, fetchProvider?: WebFetchProvider): Promise<void> {
  await base.ctx.plugin(WebRuntime, {})
  if (search !== undefined) base.ctx.web.registerSearchProvider(search)
  if (fetchProvider !== undefined) base.ctx.web.registerFetchProvider(fetchProvider)
}

/**
 * Mount a scripted `ctx.researchReport` engine through the REAL Cordis
 * service mechanism (the optional third-party service boundary under test).
 * @param base - the mounted base.
 * @param assemble - the scripted assemble behavior.
 */
export async function mountEngine(base: BaseHarness, assemble: (request: AssembleReportRequest) => Promise<AssembleReportResult>): Promise<void> {
  class StubEngine extends Service {
    constructor(ctx: Context) {
      super(ctx, 'researchReport')
    }
    assemble(request: AssembleReportRequest): Promise<AssembleReportResult> {
      return assemble(request)
    }
  }
  await base.ctx.plugin(StubEngine)
}

/** A minimal job hooks surface the scripted jobs service hands back. */
export interface StubJobHooks {
  cancel(reason?: string): void
  done: Promise<{ status: string; output?: string }>
}

/** One job the scripted registry started, for assertions. */
export interface StubJobStart {
  kind: string
  label: string
  hooks: StubJobHooks
}

/**
 * Mount a scripted `ctx.jobs` registry through the REAL Cordis service
 * mechanism. `start` invokes the producer's `run()` synchronously (matching the
 * real registry's preflight) and records the started jobs.
 * @param base - the mounted base.
 * @returns the record of started jobs (for awaiting and asserting).
 */
export async function mountJobs(base: BaseHarness): Promise<{ started: StubJobStart[] }> {
  const started: StubJobStart[] = []
  class StubJobs extends Service {
    constructor(ctx: Context) {
      super(ctx, 'jobs')
    }
    start(spec: { kind: string; label: string; owner?: unknown; run(): StubJobHooks }): string {
      const hooks = spec.run()
      started.push({ kind: spec.kind, label: spec.label, hooks })
      return `subagent-${started.length}`
    }
  }
  await base.ctx.plugin(StubJobs)
  return { started }
}

/**
 * Mount a jobs registry whose `start` throws the DSH controller refusal. This
 * models the Web `chat`/`minimal` presets: the host-level registry exists, but
 * no `dsh-tool-jobs` controller serves the agent.
 * @param base - the mounted base.
 * @param reason - the thrown message.
 */
export async function mountFailingJobs(
  base: BaseHarness,
  reason = 'background jobs unavailable: no job controller serves this agent (load @deepseek-ai/dsh-tool-jobs in its composition)',
): Promise<void> {
  class FailingJobs extends Service {
    constructor(ctx: Context) {
      super(ctx, 'jobs')
    }
    start(): string {
      const error = new Error(reason) as Error & { code?: string }
      error.code = 'JOB_CONTROLLER_UNAVAILABLE'
      throw error
    }
  }
  await base.ctx.plugin(FailingJobs)
}

/** A scripted search provider returning fixed sources. */
export function stubSearch(sources: Array<{ url: string; title?: string; snippet?: string; publishedAt?: string }>): WebSearchProvider {
  return {
    id: 'stub-search',
    available: () => true,
    search: () => Promise.resolve({ sources, truncated: false }),
  }
}

/** A scripted fetch provider returning a fixed text body per URL. */
export function stubFetch(bodies: Record<string, string>, failFor?: ReadonlySet<string>): WebFetchProvider {
  return {
    id: 'stub-fetch',
    available: () => true,
    fetch: (request: { url: string }) => {
      if (failFor?.has(request.url) === true) return Promise.reject(new Error('fetch failed by stub'))
      const content = bodies[request.url] ?? `body of ${request.url}`
      return Promise.resolve({ url: request.url, statusCode: 200, body: { kind: 'text' as const, content }, truncated: false })
    },
  }
}
