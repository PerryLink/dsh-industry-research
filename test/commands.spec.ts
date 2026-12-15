/**
 * Optional `/industry-research` command: it registers only where a commands
 * service exists and lists the workspace's artifacts without a model message.
 * @module dsh-industry-research/test/commands
 */

import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { Service } from '@deepseek-ai/cordis'
import type { Context } from '@deepseek-ai/cordis'
import { afterEach, describe, expect, it } from 'vitest'
import { mountBase, mountPlugin, unmountBase, type BaseHarness } from './harness.ts'

const cleanups: Array<() => Promise<void>> = []
afterEach(async () => {
  await Promise.all(cleanups.splice(0).map(cleanup => cleanup()))
})

interface RegisteredCommand {
  name: string
  description: string
  handler: (invocation: { agent: { session: { header: { cwd?: string } } }; rawInput: string }) => Promise<{ kind: string; text?: string }>
}

describe('optional industry-research command', () => {
  it('registers through the command service and summarizes the workspace', async () => {
    const base: BaseHarness = await mountBase('commands-spec')
    const definitions: RegisteredCommand[] = []
    class StubCommands extends Service {
      constructor(ctx: Context) {
        super(ctx, 'commands')
      }
      register(definition: RegisteredCommand): () => void {
        definitions.push(definition)
        return () => {}
      }
    }
    await base.ctx.plugin(StubCommands)
    const fiber = await mountPlugin(base)
    cleanups.push(async () => { await fiber.dispose(); await unmountBase(base) })
    await new Promise(resolve => setTimeout(resolve, 0))
    expect(definitions.map(definition => definition.name)).toContain('industry-research')

    const industryDir = join(base.workspace, 'industry-research', '示例')
    await mkdir(join(industryDir, 'reports', '20260801-000000'), { recursive: true })
    await writeFile(join(industryDir, 'chain.json'), '{}\n', 'utf8')
    await writeFile(join(industryDir, 'timeline.jsonl'), '', 'utf8')
    await writeFile(join(industryDir, 'research-state.json'), JSON.stringify({ gaps: ['a', 'b'] }), 'utf8')

    const result = await definitions.find(definition => definition.name === 'industry-research')!.handler({
      agent: { session: { header: { cwd: base.workspace } } },
      rawInput: '',
    })
    expect(result.kind).toBe('success')
    expect(result.text).toContain('示例: chain=yes timeline=yes reports=1 gaps=2')
  })
})
