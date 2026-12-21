/**
 * Company scan support: read user-supplied data files from the workspace,
 * hash them, extract a lightweight outline (Markdown headings) and
 * figure-candidate lines (lines carrying digits, so every number the model
 * cites can point at a file and a line), and persist the scan card
 * (`card.json` + `card.md`). v1 reads text formats only — no PDF.
 * @module dsh-industry-research/company
 */
import type { CompanyStatus } from './chain.js';
import type { ResolvedConfig } from './config.js';
/** File extensions v1 can read as text. PDF and office formats are out of scope. */
export declare const READABLE_EXTENSIONS: Set<string>;
/** One registered data-file source on a card. */
export type CardSource = {
    /** Absolute workspace path of the data file (the converted file when an Office conversion ran). */
    path: string;
    /** SHA-256 of the file content at scan time. */
    sha256: string;
    /** File size in bytes at scan time. */
    bytes: number;
    /** Line count at scan time. */
    lines: number;
    /** Original Office file when this source is a converted text/CSV file. */
    derivedFrom?: string;
    /** Conversion label, e.g. `docx->txt`. */
    conversion?: string;
};
/** One line carrying a digit — a citation anchor for every figure the model quotes. */
export type FigureCandidate = {
    /** Absolute workspace path of the data file. */
    path: string;
    /** 1-based line number. */
    line: number;
    /** The verbatim line text (trimmed, capped). */
    text: string;
};
/** Markdown heading outline of one data file. */
export type FileOutline = {
    /** Absolute workspace path of the data file. */
    path: string;
    /** Heading texts in document order (`#`/`##`/`###`). */
    headings: string[];
};
/** One web citation attached to the card (public-source complement). */
export type CardWebSource = {
    url: string;
    title?: string;
    snippet?: string;
    publishedAt?: string;
};
/** Financial reporting basis for a company metric. */
export type FinancialBasis = 'gaap' | 'non-gaap' | 'ifrs' | 'cas' | 'adjusted' | 'reported';
/** One sourced price/value datum on a company card. */
export type CompanyValuePoint = {
    /** Label (e.g. `股价`, `市值`, `营业收入`). */
    key: string;
    /** The numeric value. */
    value: number;
    /** Unit (e.g. `元`, `亿元`, `%`). */
    unit?: string;
    /** ISO-8601 date the value is current as of (required). */
    asOf: string;
    /** Source citation: a sources.json ref (`S1`), a URL, or a workspace path (required). */
    source: string;
    /** Financial reporting basis (e.g. `gaap`, `non-gaap`, `reported`, `adjusted`). */
    basis?: FinancialBasis;
    /** Accounting standard (e.g. `CAS`, `IFRS`, `US-GAAP`, `HKFRS`). */
    accountingStandard?: string;
    /** Whether this figure reflects a retrospective restatement. */
    restated?: boolean;
    /** Sticky provenance flag: true when derived from an unverified or partially unparseable source. */
    originUnverified?: boolean;
};
/** Built-in ticker/code formats a company card may declare. */
export declare const TICKER_FORMATS: ReadonlyArray<{
    market: string;
    pattern: RegExp;
}>;
/** The structured company scan card persisted as `card.json`. */
export type CompanyCard = {
    /** Company display name. */
    name: string;
    /** Directory slug (validated path segment). */
    slug: string;
    /** ISO-8601 scan time. */
    asOf: string;
    /** Data-file sources with hashes. */
    sources: CardSource[];
    /** Per-file Markdown outlines. */
    outline: FileOutline[];
    /** Lines carrying digits, for precise figure citation. */
    figureCandidates: FigureCandidate[];
    /** Public-source citations from ctx.web; null when the web complement did not run. */
    webSources: CardWebSource[] | null;
    /** Honest gap declarations (what the card could not establish). */
    gaps: string[];
    /** Research-only disclaimer carried into every rendering. */
    disclaimer: string;
    /** Listing status (public/private/acquired/IPO); optional. */
    status?: CompanyStatus;
    /** ISO-8601 date the status is current as of; required when `status` is present. */
    statusAsOf?: string;
    /** Exchange ticker / stock code (e.g. A-share `600519`); format-checked by {@link validateTicker}. */
    ticker?: string;
    /** Sourced price/value data points; every value must carry `source` + `asOf`. */
    metrics?: CompanyValuePoint[];
    /** Industries this card belongs to; absent means the card is unscoped and may appear in every industry report. */
    industries?: string[];
};
/** The research-only disclaimer text shared by cards and reports. */
export declare const DISCLAIMER = "\u4EC5\u4F9B\u7814\u7A76\uFF0C\u4E0D\u6784\u6210\u6295\u8D44\u5EFA\u8BAE";
export declare const DISCLAIMER_EN = "Research only, not investment advice";
/** Fixed disclaimer in the requested report/boilerplate language. */
export declare function disclaimerOf(locale: 'zh' | 'en'): string;
/** The outcome of reading and extracting one data file. */
export interface ScannedFile {
    source: CardSource;
    outline: FileOutline | undefined;
    figures: FigureCandidate[];
    /** Verbatim content (for downstream evidence registration). */
    content: string;
}
/**
 * Read one containment-verified data file and extract its outline and figure
 * candidates. Unsupported extensions and unreadable entries throw — the tool
 * wraps them into the card's gap list where the contract allows skipping.
 * @param path - absolute, containment-verified file path.
 * @param maxBytes - per-file read cap.
 * @returns the scanned file.
 */
export declare function scanFile(path: string, maxBytes: number): Promise<ScannedFile>;
/**
 * Persist a company card as `card.json` + `card.md` inside its directory.
 * The Markdown card is a template whose analytical sections stay explicitly
 * 待补 — the tool surfaces evidence (sources, outline, figure candidates); it
 * never invents business structure, financials, or risks.
 * @param dir - absolute company card directory.
 * @param card - the card to persist.
 * @returns the written file paths.
 */
export declare function writeCard(dir: string, card: CompanyCard): Promise<{
    cardJsonPath: string;
    cardPath: string;
}>;
/**
 * Render the human-facing Markdown card. Every section that the scan could
 * not fill from evidence is an explicit 待补 line, never prose.
 * @param card - the card to render.
 * @returns the Markdown text.
 */
export declare function renderCardMarkdown(card: CompanyCard): string;
/**
 * Load a persisted card (for report assembly). Missing/corrupt cards fail
 * loud to the caller, which decides per-card tolerance.
 * @param cardJsonPath - absolute path of `card.json`.
 * @returns the parsed card.
 */
export declare function readCard(cardJsonPath: string): Promise<CompanyCard>;
/**
 * Apply the figure-candidate budget to a scan result set, keeping files in
 * scan order and noting the cut in the card gaps when it applies.
 * @param figures - all candidates, in scan order.
 * @param config - resolved config (budget source).
 * @returns the bounded candidate list.
 */
export declare function boundFigures(figures: readonly FigureCandidate[], config: ResolvedConfig): FigureCandidate[];
/**
 * Validate a ticker/code against the built-in formats. Absent or empty tickers
 * are always legal (no assertion to check); a present ticker must match at
 * least one {@link TICKER_FORMATS} format unless `strict` is false (the
 * `scan.strictTicker` config exemption).
 * @param ticker - the raw ticker/code.
 * @param strict - when false, only non-emptiness is required (format exemption).
 * @returns validation problems (empty when valid).
 */
export declare function validateTicker(ticker: string | undefined, strict: boolean): string[];
/**
 * Validate a company card's status, ticker, and price/value discipline: a
 * status requires a valid non-future `statusAsOf`; a ticker must match a
 * built-in format unless the scan config exempts it; and every metric value
 * must be finite and carry a non-empty `source` plus a valid, non-future
 * `asOf`. Absent optional fields are always legal.
 * @param card - the candidate card.
 * @param now - the validation instant for the non-future checks.
 * @param strictTicker - when false, the ticker format check is exempt.
 * @returns validation problems, in encounter order.
 */
export declare function validateCompanyCard(card: CompanyCard, now: Date, strictTicker: boolean): string[];
//# sourceMappingURL=company.d.ts.map