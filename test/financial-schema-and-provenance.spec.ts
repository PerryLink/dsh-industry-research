/**
 * Financial schema completeness (`basis`, `accountingStandard`, `restated`),
 * immutable `originUnverified` propagation, and `[需OCR/人工核查]` PDF segment
 * auditing tests.
 * @module dsh-industry-research/test/financial-schema-and-provenance.spec
 */

import { describe, expect, it } from 'vitest'
import {
  markUnparseablePdfSegments,
  propagateOriginUnverified,
  UNPARSEABLE_PDF_MARKER,
  type CompanyValuePoint,
} from '../src/index.ts'

describe('financial schema and immutable originUnverified propagation', () => {
  it('supports basis, accountingStandard, restated, and originUnverified on CompanyValuePoint', () => {
    const metric: CompanyValuePoint = {
      key: '营业收入',
      value: 1505.6,
      unit: '亿元',
      asOf: '2025-12-31',
      source: 'S1',
      basis: 'cas',
      accountingStandard: 'CAS',
      restated: false,
      originUnverified: false,
    }
    expect(metric.basis).toBe('cas')
    expect(metric.accountingStandard).toBe('CAS')
    expect(metric.restated).toBe(false)
  })

  it('immutably propagates originUnverified=true from any upstream parent', () => {
    const derived = propagateOriginUnverified(
      [{ originUnverified: false }, { originUnverified: true }],
      { key: '毛利率', value: 52.3, originUnverified: false },
    )
    expect(derived.originUnverified).toBe(true)

    const clean = propagateOriginUnverified(
      [{ originUnverified: false }, {}],
      { key: '毛利率', value: 52.3 },
    )
    expect(clean.originUnverified).toBeUndefined()
  })

  it('marks empty or garbled PDF pages with [需OCR/人工核查] and sets originUnverified', () => {
    const audit = markUnparseablePdfSegments([
      '2025年度报告 营业收入 1505.6亿元',
      '   ',
      '\uFFFD\uFFFD\uFFFD\uFFFD\uFFFDabc',
    ])
    expect(audit.unparseableCount).toBe(2)
    expect(audit.originUnverified).toBe(true)
    expect(audit.text).toContain(UNPARSEABLE_PDF_MARKER)

    const cleanAudit = markUnparseablePdfSegments(['Page 1 clean text', 'Page 2 clean text'])
    expect(cleanAudit.unparseableCount).toBe(0)
    expect(cleanAudit.originUnverified).toBe(false)
  })
})
