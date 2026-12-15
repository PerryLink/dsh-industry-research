/**
 * Read-only industry roster for the optional command and service. It reports
 * artifact presence and declared gaps without loading attestations.
 * @module dsh-industry-research/industries
 */

import { existsSync } from 'node:fs'
import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import type { ResolvedConfig } from './config.ts'
import { resolveIndustryRoot } from './paths.ts'

/** One industry directory summary. */
export interface IndustrySummary {
  name: string
  hasChain: boolean
  hasTimeline: boolean
  reports: number
  gaps: number
}

/** Count immediate subdirectories, tolerating a missing directory. */
async function countDirectories(path: string): Promise<number> {
  try {
    return (await readdir(path, { withFileTypes: true })).filter(entry => entry.isDirectory()).length
  } catch {
    return 0
  }
}

/**
 * List industries under the configured root.
 * @param config - resolved config.
 * @param cwd - session workspace root.
 * @param filter - optional substring filter.
 * @returns summaries sorted by name.
 */
export async function listIndustries(config: ResolvedConfig, cwd: string, filter = ''): Promise<IndustrySummary[]> {
  const root = resolveIndustryRoot(cwd, config.industryRoot)
  let entries
  try {
    entries = await readdir(root, { withFileTypes: true })
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return []
    throw error
  }
  const names = entries
    .filter(entry => entry.isDirectory() && entry.name !== 'companies' && entry.name !== 'converted')
    .map(entry => entry.name)
    .filter(name => filter.length === 0 || name.includes(filter))
    .sort()
  const summaries: IndustrySummary[] = []
  for (const name of names) {
    const dir = join(root, name)
    let gaps = 0
    try {
      const state = JSON.parse(await readFile(join(dir, 'research-state.json'), 'utf8')) as { gaps?: unknown }
      if (Array.isArray(state.gaps)) gaps = state.gaps.length
    } catch {
      // No state file yet; the artifact flags still answer the question.
    }
    summaries.push({
      name,
      hasChain: existsSync(join(dir, 'chain.json')),
      hasTimeline: existsSync(join(dir, 'timeline.jsonl')),
      reports: await countDirectories(join(dir, 'reports')),
      gaps,
    })
  }
  return summaries
}
