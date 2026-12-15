/**
 * Optional human-facing `/industry-research` command. It is mounted through
 * `ctx.inject(['commands'], ...)`, so a profile without the command service
 * is unaffected, and it runs host-side against the workspace without creating
 * a model message.
 * @module dsh-industry-research/commands
 */

import type { Context } from '@deepseek-ai/cordis'
import type { ResolvedConfig } from './config.ts'
import { listIndustries } from './industries.ts'

interface CommandInvocationLike {
  agent: { session: { header: { cwd?: string } } }
  rawInput: string
}

interface CommandsLike {
  register(definition: {
    name: string
    description: string
    handler: (invocation: CommandInvocationLike) => Promise<{ kind: 'success'; text: string } | { kind: 'error'; text: string }>
  }): () => void
}

function isCommandsLike(value: unknown): value is CommandsLike {
  if (typeof value !== 'object' || value === null) return false
  return typeof (value as { register?: unknown }).register === 'function'
}

/**
 * Register the optional command on a context that already provides `commands`.
 * @param ctx - the command-service context.
 * @param config - resolved plugin config.
 */
export function registerResearchCommand(ctx: Context, config: ResolvedConfig): void {
  const commands = ctx.get('commands')
  if (!isCommandsLike(commands)) return
  ctx.effect(() => commands.register({
    name: 'industry-research',
    description: 'List industry-research artifacts and gaps for this workspace',
    async handler(invocation: CommandInvocationLike) {
      const cwd = invocation.agent.session.header.cwd
      if (cwd === undefined || cwd.trim().length === 0) return { kind: 'error', text: 'session workspace is unset' }
      const filter = invocation.rawInput.trim()
      const industries = await listIndustries(config, cwd, filter)
      if (industries.length === 0) {
        return { kind: 'success', text: filter.length === 0 ? 'No industry directories found.' : `No industry matches ${JSON.stringify(filter)}.` }
      }
      const lines = industries.map(industry => `${industry.name}: chain=${industry.hasChain ? 'yes' : 'no'} timeline=${industry.hasTimeline ? 'yes' : 'no'} reports=${industry.reports} gaps=${industry.gaps}`)
      return { kind: 'success', text: lines.join('\n') }
    },
  }), 'industry-research: command')
}
