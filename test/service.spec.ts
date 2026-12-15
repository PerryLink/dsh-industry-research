/**
 * `ctx.industryResearch`: the optional programmatic read-only surface.
 * @module dsh-industry-research/test/service
 */

import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { afterEach, describe, expect, it } from 'vitest'
import { mountBase, mountPlugin, unmountBase, type BaseHarness } from './harness.ts'
import type { IndustryResearchService } from '../src/service.ts'

const cleanups: Array<() => Promise<void>> = []
afterEach(async () => {
  await Promise.all(cleanups.splice(0).map(cleanup => cleanup()))
})

describe('industryResearch service', () => {
  it('lists verified industry artifacts and exposes the same loader as the report tool', async () => {
    const base: BaseHarness = await mountBase('service-spec')
    const fiber = await mountPlugin(base)
    cleanups.push(async () => { await fiber.dispose(); await unmountBase(base) })
    await new Promise(resolve => setTimeout(resolve, 0))
    const service = base.ctx.get('industryResearch') as IndustryResearchService | undefined
    expect(service).toBeDefined()
    const industryDir = join(base.workspace, 'industry-research', '示例')
    await mkdir(industryDir, { recursive: true })
    await writeFile(join(industryDir, 'chain.json'), JSON.stringify({ industry: '示例', nodes: [], edges: [] }), 'utf8')
    await writeFile(join(industryDir, 'research-state.json'), JSON.stringify({ gaps: ['g1'] }), 'utf8')
    const summaries = await service!.listIndustries(base.workspace)
    expect(summaries).toEqual([{ name: '示例', hasChain: true, hasTimeline: false, reports: 0, gaps: 1 }])
    const artifacts = await service!.readArtifacts(base.workspace, '示例')
    expect(artifacts.chain?.map.industry).toBe('示例')
  })
})
