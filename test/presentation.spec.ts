/**
 * Pure presentation projections persisted on `tool/result.meta`: the Web card
 * reads them and must never need host recomputation.
 * @module dsh-industry-research/test/presentation
 */

import { describe, expect, it } from 'vitest'
import {
  companyPresentationMeta,
  mapPresentationMeta,
  reportPresentationMeta,
  trackPresentationMeta,
} from '../src/presentation.ts'
import type { IndustryMapValue } from '../src/tools/map.ts'
import type { IndustryTrackValue } from '../src/tools/track.ts'
import type { IndustryReportValue } from '../src/tools/report.ts'
import type { CompanyScanValue } from '../src/tools/company.ts'

const map: IndustryMapValue = {
  industry: '示例',
  dir: '/w/industry-research/示例',
  chainPath: '/w/industry-research/示例/chain.json',
  updated: true,
  chain: {
    industry: '示例',
    nodes: [
      { id: 'up', name: '上游', tier: 'upstream', status: 'public', metrics: [] },
      { id: 'down', name: '下游', tier: 'downstream', metrics: [] },
    ],
    edges: [{ from: 'up', to: 'down', note: '供应' }],
  },
  gaps: ['缺口'],
  sources: [],
  seedRefs: [],
  webDigest: null,
  webNote: null,
  bottlenecks: [{ id: 'up', name: '上游', kind: 'hub', inDegree: 2, outDegree: 2 }],
  svgPath: null,
  delta: { newSources: [], removedSources: [], unchangedEvidence: 0 },
}

const track: IndustryTrackValue = {
  industry: '示例',
  path: '/w/industry-research/示例/timeline.jsonl',
  added: [{ date: '2026-08-01', title: '政策', url: 'https://a.test', summary: null, snapshotHash: null, capturedAt: '2026-08-01T00:00:00.000Z', topics: ['t'], sourceRef: 'S1' }],
  duplicates: 0,
  blocked: 0,
  tooOld: 0,
  fetchFailed: [],
  searchTruncated: [],
  total: 1,
  truncated: false,
  corruptSkipped: 0,
  delta: { newSources: [], removedSources: [], unchangedEvidence: 0 },
}

const company: CompanyScanValue = {
  name: '示例公司',
  slug: '示例公司',
  dir: '/w/industry-research/companies/示例公司',
  cardPath: '/w/industry-research/companies/示例公司/card.json',
  cardJsonPath: '/w/industry-research/companies/示例公司/card.json',
  card: {
    name: '示例公司',
    slug: '示例公司',
    asOf: '2026-08-01T00:00:00.000Z',
    sources: [],
    outline: [],
    figureCandidates: [],
    webSources: null,
    gaps: ['风险点待补'],
    disclaimer: '仅供研究，不构成投资建议',
    industries: ['示例'],
    metrics: [{ key: '营收', value: 10, unit: '亿元', asOf: '2026-08-01', source: 'S1' }],
  },
  rejected: [],
}

const report: IndustryReportValue = {
  industry: '示例',
  engine: 'builtin-fallback',
  reportDir: '/w/industry-research/示例/reports/20260801-000000',
  reportPath: '/w/industry-research/示例/reports/20260801-000000/report.md',
  manifestPath: '/w/industry-research/示例/reports/20260801-000000/manifest.json',
  sealHash: null,
  verdicts: null,
  claims: 1,
  evidence: 2,
  gaps: ['缺口'],
  generatedAt: '2026-08-01T00:00:00.000Z',
  machineCheck: [],
  review: { mode: 'skipped', note: 'jobs unavailable' },
  perspectives: { mode: 'skipped', note: 'jobs unavailable' },
}

describe('presentation projections', () => {
  it('map meta is compact, JSON-serializable, and carries the graph + gaps', () => {
    const meta = mapPresentationMeta(map)
    expect(meta.kind).toBe('industry-map')
    expect(meta.nodes).toHaveLength(2)
    expect(meta.edges).toEqual([{ from: 'up', to: 'down', note: '供应' }])
    expect(meta.gaps).toEqual(['缺口'])
    expect(meta.bottlenecks).toEqual([{ id: 'up', name: '上游', kind: 'hub' }])
    expect(JSON.parse(JSON.stringify(meta))).toEqual(meta)
  })

  it('track meta carries bounded entries and counts', () => {
    const meta = trackPresentationMeta(track)
    expect(meta.kind).toBe('industry-track')
    expect(meta.addedCount).toBe(1)
    expect(meta.added[0]?.sourceRef).toBe('S1')
    expect(JSON.parse(JSON.stringify(meta))).toEqual(meta)
  })

  it('projects a background track job without pretending work finished', () => {
    const meta = trackPresentationMeta({
      ...track,
      added: [],
      total: 0,
      background: { jobId: 'job-7', note: '使用 job_output 读取结果' },
    })
    expect(meta.background).toEqual({ jobId: 'job-7', note: '使用 job_output 读取结果' })
    expect(meta.addedCount).toBe(0)
  })

  it('company meta carries metrics, industries, and counts', () => {
    const meta = companyPresentationMeta(company)
    expect(meta.kind).toBe('company-scan')
    if (meta.kind !== 'company-scan') throw new Error('wrong kind')
    expect(meta.metrics).toEqual([{ key: '营收', value: 10, unit: '亿元', asOf: '2026-08-01', source: 'S1' }])
    expect(meta.industries).toEqual(['示例'])
    expect(meta.gapCount).toBe(1)
    expect(JSON.parse(JSON.stringify(meta))).toEqual(meta)
  })

  it('report meta identifies report/manifest files for both paths', () => {
    const meta = reportPresentationMeta(report)
    expect(meta.kind).toBe('industry-report')
    expect(meta.reportFile).toBe(report.reportPath)
    expect(meta.manifestFile).toBe(report.manifestPath)
    const engine = reportPresentationMeta({
      ...report,
      engine: 'research-report',
      reportPath: null,
      manifestPath: null,
      sealHash: 'ab'.repeat(32),
      verdicts: [
        { claimId: 'C1', status: 'verified' },
        { claimId: 'C2', status: 'unverified' },
      ],
    })
    expect(engine.reportFile).toBe(`${report.reportDir}/report.md`)
    expect(engine.verdictCounts).toEqual({ verified: 1, unverified: 1, contradicted: 0 })
    expect(JSON.parse(JSON.stringify(engine))).toEqual(engine)
  })
})
