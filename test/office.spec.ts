/**
 * Optional Office bridge: Word/Excel conversion through a stub officeKit
 * service, and a loud gap when the service is absent.
 * @module dsh-industry-research/test/office
 */

import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { Service } from '@deepseek-ai/cordis'
import { afterEach, describe, expect, it } from 'vitest'
import { callTool, mountBase, mountPlugin, unmountBase, type BaseHarness } from './harness.ts'
import type { CompanyScanValue } from '../src/tools/company.ts'
import type { Context } from '@deepseek-ai/cordis'

const cleanups: Array<() => Promise<void>> = []
afterEach(async () => {
  await Promise.all(cleanups.splice(0).map(cleanup => cleanup()))
})

async function setup(): Promise<BaseHarness> {
  const base = await mountBase(`office-${cleanups.length}`)
  const fiber = await mountPlugin(base)
  cleanups.push(async () => { await fiber.dispose(); await unmountBase(base) })
  return base
}

/** Mount a fake officeKit that writes a fixed converted text file. */
async function mountOfficeKit(base: BaseHarness, output: string): Promise<void> {
  const outDir = join(base.workspace, 'office-out')
  await mkdir(outDir, { recursive: true })
  const outPath = join(outDir, 'converted.txt')
  await writeFile(outPath, output, 'utf8')
  class StubOfficeKit extends Service {
    constructor(ctx: Context) {
      super(ctx, 'officeKit')
    }
    async convertTo(): Promise<{ path: string; bytes: number }> {
      return { path: outPath, bytes: Buffer.byteLength(output, 'utf8') }
    }
  }
  await base.ctx.plugin(StubOfficeKit)
}

describe('optional Office input', () => {
  it('converts a Word file and records the original path as provenance', async () => {
    const base = await setup()
    await mkdir(join(base.workspace, 'docs'), { recursive: true })
    await writeFile(join(base.workspace, 'docs', 'report.docx'), 'fake docx bytes', 'utf8')
    await mountOfficeKit(base, '# 年报\n2025 年营业收入 120.50 亿元\n')
    const result = await callTool(base, 'company_scan', { name: '样例酒业', dataFiles: ['docs/report.docx'], web: false })
    expect(result.isError).toBe(false)
    const value = result.value as unknown as CompanyScanValue
    expect(value.card.sources).toHaveLength(1)
    const source = value.card.sources[0]!
    expect(dirname(source.path)).toBe(join(base.workspace, 'industry-research', 'converted'))
    expect(source.path.endsWith('.txt')).toBe(true)
    expect(source.derivedFrom).toBe(join(base.workspace, 'docs', 'report.docx'))
    expect(source.conversion).toBe('docx->txt')
    expect(source.lines).toBeGreaterThan(0)
    expect(value.card.figureCandidates.some(figure => figure.text.includes('120.50'))).toBe(true)
  })

  it('rejects an Office file with an actionable reason when officeKit is absent', async () => {
    const base = await setup()
    await mkdir(join(base.workspace, 'docs'), { recursive: true })
    await writeFile(join(base.workspace, 'docs', 'report.docx'), 'fake', 'utf8')
    const result = await callTool(base, 'company_scan', { name: '样例酒业', dataFiles: ['docs/report.docx'], web: false })
    expect(result.isError).toBe(false)
    const value = result.value as unknown as CompanyScanValue
    expect(value.card.sources).toHaveLength(0)
    expect(value.rejected[0]?.reason).toContain('ctx.officeKit')
  })
})
