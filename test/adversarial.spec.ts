/**
 * The deterministic red-team adversarial check: it flags dead evidence links,
 * unsourced/undated chain metrics, statuses without dates, and card metrics
 * missing source/asOf, and reports clean when none of those hold.
 * @module dsh-industry-research/test/adversarial.spec
 */

import { describe, expect, it } from 'vitest'
import { adversarialCheck } from '../src/adversarial.ts'
import type { LoadedArtifacts, ReportDraft } from '../src/report.ts'
import type { SourceEntry } from '../src/sources.ts'

const evidenceIds = new Set(['E-chain', 'E-company-a'])
const sha256 = 'ab'.repeat(32)

/** One registered source entry for the fixtures. */
function source(ref: string, kind: SourceEntry['kind'] = 'workspace-file', contentKind?: SourceEntry['contentKind']): SourceEntry {
  return { ref, origin: `/workspace/${ref}.md`, sha256, capturedAt: '2026-08-19T00:00:00.000Z', kind, ...(contentKind === undefined ? {} : { contentKind }) }
}

function draft(claims: ReportDraft['claims'] = []): ReportDraft {
  return { title: 't', sections: [{ heading: 'h', paragraphs: [{ text: 'x' }] }], claims }
}

describe('adversarialCheck', () => {
  it('is clean for a fully sourced report', () => {
    const artifacts: LoadedArtifacts = {
      cards: [],
      sources: [source('S1')],
      gaps: [],
      chain: {
        path: '/c',
        content: '',
        map: { industry: 'x', nodes: [{ id: 'a', name: 'A', tier: 'upstream', metrics: [{ key: '价格', value: 10, asOf: '2026-08-01', sourceRef: 'S1' }] }], edges: [] },
      },
    }
    expect(adversarialCheck(draft(), artifacts, evidenceIds)).toEqual([])
  })

  it('flags dead evidence links and undated/unsourced assertions', () => {
    const artifacts: LoadedArtifacts = {
      sources: [source('S1')],
      cards: [
        { path: '/card', content: '', card: { name: 'A', slug: 'a', asOf: '2026-08-19T00:00:00.000Z', sources: [], outline: [], figureCandidates: [], webSources: null, gaps: [], disclaimer: 'x', status: 'public', metrics: [{ key: '股价', value: 1, asOf: '', source: 'S1' }] } },
      ],
      gaps: [],
      chain: {
        path: '/c',
        content: '',
        map: {
          industry: 'x',
          nodes: [{ id: 'a', name: 'A', tier: 'upstream', status: 'public', metrics: [{ key: '价格', value: 10, sourceRef: 'S1' }, { key: '坏值', value: 20 }] }],
          edges: [],
        },
      },
    }
    const findings = adversarialCheck(draft([{ id: 'C1', text: 'x', evidenceIds: ['E-ghost'] }]), artifacts, evidenceIds)
    expect(findings.some(finding => finding.includes('dead evidence link'))).toBe(true)
    expect(findings.some(finding => finding.includes('without a statusAsOf'))).toBe(true)
    expect(findings.some(finding => finding.includes('without an asOf'))).toBe(true)
    expect(findings.some(finding => finding.includes('without a sourceRef'))).toBe(true)
  })

  it('flags an unregistered sourceRef and a model-note backing a value', () => {
    const chain = (sourceRef: string): LoadedArtifacts => ({
      cards: [],
      gaps: [],
      sources: [source('S2')],
      chain: {
        path: '/c',
        content: '',
        map: { industry: 'x', nodes: [{ id: 'a', name: 'A', tier: 'upstream', metrics: [{ key: '价格', value: 10, asOf: '2026-08-01', sourceRef }] }], edges: [] },
      },
    })
    const unregistered = adversarialCheck(draft(), chain('S99'), evidenceIds)
    expect(unregistered.some(finding => finding.includes('S99') && finding.includes('not registered'))).toBe(true)

    const modelNote: LoadedArtifacts = {
      cards: [],
      gaps: [],
      sources: [source('S1', 'model-note')],
      chain: {
        path: '/c',
        content: '',
        map: { industry: 'x', nodes: [{ id: 'a', name: 'A', tier: 'upstream', metrics: [{ key: '价格', value: 10, asOf: '2026-08-01', sourceRef: 'S1' }] }], edges: [] },
      },
    }
    const modelFindings = adversarialCheck(draft(), modelNote, evidenceIds)
    expect(modelFindings.some(finding => finding.includes('model-note') && finding.includes('cannot back a numeric value'))).toBe(true)
  })

  it('annotates a snippet-backed value without rejecting it', () => {
    const artifacts: LoadedArtifacts = {
      cards: [],
      gaps: [],
      sources: [source('S1', 'search-snippet', 'snippet')],
      chain: {
        path: '/c',
        content: '',
        map: { industry: 'x', nodes: [{ id: 'a', name: 'A', tier: 'upstream', metrics: [{ key: '价格', value: 10, asOf: '2026-08-01', sourceRef: 'S1' }] }], edges: [] },
      },
    }
    const findings = adversarialCheck(draft(), artifacts, evidenceIds)
    expect(findings).toHaveLength(1)
    expect(findings[0]).toContain('search snippet')
    expect(findings[0]).toContain('contentKind=snippet')
  })
})
