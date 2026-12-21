/**
 * Optional bridge to DSH's Office kit for Word/Excel inputs. The kit service
 * is host-provided and looked up at call time; the plugin never imports the
 * native Office packages. A converted text/CSV file is written under the
 * industry root so card line numbers point at a stable, inspectable file.
 * @module dsh-industry-research/office
 */
import type { Context } from '@deepseek-ai/cordis';
/** Extensions converted by the optional Office bridge. */
export declare const OFFICE_EXTENSIONS: Set<string>;
/** A converted workspace file ready for the text scanner. */
export interface ConvertedOfficeFile {
    /** Absolute path of the converted `.txt`/`.csv` file. */
    path: string;
    /** Original Office file path. */
    originalPath: string;
    /** Converted text. */
    content: string;
    /** Conversion label, e.g. `docx->txt`. */
    conversion: string;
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
export declare function convertOfficeFile(ctx: Context, absolutePath: string, industryRoot: string, owner: string, signal: AbortSignal): Promise<ConvertedOfficeFile | undefined>;
//# sourceMappingURL=office.d.ts.map