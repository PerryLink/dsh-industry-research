/**
 * The per-industry source registry (`sources.json`). Every artifact a metric
 * or claim may cite — a user note, a supplied data file, a fetched page — is
 * registered here with a stable ref (`S1`, `S2`, …), its origin (workspace
 * path or URL), a provenance `kind`, and a SHA-256 content hash, so reports
 * can render a source-traceability appendix and byte-level checks can replay.
 *
 * The `kind` is what keeps a model-authored note from masquerading as
 * external evidence: `model-note` entries may be cited by prose, never by a
 * numeric value; `search-snippet` entries carry `contentKind: 'snippet'` and
 * are annotated as an unfetched summary by report/validation code.
 * @module dsh-industry-research/sources
 */

import { createHash } from 'node:crypto'
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { dirname } from 'node:path'

/** The provenance kinds a registered source can carry. */
export const SOURCE_KINDS = ['model-note', 'search-snippet', 'fetched-page', 'workspace-file'] as const

/** One source provenance kind. */
export type SourceKind = (typeof SOURCE_KINDS)[number]

/** The content form of a registered source (a search snippet is not the page). */
export type SourceContentKind = 'snippet'

/** One registered source. */
export type SourceEntry = {
  /** Stable citation ref (e.g. `S1`). */
  ref: string
  /** Where the content came from: an absolute workspace path or a URL. */
  origin: string
  /**
   * Provenance kind. Absent only on registries written by versions before
   * source typing; such legacy entries fail citation checks until re-registered.
   */
  kind?: SourceKind
  /** Content form when it is not the full source document (currently `snippet`). */
  contentKind?: SourceContentKind
  /** SHA-256 of the registered content snapshot. */
  sha256: string
  /** ISO-8601 time the snapshot was registered. */
  capturedAt: string
  /** Optional human note (e.g. the page title). */
  note?: string
  /** Industry-root-relative stored snapshot path for a fetched page. */
  contentPath?: string
  /** UTF-8 byte length of the hashed content. */
  bytes?: number
  /** True when the provider capped the fetched body that was stored. */
  truncated?: boolean
  /** Final URL after redirects, when it differs from `origin`. */
  finalUrl?: string
}

/** The on-disk registry shape. */
export type SourceRegistry = {
  /** Next ref number (refs are never reused). */
  next: number
  items: SourceEntry[]
}

/** SHA-256 hex digest of a UTF-8 string. */
export function sha256Of(content: string): string {
  return createHash('sha256').update(content, 'utf8').digest('hex')
}

/**
 * Load a registry from disk, tolerating a missing file (empty registry).
 * A corrupt file fails loud — durable data must not be silently dropped.
 * @param path - absolute path of the registry JSON.
 * @returns the parsed registry, or a fresh one when the file does not exist.
 */
export async function loadSources(path: string): Promise<SourceRegistry> {
  let text: string
  try {
    text = await readFile(path, 'utf8')
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return { next: 1, items: [] }
    throw error
  }
  const parsed = JSON.parse(text) as SourceRegistry
  if (typeof parsed.next !== 'number' || !Array.isArray(parsed.items)) {
    throw new Error(`sources registry at ${path} is malformed (expected { next, items[] })`)
  }
  for (const item of parsed.items) {
    if (typeof item.ref !== 'string' || item.ref.trim().length === 0) {
      throw new Error(`sources registry at ${path} is malformed (an entry has no ref)`)
    }
    if (item.kind !== undefined && !(SOURCE_KINDS as readonly string[]).includes(item.kind)) {
      throw new Error(`sources registry at ${path} is malformed (${item.ref} has unknown kind ${JSON.stringify(item.kind)})`)
    }
    if (item.contentKind !== undefined && item.contentKind !== 'snippet') {
      throw new Error(`sources registry at ${path} is malformed (${item.ref} has unknown contentKind ${JSON.stringify(item.contentKind)})`)
    }
    if (item.kind === 'search-snippet' && item.contentKind !== 'snippet') {
      throw new Error(`sources registry at ${path} is malformed (${item.ref} is a search-snippet without contentKind "snippet")`)
    }
    if (item.contentKind === 'snippet' && item.kind !== 'search-snippet') {
      throw new Error(`sources registry at ${path} is malformed (${item.ref} carries contentKind "snippet" but kind ${JSON.stringify(item.kind)})`)
    }
    if (item.contentPath !== undefined && (typeof item.contentPath !== 'string' || item.contentPath.trim().length === 0)) {
      throw new Error(`sources registry at ${path} is malformed (${item.ref} has an invalid contentPath)`)
    }
    if (item.bytes !== undefined && (typeof item.bytes !== 'number' || !Number.isFinite(item.bytes) || item.bytes < 0)) {
      throw new Error(`sources registry at ${path} is malformed (${item.ref} has an invalid bytes)`)
    }
    if (item.truncated !== undefined && typeof item.truncated !== 'boolean') {
      throw new Error(`sources registry at ${path} is malformed (${item.ref} has a non-boolean truncated)`)
    }
    if (item.finalUrl !== undefined && (typeof item.finalUrl !== 'string' || item.finalUrl.trim().length === 0)) {
      throw new Error(`sources registry at ${path} is malformed (${item.ref} has an invalid finalUrl)`)
    }
  }
  return parsed
}

/**
 * Persist a registry, creating the parent directory.
 * @param path - absolute path of the registry JSON.
 * @param registry - the registry to write.
 */
export function serializeSources(registry: SourceRegistry): string {
  return `${JSON.stringify(registry, null, 2)}\n`
}

export async function saveSources(path: string, registry: SourceRegistry): Promise<string> {
  await mkdir(dirname(path), { recursive: true })
  const text = serializeSources(registry)
  await writeFile(path, text, 'utf8')
  return text
}

/** Provenance options for {@link registerSource}. */
export interface RegisterSourceOptions {
  /** Provenance kind; defaults to `workspace-file` for direct callers. */
  kind?: SourceKind
  /** Content form when the content is only a snippet. */
  contentKind?: SourceContentKind
  /** Industry-root-relative stored snapshot path for a fetched page. */
  contentPath?: string
  /** UTF-8 byte length of the hashed content. */
  bytes?: number
  /** True when the provider capped the fetched body that was stored. */
  truncated?: boolean
  /** Final URL after redirects, when it differs from `origin`. */
  finalUrl?: string
}

/**
 * Register one source and return its ref. Re-registering the same origin
 * refreshes the hash/timestamp/kind of the existing entry instead of
 * duplicating it, so refs stay stable across re-runs (and a snippet can
 * upgrade to a fetched page).
 * @param registry - the registry to mutate.
 * @param origin - workspace path or URL the content came from.
 * @param content - the verbatim content snapshot (hashed).
 * @param capturedAt - ISO-8601 registration time.
 * @param note - optional human note (e.g. page title).
 * @param options - provenance kind/content form; `workspace-file` by default.
 * @returns the stable ref of the entry.
 */
export function registerSource(registry: SourceRegistry, origin: string, content: string, capturedAt: string, note?: string, options: RegisterSourceOptions = {}): string {
  const sha256 = sha256Of(content)
  const kind = options.kind ?? 'workspace-file'
  const existing = registry.items.find(item => item.origin === origin)
  if (existing !== undefined) {
    existing.sha256 = sha256
    existing.capturedAt = capturedAt
    if (note !== undefined) existing.note = note
    existing.kind = kind
    if (options.contentKind === undefined) delete existing.contentKind
    else existing.contentKind = options.contentKind
    if (options.contentPath === undefined) delete existing.contentPath
    else existing.contentPath = options.contentPath
    if (options.bytes === undefined) delete existing.bytes
    else existing.bytes = options.bytes
    if (options.truncated === undefined) delete existing.truncated
    else existing.truncated = options.truncated
    if (options.finalUrl === undefined) delete existing.finalUrl
    else existing.finalUrl = options.finalUrl
    return existing.ref
  }
  const ref = `S${registry.next}`
  registry.next += 1
  registry.items.push({
    ref,
    origin,
    kind,
    sha256,
    capturedAt,
    ...(note !== undefined ? { note } : {}),
    ...(options.contentKind !== undefined ? { contentKind: options.contentKind } : {}),
    ...(options.contentPath !== undefined ? { contentPath: options.contentPath } : {}),
    ...(options.bytes !== undefined ? { bytes: options.bytes } : {}),
    ...(options.truncated !== undefined ? { truncated: options.truncated } : {}),
    ...(options.finalUrl !== undefined ? { finalUrl: options.finalUrl } : {}),
  })
  return ref
}
