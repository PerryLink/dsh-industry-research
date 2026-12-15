/**
 * Optional bridge to DSH's Office kit for Word/Excel inputs. The kit service
 * is host-provided and looked up at call time; the plugin never imports the
 * native Office packages. A converted text/CSV file is written under the
 * industry root so card line numbers point at a stable, inspectable file.
 * @module dsh-industry-research/office
 */

import { createHash } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { basename, extname, join } from 'node:path'
import type { Context } from '@deepseek-ai/cordis'

/** Extensions converted by the optional Office bridge. */
export const OFFICE_EXTENSIONS = new Set(['.doc', '.docx', '.xls', '.xlsx', '.odt', '.ods'])

/** One authorized input accepted by the Office kit. */
interface OfficeSourceLike {
  key: string
  version: string
  bytes?: number
  read(signal: AbortSignal, maxBytes: number): Promise<{ bytes: Uint8Array; version: string }>
}

/** The structural surface of the optional `ctx.officeKit` service. */
interface OfficeKitLike {
  convertTo(request: {
    extension: string
    format: string
    sheet?: string
    source: OfficeSourceLike
    output: { owner: string; name: string }
  }, signal?: AbortSignal): Promise<{ path: string; bytes: number }>
}

/** A converted workspace file ready for the text scanner. */
export interface ConvertedOfficeFile {
  /** Absolute path of the converted `.txt`/`.csv` file. */
  path: string
  /** Original Office file path. */
  originalPath: string
  /** Converted text. */
  content: string
  /** Conversion label, e.g. `docx->txt`. */
  conversion: string
}

/** Shape guard for the optional Office kit service. */
function isOfficeKitLike(value: unknown): value is OfficeKitLike {
  if (typeof value !== 'object' || value === null) return false
  return typeof (value as { convertTo?: unknown }).convertTo === 'function'
}

/**
 * Convert one Office file to text/CSV via the optional service.
 * @param ctx - plugin context.
 * @param absolutePath - the workspace Office file.
 * @param industryRoot - absolute industry root under which to store the converted text.
 * @param owner - Office output owner (Session id).
 * @param signal - caller cancellation.
 * @returns the converted file, or undefined when no Office service is mounted.
 * @throws when the service is mounted but conversion fails.
 */
export async function convertOfficeFile(
  ctx: Context,
  absolutePath: string,
  industryRoot: string,
  owner: string,
  signal: AbortSignal,
): Promise<ConvertedOfficeFile | undefined> {
  const kit = ctx.get('officeKit')
  if (!isOfficeKitLike(kit)) return undefined
  const extension = extname(absolutePath).toLowerCase()
  if (!OFFICE_EXTENSIONS.has(extension)) throw new Error(`unsupported Office extension ${JSON.stringify(extension)}`)
  const format = extension === '.doc' || extension === '.docx' || extension === '.odt' ? 'txt' : 'csv'
  const raw = await readFile(absolutePath)
  const sha256 = createHash('sha256').update(raw).digest('hex')
  const name = `${sha256.slice(0, 12)}-${basename(absolutePath).replace(/\.[^.]+$/u, '')}.${format}`
  const output = await kit.convertTo({
    extension: extension.slice(1),
    format,
    source: {
      key: `industry-research:${absolutePath}:${sha256}`,
      version: sha256,
      bytes: raw.byteLength,
      read: async () => ({ bytes: new Uint8Array(raw), version: sha256 }),
    },
    output: { owner, name },
  }, signal)
  const converted = await readFile(output.path, 'utf8')
  const directory = join(industryRoot, 'converted')
  await mkdir(directory, { recursive: true })
  const target = join(directory, name)
  await writeFile(target, converted, 'utf8')
  return {
    path: target,
    originalPath: absolutePath,
    content: converted,
    conversion: `${extension.slice(1)}->${format}`,
  }
}
