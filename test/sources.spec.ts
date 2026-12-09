/**
 * The source registry and citation resolver: typed registration, stable refs
 * with snippet→page upgrade, malformed-registry rejection, and the citation
 * rules (registered ref/origin, legacy entry, model note, snippet note).
 * @module dsh-industry-research/test/sources.spec
 */

import { mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { loadSources, registerSource } from '../src/sources.ts'
import type { SourceRegistry } from '../src/sources.ts'
import { citationLabel, resolveCitation } from '../src/provenance.ts'

const STAMP = '2026-08-24T00:00:00.000Z'
const HASH = 'ab'.repeat(32)

/** One registry fixture. */
function emptyRegistry(): SourceRegistry {
  return { next: 1, items: [] }
}

describe('source registry', () => {
  it('registers typed sources and upgrades a snippet to a fetched page without a new ref', () => {
    const registry = emptyRegistry()
    const ref = registerSource(registry, 'https://a.test/chain', 'title\nsnippet', STAMP, 'title', { kind: 'search-snippet', contentKind: 'snippet' })
    expect(ref).toBe('S1')
    expect(registry.items[0]).toMatchObject({ ref: 'S1', kind: 'search-snippet', contentKind: 'snippet' })

    const again = registerSource(registry, 'https://a.test/chain', 'full page body', STAMP, 'title', { kind: 'fetched-page' })
    expect(again).toBe('S1')
    expect(registry.items).toHaveLength(1)
    expect(registry.items[0]?.kind).toBe('fetched-page')
    expect(registry.items[0]?.contentKind).toBeUndefined()
  })

  it('rejects a malformed kind or an inconsistent snippet marker on load', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'dsh-ir-sources-'))
    const path = join(dir, 'sources.json')
    const write = async (item: Record<string, unknown>): Promise<void> => {
      await writeFile(path, `${JSON.stringify({ next: 2, items: [{ ref: 'S1', origin: 'https://a.test/x', sha256: HASH, capturedAt: STAMP, ...item }] })}\n`, 'utf8')
    }
    try {
      await write({ kind: 'mystery' })
      await expect(loadSources(path)).rejects.toThrow(/unknown kind/u)
      await write({ kind: 'search-snippet' })
      await expect(loadSources(path)).rejects.toThrow(/contentKind "snippet"/u)
      await write({ kind: 'workspace-file', contentKind: 'snippet' })
      await expect(loadSources(path)).rejects.toThrow(/kind "workspace-file"/u)
    } finally {
      await rm(dir, { recursive: true, force: true })
    }
  })
})

describe('resolveCitation', () => {
  it('resolves a ref and a registered origin', () => {
    const registry = emptyRegistry()
    registerSource(registry, 'https://a.test/chain', 'body', STAMP, 'title', { kind: 'workspace-file' })
    expect(resolveCitation(registry.items, 'S1', 'metric').problem).toBeUndefined()
    expect(resolveCitation(registry.items, 'https://a.test/chain', 'metric').entry?.ref).toBe('S1')
  })

  it('rejects an unregistered ref, a legacy untagged entry, and a model note', () => {
    const sources = [
      { ref: 'S1', origin: '/w/legacy.md', sha256: HASH, capturedAt: STAMP },
      { ref: 'S2', origin: '/w/seed.md', sha256: HASH, capturedAt: STAMP, kind: 'model-note' as const },
    ]
    expect(resolveCitation(sources, 'S99', 'metric').problem).toContain('not registered')
    expect(resolveCitation(sources, 'S1', 'metric').problem).toContain('legacy source')
    expect(resolveCitation(sources, 'S2', 'metric').problem).toContain('cannot back a numeric value')
  })

  it('annotates a snippet without rejecting it', () => {
    const sources = [{ ref: 'S1', origin: 'https://a.test/chain', sha256: HASH, capturedAt: STAMP, kind: 'search-snippet' as const, contentKind: 'snippet' as const }]
    const citation = resolveCitation(sources, 'S1', 'metric')
    expect(citation.problem).toBeUndefined()
    expect(citation.note).toContain('contentKind=snippet')
    expect(citationLabel(citation.entry, 'S1')).toContain('页面未抓取')
  })
})
