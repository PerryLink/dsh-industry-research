// scripts/loader-runner.mjs — real Loader composition runner. An independent
// process boots a real Context, mounts the vendored Loader with the Include
// builtin, reads the given cordis.yml (service rows + the plugin row +
// config), then asserts the plugin's contributions through the authoritative
// registries and executes real behaviors: one industry_map write against a
// temp workspace and one industry_track loud failure without ctx.web.
//
// Usage: node scripts/loader-runner.mjs <cordis.yml>
// Exit 0 prints DSH_LOADER_RESULT <json>; any assertion or load failure exits
// non-zero with the reason on stderr (used by the invalid-config and
// default-export regression cases). A row whose `apply` threw is re-checked
// through `rethrowFirstFailedRow()`, because `loader.await()` no longer rejects
// on it (see that helper).

import { Context } from '@deepseek-ai/cordis'
import Include from '@deepseek-ai/cordis-plugin-include'
import Loader from '@deepseek-ai/cordis-plugin-loader'
import { buildSessionHeader, checkSessionLog, SessionId } from '@deepseek-ai/dsh-session'
import { ArraySessionData } from '@deepseek-ai/dsh-session-data'
import { createRequire } from 'node:module'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

// Dual-ruler call-id: host master renamed the dsh-llm `CallId` brand to
// `ToolCallId` (0.1.2-alpha.2), while the 0.1.1-rc.2 line still exports
// `CallId`. The brand is opaque at runtime, so a local identity keeps this
// plain-Node runner green on both published lines without naming either
// export (the typed test harness mirrors this via ToolExecution['callId']).
const CallId = id => id

const configArgument = process.argv[2]
if (configArgument === undefined) {
  console.error('usage: loader-runner.mjs <cordis.yml>')
  process.exit(2)
}

const configPath = resolve(configArgument)
// Resolve bare package rows from this repository's dependency tree so the
// composition works with config files written anywhere (e.g. a temp dir).
const configRequire = createRequire(resolve(import.meta.dirname, '../package.json'))

/**
 * Create a store-owned session from array-backed data, preserving the removed
 * synchronous store-create contract (synchronous return,
 * `session/created` announced). The effect releases the store entry and the
 * data on unload.
 * @param {import('@deepseek-ai/cordis').Context} ctx - context owning the store.
 * @param {import('@deepseek-ai/dsh-session').SessionId} id - explicit session id.
 * @param {import('@deepseek-ai/dsh-session').SessionHeaderMeta} [meta] - header fields.
 */
function createSession(ctx, id, meta) {
  const header = buildSessionHeader(id, meta)
  // 0.3.0: array data binds the mounted `sessionData` service.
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
  }, 'loader-runner: createSession')
  return session
}

const workspace = mkdtempSync(join(tmpdir(), 'dsh-industry-research-loader-'))
const ctx = new Context()
try {
  ctx.baseUrl = `${pathToFileURL(dirname(configPath)).href}/`
  await ctx.plugin(Loader)
  ctx.loader.internal = /** @type {any} */ ({
    version: 'v2',
    async import(specifier) {
      if (specifier.startsWith('file:')) return import(specifier)
      if (specifier.startsWith('node:')) return import(specifier)
      const absolute = /^([a-zA-Z]:)?[\\/]/u.test(specifier)
      return import(pathToFileURL(absolute ? specifier : configRequire.resolve(specifier)).href)
    },
  })
  ctx.loader.builtins.include = Include
  await ctx.loader.create({
    name: 'cordis:include',
    config: { path: pathToFileURL(configPath).href },
  })
  await ctx.loader.await()
  // cordis 4.1.0 settles a failed row on its fiber instead of rejecting await().
  for (const entry of ctx.loader.entries()) await entry.fiber
  await rethrowFirstFailedRow()

  // Authoritative registries carry the plugin's contributions.
  const names = ctx.tools.getAll().map(tool => tool.name)
  for (const tool of ['industry_map', 'industry_track', 'company_scan', 'industry_report']) {
    if (!names.includes(tool)) {
      throw new Error(`Loader composition: ${tool} tool is missing from the tools registry`)
    }
  }
  const skills = await ctx.skills.list()
  const skillNames = skills.map(skill => skill.name)
  for (const skill of ['industry-research-method', 'company-research-method']) {
    if (!skillNames.includes(skill)) {
      throw new Error(`Loader composition: ${skill} skill is missing from the skills registry`)
    }
  }

  const session = createSession(ctx, SessionId('dsh-industry-research-loader-runner'), { cwd: workspace })
  const agent = /** @type {any} */ ({
    id: session.id,
    options: { provider: 'deepseek', model: 'demo-model' },
    session,
    inbox: {},
    status: 'idle',
    ctx,
    cancel: () => undefined,
    whenIdle: async () => undefined,
    runMaintenance: async (task) => task(new AbortController().signal),
    send: () => undefined,
    followup: () => undefined,
    steer: () => undefined,
    inject: () => undefined,
  })

  // Real behavior 1: industry_map writes a validated chain into the workspace.
  const mapBatch = await ctx.tools.execute({
    calls: [{ type: 'tool-call', id: CallId('call-map'), name: 'industry_map', arguments: JSON.stringify({
      industry: 'demo',
      chain: {
        industry: 'demo',
        nodes: [
          { id: 'up', name: '上游', tier: 'upstream', metrics: [] },
          { id: 'down', name: '下游', tier: 'downstream', metrics: [{ key: '缺口项' }] },
        ],
        edges: [{ from: 'up', to: 'down' }],
      },
    }) }],
    agent,
    signal: new AbortController().signal,
  })
  const mapped = mapBatch.results[0]?.result
  if (mapped === undefined) throw new Error('industry_map settled no result')
  if (mapped.isError) throw new Error(`industry_map failed: ${mapped.error?.message ?? 'unknown'}`)
  const mapValue = /** @type {any} */ (mapped.value)
  if (mapValue?.updated !== true || !Array.isArray(mapValue?.gaps)) {
    throw new Error(`industry_map returned an unexpected value: ${JSON.stringify(mapValue)}`)
  }

  // Real behavior 2: industry_track without ctx.web fails loud with guidance.
  const trackBatch = await ctx.tools.execute({
    calls: [{ type: 'tool-call', id: CallId('call-track'), name: 'industry_track', arguments: JSON.stringify({ industry: 'demo' }) }],
    agent,
    signal: new AbortController().signal,
  })
  const tracked = trackBatch.results[0]?.result
  if (tracked === undefined) throw new Error('industry_track settled no result')
  if (!tracked.isError || !String(tracked.error?.message ?? '').includes('ctx.web')) {
    throw new Error(`industry_track without ctx.web must fail loud naming ctx.web, got: ${JSON.stringify(tracked.error)}`)
  }

  const summary = {
    tools: names,
    skills: skillNames,
    mapGaps: mapValue.gaps.length,
  }
  process.stdout.write(`DSH_LOADER_RESULT ${JSON.stringify(summary)}\n`)
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error))
  process.exit(1)
} finally {
  await ctx.fiber.dispose()
  // Only the runner-owned mkdtemp prefix is ever removed here.
  if (workspace.startsWith(join(tmpdir(), 'dsh-industry-research-loader-'))) {
    rmSync(workspace, { recursive: true, force: true })
  }
}

/**
 * Re-throw the first FAILED loader row's own reason.
 *
 * `cordis-plugin-loader` 1.0.6 dropped the failure surface `await()` had in
 * 1.0.4: the old body collected `entry._await()` outcomes and threw the single
 * failure (or an AggregateError), while 1.0.6's body only loops over
 * `entry._initTask || entry.fiber?.inertia` and returns as soon as no task is
 * pending. `Entry._reload()` resolves `fiber.inertia` in the same turn it
 * swallows the throw into `fiber._error`, so by the time `loader.await()`
 * returns, a row whose `apply` threw (invalid config, missing inject) has
 * already lost both its `_initTask` and its `inertia` — the await cannot see
 * it and resolves cleanly. The negative regressions below would then fail on
 * the downstream symptom ("tool is missing from the tools registry") instead
 * of the real cause, which is a silently weaker test.
 *
 * `Fiber.await()` still rethrows that stored error, and a row keeps its fiber
 * for the life of the entry, so walking the tree restores the reason without
 * depending on the resurrected 1.0.4 API. Calling it on a healthy row is a
 * no-op, which keeps this runner correct on both loader lines.
 *
 * `DSH_LOADER_RUNNER_NO_RETHROW=1` disables the walk for re-measurement only.
 */
async function rethrowFirstFailedRow() {
  if (process.env.DSH_LOADER_RUNNER_NO_RETHROW === '1') return
  const failures = []
  for (const entry of ctx.loader.entries()) {
    const fiber = entry.fiber
    // FiberState.FAILED === 3 (const enum, erased at runtime): the row did not
    // activate, so it contributed no tools. Re-awaiting it surfaces why.
    if (!fiber || fiber.state !== 3) continue
    try {
      await fiber.await()
    } catch (error) {
      failures.push(error)
    }
  }
  if (failures.length === 1) throw failures[0]
  if (failures.length > 1) throw new AggregateError(failures, 'loader rows failed')
}
