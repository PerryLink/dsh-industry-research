/**
 * The per-industry timeline store (`timeline.jsonl`): one JSON entry per line,
 * appended by `industry_track`, deduplicated by normalized URL, and capped by
 * `timelineMaxEntries` (oldest entries dropped first). Pure file store — the
 * web retrieval policy lives in `tools/track.ts`.
 * @module dsh-industry-research/timeline
 */

import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { dirname } from 'node:path'

/** Evidence category labels for timeline entries. */
export const EVIDENCE_CATEGORIES = [
  'confirmed-catalyst',
  'market-narrative',
  'forum-buzz',
  'technical-confirmation',
  'macro-amplifier',
  'background-noise',
] as const

/** One legal evidence category. */
export type EvidenceCategory = (typeof EVIDENCE_CATEGORIES)[number]

/** One timeline entry: a dated, sourced industry event. */
export type TimelineEntry = {
  /** Event date (ISO-8601) from the source's publication time; null when the provider gave none. */
  date: string | null
  /** Headline. */
  title: string
  /** Source URL (citation). */
  url: string
  /** Short summary (search snippet); null when unavailable. */
  summary: string | null
  /** SHA-256 of the fetched page snapshot; null when the snapshot fetch failed or was outside the fetch budget. */
  snapshotHash: string | null
  /** ISO-8601 time this entry was captured by `industry_track`. */
  capturedAt: string
  /** Search topics that surfaced this entry. */
  topics: string[]
  /** Optional caveat (e.g. why the snapshot hash is missing). */
  note?: string
  /** Optional evidence category; validated against {@link EVIDENCE_CATEGORIES} on write. */
  evidenceCategory?: EvidenceCategory
  /** Final URL after redirects, when it differs from the requested URL. */
  finalUrl?: string
  /** Registered sources.json ref for the page or search snippet backing this entry. */
  sourceRef?: string
  /** Industry-root-relative stored snapshot path (when the fulfilled page was stored). */
  snapshotPath?: string
  /** True when the provider capped the fetched body that produced snapshotHash. */
  snapshotTruncated?: boolean
  /** Version number when this URL's snapshot hash changed (first entry has no version). */
  version?: number
  /** The previous snapshot hash this version supersedes. */
  contentChangedFrom?: string
  /** How the date was normalized (relative provider age, or unavailable). */
  dateNote?: string
}

/** The normalized publication date plus a human note when it was approximated. */
export interface NormalizedDate {
  /** ISO-8601 date string, or null when the provider supplied nothing usable. */
  date: string | null
  /** True when a relative age was converted against the capture time. */
  approximate: boolean
  /** Explanation for an approximated/unavailable date, when any. */
  note?: string
}

/**
 * Normalize a provider-supplied publication value. DSH's web seam documents
 * `publishedAt` as ISO-8601, but some search providers forward a relative
 * `page_age` (for example "3 days ago"); filter logic must not silently treat
 * that as an absent date, and the stored entry must say when it was derived.
 * @param value - raw provider value.
 * @param capturedAt - ISO-8601 capture time used as the anchor for relative ages.
 * @returns the normalized date and any caveat.
 */
export function normalizePublishedAt(value: string | null | undefined, capturedAt: string): NormalizedDate {
  const raw = value?.trim()
  if (raw === undefined || raw.length === 0) return { date: null, approximate: false }
  if (!Number.isNaN(Date.parse(raw))) return { date: raw, approximate: false }
  const anchor = Date.parse(capturedAt)
  if (Number.isNaN(anchor)) return { date: null, approximate: false, note: `date unavailable (provider gave ${JSON.stringify(raw)})` }
  const lower = raw.toLowerCase()
  if (lower === 'today') return { date: new Date(anchor).toISOString(), approximate: true, note: `date derived from provider page_age ${JSON.stringify(raw)}` }
  if (lower === 'yesterday') return { date: new Date(anchor - 86_400_000).toISOString(), approximate: true, note: `date derived from provider page_age ${JSON.stringify(raw)}` }
  const english = /^(\d+)\s*(minute|hour|day|week|month|year)s?\s+ago$/u.exec(lower)
  const units: Record<string, number> = {
    minute: 60_000, hour: 3_600_000, day: 86_400_000, week: 604_800_000, month: 2_592_000_000, year: 31_536_000_000,
  }
  if (english !== null) {
    const amount = Number(english[1])
    const unit = english[2]
    const unitMs = unit === undefined ? undefined : units[unit]
    if (Number.isFinite(amount) && unitMs !== undefined) {
      return {
        date: new Date(anchor - amount * unitMs).toISOString(),
        approximate: true,
        note: `date derived from provider page_age ${JSON.stringify(raw)}`,
      }
    }
  }
  const chinese = /^(\d+)\s*(分钟|小时|天|周|个月|月|年)前$/u.exec(raw)
  const chineseUnits: Record<string, number> = {
    分钟: 60_000, 小时: 3_600_000, 天: 86_400_000, 周: 604_800_000, 个月: 2_592_000_000, 月: 2_592_000_000, 年: 31_536_000_000,
  }
  if (chinese !== null) {
    const amount = Number(chinese[1])
    const unit = chinese[2]
    const unitMs = unit === undefined ? undefined : chineseUnits[unit]
    if (Number.isFinite(amount) && unitMs !== undefined) {
      return {
        date: new Date(anchor - amount * unitMs).toISOString(),
        approximate: true,
        note: `date derived from provider relative age ${JSON.stringify(raw)}`,
      }
    }
  }
  if (raw === '今天') return { date: new Date(anchor).toISOString(), approximate: true, note: 'date derived from provider relative age' }
  if (raw === '昨天') return { date: new Date(anchor - 86_400_000).toISOString(), approximate: true, note: 'date derived from provider relative age' }
  return { date: null, approximate: false, note: `unrecognized provider date ${JSON.stringify(raw)}` }
}

/** The outcome of merging a batch into the store. */
export interface TimelineMerge {
  /** Entries actually appended (new URLs). */
  added: TimelineEntry[]
  /** Batch entries dropped because their URL was already tracked. */
  duplicates: number
  /** Total entries in the store after the merge. */
  total: number
  /** Whether the cap dropped older entries during this merge. */
  truncated: boolean
}

/**
 * Normalize a URL for dedupe: lowercase scheme and host, strip default ports,
 * strip a lone trailing slash on the path. Unparseable URLs are returned
 * verbatim (dedupe then falls back to exact string equality).
 * @param url - the raw URL.
 * @returns the normalized dedupe key.
 */
export function normalizeUrl(url: string): string {
  try {
    const parsed = new URL(url)
    parsed.protocol = parsed.protocol.toLowerCase()
    parsed.hostname = parsed.hostname.toLowerCase()
    if ((parsed.protocol === 'https:' && parsed.port === '443') || (parsed.protocol === 'http:' && parsed.port === '80')) {
      parsed.port = ''
    }
    if (parsed.pathname.length > 1 && parsed.pathname.endsWith('/')) {
      parsed.pathname = parsed.pathname.slice(0, -1)
    }
    return parsed.toString()
  } catch {
    return url
  }
}

/**
 * Decide whether a source URL passes the host allow/block lists. Entries are
 * host suffixes (`gov.cn` matches `www.gov.cn`) or URL prefixes
 * (`https://www.gov.cn/zhengce/`). The blocklist wins. An empty allowlist
 * allows every host.
 * @param url - the candidate URL.
 * @param allowlist - configured allow entries.
 * @param blocklist - configured block entries.
 * @returns whether the URL may be tracked.
 */
export function sourceAllowed(url: string, allowlist: readonly string[], blocklist: readonly string[]): boolean {
  let parsed: URL
  try {
    parsed = new URL(url)
  } catch {
    return false
  }
  if (parsed.hostname === '') return false
  const host = parsed.hostname.toLowerCase()
  const matches = (entry: string): boolean => {
    const normalized = entry.toLowerCase()
    if (normalized.includes('://')) {
      let base: URL
      try {
        base = new URL(entry)
      } catch {
        return false
      }
      if (base.protocol !== parsed.protocol || base.hostname.toLowerCase() !== host || base.port !== parsed.port) return false
      const prefix = base.pathname.toLowerCase()
      if (prefix === '/') return true
      const path = parsed.pathname.toLowerCase()
      return path === prefix || path.startsWith(prefix.endsWith('/') ? prefix : `${prefix}/`)
    }
    return host === normalized || host.endsWith(`.${normalized}`)
  }
  if (blocklist.some(matches)) return false
  if (allowlist.length === 0) return true
  return allowlist.some(matches)
}

/**
 * Read a timeline store, tolerating a missing file. Corrupt lines are skipped
 * and counted (never silently: the caller surfaces the count), because a
 * single torn line must not drop the rest of a durable log.
 * @param path - absolute path of the JSONL file.
 * @returns the parsed entries plus the number of skipped corrupt lines.
 */
export async function readTimeline(path: string): Promise<{ entries: TimelineEntry[]; corrupt: number }> {
  let text: string
  try {
    text = await readFile(path, 'utf8')
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return { entries: [], corrupt: 0 }
    throw error
  }
  const entries: TimelineEntry[] = []
  let corrupt = 0
  for (const line of text.split('\n')) {
    const trimmed = line.trim()
    if (trimmed.length === 0) continue
    try {
      const parsed = JSON.parse(trimmed) as TimelineEntry
      if (typeof parsed.url !== 'string' || typeof parsed.title !== 'string') throw new Error('missing fields')
      entries.push(parsed)
    } catch {
      corrupt += 1
    }
  }
  return { entries, corrupt }
}

/**
 * Validate an evidence category against the legal enum. Absent categories are
 * legal; an illegal value fails loud so a mistyped label never lands in the
 * durable store.
 * @param value - the candidate category.
 * @returns validation problems (empty when valid).
 */
export function validateEvidenceCategory(value: unknown): string[] {
  if (value === undefined) return []
  if (typeof value !== 'string' || !(EVIDENCE_CATEGORIES as readonly string[]).includes(value)) {
    return [`evidenceCategory must be one of ${EVIDENCE_CATEGORIES.join('|')}, got ${JSON.stringify(value)}`]
  }
  return []
}

/**
 * Merge a batch into the store and persist: dedupe by normalized URL (both
 * against the store and within the batch), append the survivors, and rewrite
 * the file keeping only the newest `maxEntries` when the cap is exceeded.
 * A batch entry carrying an illegal `evidenceCategory` fails loud before any
 * write.
 * @param path - absolute path of the JSONL file.
 * @param batch - candidate entries, in arrival order.
 * @param maxEntries - retention cap (oldest dropped first).
 * @returns the merge outcome.
 */
async function mergeTimelineUnlocked(path: string, batch: readonly TimelineEntry[], maxEntries: number): Promise<TimelineMerge> {
  for (const entry of batch) {
    const problems = validateEvidenceCategory(entry.evidenceCategory)
    if (problems.length > 0) throw new Error(problems.join('；'))
  }
  const { entries } = await readTimeline(path)
  const latestByUrl = new Map<string, TimelineEntry>()
  for (const entry of entries) latestByUrl.set(normalizeUrl(entry.url), entry)
  const added: TimelineEntry[] = []
  let duplicates = 0
  for (const entry of batch) {
    const key = normalizeUrl(entry.url)
    const previous = latestByUrl.get(key)
    if (previous !== undefined) {
      // A missing snapshot never supersedes evidence we already have; it is
      // just the same URL cited again without a new page snapshot.
      if (entry.snapshotHash === null || previous.snapshotHash === entry.snapshotHash) {
        duplicates += 1
        continue
      }
      const versioned: TimelineEntry = {
        ...entry,
        version: (previous.version ?? 1) + 1,
        ...(previous.snapshotHash === null ? {} : { contentChangedFrom: previous.snapshotHash }),
      }
      added.push(versioned)
      latestByUrl.set(key, versioned)
      continue
    }
    added.push(entry)
    latestByUrl.set(key, entry)
  }
  const merged = [...entries, ...added]
  const kept = merged.length > maxEntries ? merged.slice(merged.length - maxEntries) : merged
  const truncated = kept.length !== merged.length
  await mkdir(dirname(path), { recursive: true })
  await writeFile(path, kept.map(entry => JSON.stringify(entry)).join('\n') + (kept.length > 0 ? '\n' : ''), 'utf8')
  return { added, duplicates, total: kept.length, truncated }
}

const mergeQueues = new Map<string, Promise<void>>()

/** Serialize timeline merges per path so concurrent tools never overwrite each other. */
export async function mergeTimeline(path: string, batch: readonly TimelineEntry[], maxEntries: number): Promise<TimelineMerge> {
  const previous = mergeQueues.get(path) ?? Promise.resolve()
  const run = previous.catch(() => undefined).then(() => mergeTimelineUnlocked(path, batch, maxEntries))
  mergeQueues.set(path, run.then(() => undefined, () => undefined))
  return run
}
