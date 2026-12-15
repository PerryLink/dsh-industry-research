/**
 * Bounded, content-addressed page snapshots. `industry_track` and
 * `industry_source` store the exact fetched body (or the provider-capped
 * prefix, marked by the caller) under the industry directory so a report can
 * be re-checked offline instead of only comparing a hash to a URL that may
 * have changed since.
 * @module dsh-industry-research/snapshots
 */

import { mkdir, readFile, rename, stat, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { sha256Of } from './sources.ts'

/** The decoded body kind returned by `ctx.web.fetch`. */
export type SnapshotBodyKind = 'html' | 'text'

/** The result of attempting to persist one fetched body. */
export interface StoredSnapshot {
  /** SHA-256 of the complete body handed to this function (after any provider cap). */
  sha256: string
  /** UTF-8 byte length of the body. */
  bytes: number
  /** Decoded body kind (chooses the stored extension). */
  kind: SnapshotBodyKind
  /** True when the provider capped the body before returning it. */
  truncated: boolean
  /** True when this call wrote the snapshot; false when it already existed or was too large. */
  stored: boolean
  /** Industry-root-relative path of the stored body; absent when it was not stored. */
  contentPath?: string
  /** Human-readable reason the body was not stored. */
  note?: string
}

/** Directory holding one industry's page snapshots. */
export function snapshotsDirOf(industryDir: string): string {
  return join(industryDir, 'snapshots')
}

/**
 * Relative path (from the industry directory) for one content-addressed body.
 * @param sha256 - the body hash.
 * @param kind - the body kind.
 * @returns `snapshots/<sha256>.<html|txt>`.
 */
export function snapshotRelativePath(sha256: string, kind: SnapshotBodyKind): string {
  return `snapshots/${sha256}.${kind === 'html' ? 'html' : 'txt'}`
}

/**
 * Store a fetched body when it fits the configured cap. The body is written
 * verbatim; the hash always describes exactly the bytes that were hashed, so
 * a provider-truncated body is still internally consistent (and marked).
 * @param industryDir - the industry artifact directory.
 * @param content - the body returned by `ctx.web.fetch`.
 * @param options - body kind, provider truncation flag, and size cap.
 * @returns the stored (or deliberately omitted) snapshot.
 */
export async function storeSnapshot(
  industryDir: string,
  content: string,
  options: { kind: SnapshotBodyKind; truncated: boolean; maxBytes: number },
): Promise<StoredSnapshot> {
  const bytes = Buffer.byteLength(content, 'utf8')
  const sha256 = sha256Of(content)
  const base = { sha256, bytes, kind: options.kind, truncated: options.truncated }
  if (bytes > options.maxBytes) {
    return {
      ...base,
      stored: false,
      note: `snapshot exceeds track.maxSnapshotBytes (${bytes} > ${options.maxBytes}); only the SHA-256 was recorded`,
    }
  }
  const relative = snapshotRelativePath(sha256, options.kind)
  const target = join(industryDir, relative)
  try {
    const existing = await readFile(target, 'utf8')
    if (sha256Of(existing) === sha256) return { ...base, stored: false, contentPath: relative }
  } catch {
    // Missing or unreadable: rewrite below (a corrupt object is repaired).
  }
  await mkdir(dirname(target), { recursive: true })
  const temp = `${target}.${process.pid}.${Date.now()}.tmp`
  await writeFile(temp, content, 'utf8')
  await rename(temp, target)
  return { ...base, stored: true, contentPath: relative }
}

/**
 * Verify one stored snapshot's bytes against its recorded hash.
 * @param industryDir - the industry directory.
 * @param contentPath - industry-root-relative path.
 * @param sha256 - expected hash.
 * @throws when the file is missing, unreadable, or tampered.
 */
export async function verifySnapshotFile(industryDir: string, contentPath: string, sha256: string): Promise<void> {
  const target = join(industryDir, contentPath)
  const content = await readFile(target, 'utf8')
  const actual = sha256Of(content)
  if (actual !== sha256) {
    throw new Error(`snapshot ${JSON.stringify(contentPath)} failed integrity verification: content hash ${actual} does not match recorded ${sha256}`)
  }
}

/**
 * Whether a path exists as a regular file outside the integrity check path.
 * @param path - absolute path.
 * @returns true when the path is a regular file.
 */
export async function isRegularFile(path: string): Promise<boolean> {
  try {
    return (await stat(path)).isFile()
  } catch {
    return false
  }
}
