/**
 * The shipped opt-in research preset is a complete, scoped child list: it
 * disables the host-level row, declares the preset, and mounts the pack.
 * @module dsh-industry-research/test/preset
 */

import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const preset = readFileSync(join(root, 'presets', 'industry-research.patch.yml'), 'utf8')

describe('opt-in research preset', () => {
  it('disables the host row and mounts the pack inside its own preset', () => {
    expect(preset).toContain('- id: perrylink-industry-research\n  disabled: true')
    expect(preset).toContain('- id: preset-industry-research')
    expect(preset).toContain('id: industry-research')
    expect(preset).toContain("name: '@deepseek-ai/dsh-agent-preset'")
    expect(preset).toContain('- id: industry-research-pack\n            name: dsh-industry-research')
  })

  it('carries the standard agent tool set so research sessions are not empty', () => {
    for (const name of ['@deepseek-ai/dsh-progress-updates', '@deepseek-ai/dsh-tool-web', '@deepseek-ai/dsh-tool-fs', '@deepseek-ai/dsh-tool-skill', '@deepseek-ai/dsh-tool-jobs', '@deepseek-ai/dsh-tool-document']) {
      expect(preset).toContain(name)
    }
    expect(preset).toContain('research only, not investment advice')
  })
})
