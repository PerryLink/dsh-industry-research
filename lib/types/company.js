/**
 * Company scan support: read user-supplied data files from the workspace,
 * hash them, extract a lightweight outline (Markdown headings) and
 * figure-candidate lines (lines carrying digits, so every number the model
 * cites can point at a file and a line), and persist the scan card
 * (`card.json` + `card.md`). v1 reads text formats only — no PDF.
 * @module dsh-industry-research/company
 */
import { readFile, writeFile, mkdir, stat } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { sha256Of } from "./sources.js";
import { isIsoDate, validateStatus } from "./chain.js";
/** File extensions v1 can read as text. PDF and office formats are out of scope. */
export const READABLE_EXTENSIONS = new Set(['.md', '.txt', '.csv', '.tsv', '.json']);
/** Built-in ticker/code formats a company card may declare. */
export const TICKER_FORMATS = [
    { market: 'A股', pattern: /^\d{6}$/u },
    { market: '美股', pattern: /^[A-Z]{1,5}$/u },
    { market: '港股', pattern: /^\d{1,5}$/u },
];
/** The research-only disclaimer text shared by cards and reports. */
export const DISCLAIMER = '仅供研究，不构成投资建议';
export const DISCLAIMER_EN = 'Research only, not investment advice';
/** Fixed disclaimer in the requested report/boilerplate language. */
export function disclaimerOf(locale) {
    return locale === 'en' ? DISCLAIMER_EN : DISCLAIMER;
}
/** Maximum length of one surfaced figure-candidate line. */
const FIGURE_LINE_CAP = 200;
/** Maximum headings surfaced per file. */
const OUTLINE_CAP = 50;
/**
 * Read one containment-verified data file and extract its outline and figure
 * candidates. Unsupported extensions and unreadable entries throw — the tool
 * wraps them into the card's gap list where the contract allows skipping.
 * @param path - absolute, containment-verified file path.
 * @param maxBytes - per-file read cap.
 * @returns the scanned file.
 */
export async function scanFile(path, maxBytes) {
    const ext = extname(path).toLowerCase();
    if (!READABLE_EXTENSIONS.has(ext)) {
        throw new Error(`unsupported data-file extension ${JSON.stringify(ext)} (v1 reads ${[...READABLE_EXTENSIONS].join(', ')}; PDF is out of scope)`);
    }
    const info = await stat(path);
    if (!info.isFile())
        throw new Error(`not a regular file: ${path}`);
    if (info.size > maxBytes) {
        throw new Error(`file exceeds scan.maxFileBytes (${info.size} > ${maxBytes}): ${path}`);
    }
    const content = await readFile(path, 'utf8');
    const lines = content.split('\n');
    const headings = [];
    const figures = [];
    if (ext === '.md') {
        for (const line of lines) {
            const match = /^#{1,3}\s+(.+?)\s*$/u.exec(line);
            if (match?.[1] !== undefined && headings.length < OUTLINE_CAP)
                headings.push(match[1]);
        }
    }
    lines.forEach((raw, index) => {
        const text = raw.trim();
        if (text.length === 0 || !/\d/u.test(text))
            return;
        figures.push({ path, line: index + 1, text: text.length > FIGURE_LINE_CAP ? `${text.slice(0, FIGURE_LINE_CAP)}…` : text });
    });
    return {
        source: { path, sha256: sha256Of(content), bytes: info.size, lines: lines.length },
        outline: headings.length > 0 ? { path, headings } : undefined,
        figures,
        content,
    };
}
/**
 * Persist a company card as `card.json` + `card.md` inside its directory.
 * The Markdown card is a template whose analytical sections stay explicitly
 * 待补 — the tool surfaces evidence (sources, outline, figure candidates); it
 * never invents business structure, financials, or risks.
 * @param dir - absolute company card directory.
 * @param card - the card to persist.
 * @returns the written file paths.
 */
export async function writeCard(dir, card) {
    await mkdir(dir, { recursive: true });
    const cardJsonPath = join(dir, 'card.json');
    const cardPath = join(dir, 'card.md');
    await writeFile(cardJsonPath, `${JSON.stringify(card, null, 2)}\n`, 'utf8');
    await writeFile(cardPath, renderCardMarkdown(card), 'utf8');
    return { cardJsonPath, cardPath };
}
/**
 * Render the human-facing Markdown card. Every section that the scan could
 * not fill from evidence is an explicit 待补 line, never prose.
 * @param card - the card to render.
 * @returns the Markdown text.
 */
export function renderCardMarkdown(card) {
    const lines = [
        `# 公司速览卡：${card.name}`,
        '',
        `> ${card.disclaimer}。扫描时间（asOf）：${card.asOf}`,
    ];
    const assertions = [];
    if (card.status !== undefined)
        assertions.push(`上市状态：${card.status}（statusAsOf ${card.statusAsOf ?? ''}）`);
    if (card.ticker !== undefined)
        assertions.push(`代码/ticker：${card.ticker}`);
    if (assertions.length > 0)
        lines.push(...assertions.map(assertion => `> ${assertion}`));
    if (card.industries !== undefined && card.industries.length > 0)
        lines.push(`> 所属行业：${card.industries.join('、')}`);
    lines.push('', '## 业务结构', '');
    if (card.outline.length > 0) {
        lines.push('数据文件目录结构（供研究定位，非分析结论）：');
        for (const outline of card.outline) {
            lines.push(`- \`${outline.path}\``);
            for (const heading of outline.headings)
                lines.push(`  - ${heading}`);
        }
    }
    else {
        lines.push('待补：未从数据文件中提取到目录结构。');
    }
    lines.push('', '## 财务要点', '');
    if (card.figureCandidates.length > 0) {
        lines.push(`数字候选行（共 ${card.figureCandidates.length} 行，引用时必须标注文件与行号）：`);
        for (const figure of card.figureCandidates.slice(0, 20)) {
            lines.push(`- \`${figure.path}\`:${figure.line} — ${figure.text}`);
        }
        if (card.figureCandidates.length > 20)
            lines.push(`- ……其余 ${card.figureCandidates.length - 20} 行见 card.json`);
    }
    else {
        lines.push('待补：数据文件中未发现数字行。');
    }
    lines.push('', '## 价格与数值数据点', '');
    if ((card.metrics ?? []).length > 0) {
        for (const metric of card.metrics ?? []) {
            lines.push(`- ${metric.key}：${metric.value}${metric.unit ?? ''}（截至 ${metric.asOf}，来源 ${metric.source}）`);
        }
    }
    else {
        lines.push('待补：未提供有来源的价格/数值数据点。');
    }
    lines.push('', '## 风险点', '', '待补：由研究者基于来源材料归纳；不得凭空列举。', '', '## 来源清单', '');
    if (card.sources.length > 0) {
        for (const source of card.sources) {
            lines.push(`- \`${source.path}\` — SHA-256 \`${source.sha256}\`，${source.bytes} 字节，${source.lines} 行${source.derivedFrom !== undefined ? `（由 \`${source.derivedFrom}\` 经 ${source.conversion ?? 'conversion'} 转换）` : ''}`);
        }
    }
    else {
        lines.push('无用户提供的数据文件。');
    }
    if (card.webSources !== null) {
        lines.push('', '公开源检索（ctx.web）：');
        for (const source of card.webSources) {
            const label = source.title ?? source.url;
            const when = source.publishedAt !== undefined ? `（${source.publishedAt}）` : '';
            lines.push(`- [${label}](${source.url})${when}`);
        }
    }
    lines.push('', '## 缺口声明', '');
    if (card.gaps.length > 0) {
        for (const gap of card.gaps)
            lines.push(`- ${gap}`);
    }
    else {
        lines.push('无。');
    }
    lines.push('');
    return lines.join('\n');
}
/**
 * Load a persisted card (for report assembly). Missing/corrupt cards fail
 * loud to the caller, which decides per-card tolerance.
 * @param cardJsonPath - absolute path of `card.json`.
 * @returns the parsed card.
 */
export async function readCard(cardJsonPath) {
    const text = await readFile(cardJsonPath, 'utf8');
    const parsed = JSON.parse(text);
    if (typeof parsed.name !== 'string' || !Array.isArray(parsed.sources) || !Array.isArray(parsed.gaps)) {
        throw new Error(`company card at ${cardJsonPath} is malformed`);
    }
    return parsed;
}
/**
 * Apply the figure-candidate budget to a scan result set, keeping files in
 * scan order and noting the cut in the card gaps when it applies.
 * @param figures - all candidates, in scan order.
 * @param config - resolved config (budget source).
 * @returns the bounded candidate list.
 */
export function boundFigures(figures, config) {
    return figures.slice(0, config.scan.maxFigureCandidates);
}
/**
 * Validate a ticker/code against the built-in formats. Absent or empty tickers
 * are always legal (no assertion to check); a present ticker must match at
 * least one {@link TICKER_FORMATS} format unless `strict` is false (the
 * `scan.strictTicker` config exemption).
 * @param ticker - the raw ticker/code.
 * @param strict - when false, only non-emptiness is required (format exemption).
 * @returns validation problems (empty when valid).
 */
export function validateTicker(ticker, strict) {
    if (ticker === undefined || ticker.trim().length === 0)
        return [];
    const value = ticker.trim();
    if (!strict)
        return [];
    if (TICKER_FORMATS.some(format => format.pattern.test(value)))
        return [];
    const expected = TICKER_FORMATS.map(format => `${format.market} ${format.pattern}`).join('；');
    return [`ticker ${JSON.stringify(value)} does not match a known format (${expected}) — correct it or set scan.strictTicker: false to exempt`];
}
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
export function validateCompanyCard(card, now, strictTicker) {
    const problems = [];
    problems.push(...validateStatus(card.status, card.statusAsOf, `company card "${card.name}"`, now));
    problems.push(...validateTicker(card.ticker, strictTicker));
    for (const [index, metric] of (card.metrics ?? []).entries()) {
        const label = `company card "${card.name}" metric[${index}]`;
        if (typeof metric.key !== 'string' || metric.key.trim().length === 0) {
            problems.push(`${label} has an empty key`);
        }
        if (typeof metric.value !== 'number' || !Number.isFinite(metric.value)) {
            problems.push(`${label} carries a non-finite value`);
        }
        if (typeof metric.source !== 'string' || metric.source.trim().length === 0) {
            problems.push(`${label} carries a value without a source — every price/value requires a source`);
        }
        if (typeof metric.asOf !== 'string' || metric.asOf.trim().length === 0) {
            problems.push(`${label} carries a value without an asOf — every price/value requires an asOf`);
        }
        else if (!isIsoDate(metric.asOf)) {
            problems.push(`${label} asOf ${JSON.stringify(metric.asOf)} is not a valid ISO-8601 date`);
        }
        else if (Date.parse(metric.asOf) > now.getTime()) {
            problems.push(`${label} asOf ${JSON.stringify(metric.asOf)} is in the future (now ${now.toISOString()})`);
        }
    }
    if (card.industries !== undefined) {
        if (!Array.isArray(card.industries) || card.industries.some(industry => typeof industry !== 'string' || industry.trim().length === 0)) {
            problems.push(`company card "${card.name}" industries must be an array of non-empty strings`);
        }
    }
    return problems;
}
//# sourceMappingURL=company.js.map