/**
 * Path safety: segment validation (traversal, separators, control characters,
 * Windows device names), workspace containment, and root resolution.
 * @module dsh-industry-research/test/paths.spec
 */

import { describe, expect, it } from 'vitest'
import { mkdtempSync, mkdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { resolve } from 'node:path'
import { resolveContained, resolveIndustryRoot, resolveWorkspaceFile, safeSegment } from '../src/paths.ts'

describe('safeSegment', () => {
  it('accepts CJK and ordinary names', () => {
    expect(safeSegment('industry', '白酒')).toBe('白酒')
    expect(safeSegment('industry', ' 半导体设备-2 ')).toBe('半导体设备-2')
  })

  it('rejects separators, traversal, control characters, and device names', () => {
    expect(() => safeSegment('industry', 'a/b')).toThrow(/single path segment/u)
    expect(() => safeSegment('industry', '..')).toThrow(/traversal/u)
    expect(() => safeSegment('industry', 'a..b')).toThrow(/traversal/u)
    expect(() => safeSegment('industry', 'a\u0001b')).toThrow(/control/u)
    expect(() => safeSegment('industry', 'CON')).toThrow(/device name/u)
    expect(() => safeSegment('industry', '')).toThrow(/non-empty/u)
    expect(() => safeSegment('industry', '.hidden')).toThrow(/start with/u)
  })
})

describe('resolveWorkspaceFile', () => {
  it('resolves relative paths inside the workspace and rejects escapes', () => {
    const cwd = resolve('/tmp/ir-workspace')
    expect(resolveWorkspaceFile(cwd, 'notes/a.md')).toBe(resolve(cwd, 'notes/a.md'))
    expect(() => resolveWorkspaceFile(cwd, '../outside.md')).toThrow(/escapes/u)
    expect(() => resolveWorkspaceFile(cwd, resolve('/tmp/elsewhere/x.md'))).toThrow(/escapes/u)
    expect(resolveWorkspaceFile(cwd, resolve(cwd, 'inner.md'))).toBe(resolve(cwd, 'inner.md'))
  })

  it('rejects a symlink whose real path escapes the workspace', (ctx) => {
    const base = mkdtempSync(resolve(tmpdir(), 'ir-path-guard-'))
    try {
      const workspace = resolve(base, 'workspace')
      mkdirSync(workspace)
      const outside = resolve(base, 'outside.md')
      writeFileSync(outside, 'outside')
      try {
        symlinkSync(outside, resolve(workspace, 'linked.md'))
      } catch (error) {
        const code = (error as NodeJS.ErrnoException).code
        if (code === 'EPERM' || code === 'EACCES' || code === 'ENOSYS') {
          ctx.skip('symlink creation is not permitted on this platform')
          return
        }
        throw error
      }
      expect(() => resolveWorkspaceFile(workspace, 'linked.md')).toThrow(/symlink/u)
    } finally {
      rmSync(base, { recursive: true, force: true })
    }
  })
})

describe('resolveIndustryRoot + resolveContained', () => {
  it('resolves relative roots against the cwd and keeps segments contained', () => {
    const cwd = resolve('/tmp/ir-workspace')
    const root = resolveIndustryRoot(cwd, 'industry-research')
    expect(root).toBe(resolve(cwd, 'industry-research'))
    expect(resolveContained(root, '白酒')).toBe(resolve(root, '白酒'))
    const absolute = resolveIndustryRoot(cwd, resolve('/tmp/ir-absolute'))
    expect(absolute).toBe(resolve('/tmp/ir-absolute'))
  })
})
