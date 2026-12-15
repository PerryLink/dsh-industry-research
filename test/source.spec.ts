/**
 * `industry_source`: explicit URL/file provenance registration.
 * @module dsh-industry-research/test/source
 */

import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { afterEach, describe, expect, it } from 'vitest'
import { callTool, mountBase, mountPlugin, mountWeb, stubFetch, unmountBase, type BaseHarness } from './harness.ts'
import type { IndustrySourceValue } from '../src/tools/source.ts'

const cleanups: Array<() => Promise<void>> = []
afterEach(async () => {
  await Promise.all(cleanups.splice(0).map(cleanup => cleanup()))
})

async function setup(config: Record<string, unknown> = {}, fetchProvider?: Parameters<typeof mountWeb>[2]): Promise<BaseHarness> {
  const base = await mountBase(`source-${cleanups.length}`)
  const fiber = await mountPlugin(base, config)
  cleanups.push(async () => { await fiber.dispose(); await unmountBase(base) })
  if (fetchProvider !== undefined) await mountWeb(base, undefined, fetchProvider)
  return base
}

describe('industry_source', () => {
  it('fetches and stores a URL as a fetched-page source with a snapshot and version ledger', async () => {
    const base = await setup({}, stubFetch({ 'https://a.test/report': '<h1>研报</h1>' }))
    const result = await callTool(base, 'industry_source', { industry: '示例', url: 'https://a.test/report', title: '示例研报' })
    expect(result.isError).toBe(false)
    const value = result.value as unknown as IndustrySourceValue
    expect(value.sourceRef).toBe('S1')
    expect(value.kind).toBe('fetched-page')
    expect(value.title).toBe('示例研报')
    expect(value.contentPath).toMatch(/^snapshots\/[0-9a-f]{64}\.txt$/u)
    const industryDir = join(base.workspace, 'industry-research', '示例')
    expect(await readFile(join(industryDir, value.contentPath!), 'utf8')).toBe('<h1>研报</h1>')
    const sources = JSON.parse(await readFile(join(industryDir, 'sources.json'), 'utf8')) as { items: Array<{ ref: string; kind: string; contentPath?: string }> }
    expect(sources.items[0]).toMatchObject({ ref: 'S1', kind: 'fetched-page', contentPath: value.contentPath })
    const versions = await readFile(join(base.workspace, 'industry-research', 'versions.jsonl'), 'utf8')
    expect(versions).toContain('sources.json')
    expect(versions).toContain(value.contentPath!)
  })

  it('registers a workspace file without a network request', async () => {
    const base = await setup()
    await mkdir(join(base.workspace, 'docs'), { recursive: true })
    await writeFile(join(base.workspace, 'docs', 'notes.md'), '营业收入 120 亿元\n', 'utf8')
    const result = await callTool(base, 'industry_source', { industry: '示例', file: 'docs/notes.md' })
    expect(result.isError).toBe(false)
    const value = result.value as unknown as IndustrySourceValue
    expect(value.kind).toBe('workspace-file')
    expect(value.origin).toBe(join(base.workspace, 'docs', 'notes.md'))
    expect(value.contentPath).toBeNull()
    expect(value.sha256).toMatch(/^[0-9a-f]{64}$/u)
    expect(value.title).toBe('notes.md')
  })

  it('requires exactly one of url or file', async () => {
    const base = await setup({}, stubFetch({}))
    const neither = await callTool(base, 'industry_source', { industry: '示例' })
    expect(neither.isError).toBe(true)
    expect(neither.error?.message).toContain('exactly one')
    const both = await callTool(base, 'industry_source', { industry: '示例', url: 'https://a.test/x', file: 'x.md' })
    expect(both.isError).toBe(true)
  })

  it('keeps only the hash and explains an over-limit snapshot', async () => {
    const base = await setup({ track: { maxSnapshotBytes: 4 } }, stubFetch({ 'https://a.test/big': '0123456789' }))
    const result = await callTool(base, 'industry_source', { industry: '示例', url: 'https://a.test/big' })
    expect(result.isError).toBe(false)
    const value = result.value as unknown as IndustrySourceValue
    expect(value.contentPath).toBeNull()
    expect(value.note).toContain('maxSnapshotBytes')
    expect(value.sha256).toMatch(/^[0-9a-f]{64}$/u)
  })

  it('rejects a URL in offline mode but still accepts a file', async () => {
    const base = await setup({ offline: true })
    const url = await callTool(base, 'industry_source', { industry: '示例', url: 'https://a.test/x' })
    expect(url.isError).toBe(true)
    expect(url.error?.message).toContain('offline')
    await writeFile(join(base.workspace, 'a.txt'), 'ok', 'utf8')
    const file = await callTool(base, 'industry_source', { industry: '示例', file: 'a.txt' })
    expect(file.isError).toBe(false)
  })
})
