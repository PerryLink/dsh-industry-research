/**
 * Localized fixed report boilerplate. Data, evidence summaries, source notes,
 * adversarial findings, and perspective points keep their source language;
 * this table covers the generated headings, tables, disclaimers, and
 * mechanical auto-draft templates.
 * @module dsh-industry-research/report-text
 */

import type { SourceKind } from './sources.ts'

/** Languages the report boilerplate can be rendered in. */
export type ReportLocale = 'zh' | 'en'

/** One localized report-boilerplate table. */
export interface ReportText {
  title(industry: string): string
  headings: { overview: string; chain: string; timeline: string; companies: string; gaps: string }
  presenceSeparator: string
  overview(industry: string, presence: string): string
  chainPresence(nodes: number, edges: number): string
  chainMissing: string
  timelinePresence(count: number): string
  timelineMissing: string
  cardsPresence(count: number): string
  tier(tier: 'upstream' | 'midstream' | 'downstream'): string
  noNodes: string
  edge(from: string, to: string, note: string | undefined): string
  chainRelations(edges: string): string
  unitSuffix(unit: string | undefined): string
  chainMetricClaim(node: string, key: string, value: number, unit: string | undefined, asOf: string, source: string): string
  chainMetricsIntro: string
  chainNoMetrics: string
  chainPending: string
  timelineCategory(category: string | null): string
  timelineDateUnknown: string
  timelineClaim(date: string | null, title: string, url: string): string
  timelineParagraph(date: string | null, title: string): string
  timelineMore(total: number, recent: number): string
  timelinePending: string
  companyMetricClaim(name: string, key: string, value: number, unit: string | undefined, asOf: string, source: string): string
  companyParagraph(name: string, asOf: string, sources: number, figures: number, gaps: number): string
  companyPending: string
  gapsEmpty: string
  fallbackHeader(industry: string, generatedAt: string, disclaimer: string): string
  appendixSources: string
  sourceTableHeader: string
  evidenceOrigin(title: string, origin: string): string
  appendixClaims: string
  claimsTableHeader: string
  noClaims: string
  appendixSourceRegistry: string
  sourceRegistryHeader: string
  fullText: string
  noSources: string
  multiPerspective: string
  bullHeading: string
  bearHeading: string
  none: string
  evidenceSuffix(ids: string): string
  machineCheck: string
  noMachineCheck: string
  sourceKind(kind: SourceKind | undefined): string
}

const zh: ReportText = {
  title: industry => `${industry} 行业研究报告`,
  headings: { overview: '概览', chain: '产业链结构', timeline: '政策与动态', companies: '公司速览', gaps: '缺口与待补' },
  presenceSeparator: '；',
  overview: (industry, presence) => `本报告汇总「${industry}」行业研究工作区内的已有材料：${presence}。所有数值均以来源回溯表中的证据为准，缺口见文末清单。`,
  chainPresence: (nodes, edges) => `产业链结构图：${nodes} 节点 / ${edges} 边`,
  chainMissing: '产业链结构图：缺失',
  timelinePresence: count => `政策与动态：${count} 条`,
  timelineMissing: '政策与动态：无',
  cardsPresence: count => `公司速览卡：${count} 张`,
  tier: tier => ({ upstream: '上游', midstream: '中游', downstream: '下游' })[tier],
  noNodes: '（无节点）',
  edge: (from, to, note) => `${from} → ${to}${note === undefined ? '' : `（${note}）`}`,
  chainRelations: edges => `链上关系：${edges}`,
  unitSuffix: unit => unit === '%' ? '（单位：%）' : (unit ?? ''),
  chainMetricClaim: (node, key, value, unit, asOf, source) => `${node} 的 ${key} 为 ${value}${zh.unitSuffix(unit)}（截至 ${asOf}，来源 ${source}）`,
  chainMetricsIntro: '链上关键指标见 claims 清单（逐条绑定来源证据）。',
  chainNoMetrics: '链上暂无有来源的指标数值（均为待补槽位）。',
  chainPending: '待补：尚无产业链结构图（先运行 industry_map）。',
  timelineCategory: category => `类别「${category ?? '未分类'}」：`,
  timelineDateUnknown: '日期未知',
  timelineClaim: (date, title, url) => `${date ?? zh.timelineDateUnknown}：${title}（来源 ${url}）`,
  timelineParagraph: (date, title) => `${date ?? zh.timelineDateUnknown} — ${title}`,
  timelineMore: (total, recent) => `（时间线共 ${total} 条，此处仅列最近 ${recent} 条。）`,
  timelinePending: '待补：尚无政策与动态条目（先运行 industry_track）。',
  companyMetricClaim: (name, key, value, unit, asOf, source) => `「${name}」的 ${key} 为 ${value}${zh.unitSuffix(unit)}（截至 ${asOf}，来源 ${source}）`,
  companyParagraph: (name, asOf, sources, figures, gaps) => `「${name}」（asOf ${asOf}）：数据文件 ${sources} 份，数字候选行 ${figures} 行，缺口 ${gaps} 项；详见该卡 card.md。`,
  companyPending: '待补：尚无公司速览卡（先运行 company_scan）。',
  gapsEmpty: '本次组装未发现材料级缺口（指标级待补见产业链结构一节）。',
  fallbackHeader: (industry, generatedAt, disclaimer) => `> ${disclaimer}。\n> 行业：${industry}；生成时间：${generatedAt}；引擎：builtin-fallback（未经过独立核查引擎，claims 未做逐条核查）。`,
  appendixSources: '## 附录：来源回溯表',
  sourceTableHeader: '| 证据 | 来源 | SHA-256 | 抓取时间 |',
  evidenceOrigin: (title, origin) => `${title}（\`${origin}\`）`,
  appendixClaims: '## 附录：claims 清单（builtin-fallback，未核查）',
  claimsTableHeader: '| claim | 内容 | 证据 | 状态 |',
  noClaims: '无 claims。',
  appendixSourceRegistry: '## 附录：来源登记表（sources.json）',
  sourceRegistryHeader: '| ref | 类型 | 内容形态 | 来源 | 快照 | 说明 | SHA-256 |',
  fullText: '全文',
  noSources: '无已登记来源。',
  multiPerspective: '## 多视角（正反方）',
  bullHeading: '### 多方（bull · 利好/支撑）',
  bearHeading: '### 空方（bear · 利空/风险）',
  none: '- （无）',
  evidenceSuffix: ids => `（证据 ${ids}）`,
  machineCheck: '## 机器对抗检查',
  noMachineCheck: '未发现可攻击点。',
  sourceKind: kind => kind === undefined ? '未标注' : ({
    'model-note': '模型笔记',
    'search-snippet': '搜索摘要',
    'fetched-page': '已抓取页面',
    'workspace-file': '工作区文件',
  })[kind],
}

const en: ReportText = {
  title: industry => `${industry} Industry Research Report`,
  headings: { overview: 'Overview', chain: 'Industry chain', timeline: 'Policy and news', companies: 'Company cards', gaps: 'Gaps and pending items' },
  presenceSeparator: '; ',
  overview: (industry, presence) => `This report summarizes existing materials in the "${industry}" research workspace: ${presence}. Every value relies on the evidence in the source-traceability appendix; gaps are listed at the end.`,
  chainPresence: (nodes, edges) => `Chain map: ${nodes} nodes / ${edges} edges`,
  chainMissing: 'Chain map: missing',
  timelinePresence: count => `Policy/news: ${count} entries`,
  timelineMissing: 'Policy/news: none',
  cardsPresence: count => `Company cards: ${count}`,
  tier: tier => ({ upstream: 'Upstream', midstream: 'Midstream', downstream: 'Downstream' })[tier],
  noNodes: '(no nodes)',
  edge: (from, to, note) => `${from} → ${to}${note === undefined ? '' : ` (${note})`}`,
  chainRelations: edges => `Chain relations: ${edges}`,
  unitSuffix: unit => unit === '%' ? ' (%)' : (unit === undefined || unit.length === 0 ? '' : ` ${unit}`),
  chainMetricClaim: (node, key, value, unit, asOf, source) => `${node} — ${key}: ${value}${en.unitSuffix(unit)} (as of ${asOf}, source ${source})`,
  chainMetricsIntro: 'See the claims list for sourced chain metrics (each bound to evidence).',
  chainNoMetrics: 'No sourced chain metric values yet (all slots are pending).',
  chainPending: 'Pending: no industry chain map yet (run industry_map first).',
  timelineCategory: category => `Category "${category ?? 'uncategorized'}":`,
  timelineDateUnknown: 'date unknown',
  timelineClaim: (date, title, url) => `${date ?? en.timelineDateUnknown}: ${title} (source ${url})`,
  timelineParagraph: (date, title) => `${date ?? en.timelineDateUnknown} — ${title}`,
  timelineMore: (total, recent) => `(Timeline has ${total} entries; only the latest ${recent} are shown here.)`,
  timelinePending: 'Pending: no policy/news entries yet (run industry_track first).',
  companyMetricClaim: (name, key, value, unit, asOf, source) => `"${name}" — ${key}: ${value}${en.unitSuffix(unit)} (as of ${asOf}, source ${source})`,
  companyParagraph: (name, asOf, sources, figures, gaps) => `"${name}" (asOf ${asOf}): ${sources} data files, ${figures} figure candidates, ${gaps} gaps; see the card's card.md.`,
  companyPending: 'Pending: no company cards yet (run company_scan first).',
  gapsEmpty: 'No material-level gaps were found in this assembly (metric-level gaps are in the industry-chain section).',
  fallbackHeader: (industry, generatedAt, disclaimer) => `> ${disclaimer}.\n> Industry: ${industry}; generated: ${generatedAt}; engine: builtin-fallback (no independent verification engine; claims were not individually checked).`,
  appendixSources: '## Appendix: source traceability',
  sourceTableHeader: '| Evidence | Source | SHA-256 | Captured |',
  evidenceOrigin: (title, origin) => `${title} (\`${origin}\`)`,
  appendixClaims: '## Appendix: claims (builtin-fallback, unverified)',
  claimsTableHeader: '| claim | Text | Evidence | Status |',
  noClaims: 'No claims.',
  appendixSourceRegistry: '## Appendix: registered sources (sources.json)',
  sourceRegistryHeader: '| ref | Kind | Content | Origin | Snapshot | Note | SHA-256 |',
  fullText: 'Full text',
  noSources: 'No registered sources.',
  multiPerspective: '## Perspectives (bull/bear)',
  bullHeading: '### Bull (positive/support)',
  bearHeading: '### Bear (negative/risk)',
  none: '- (none)',
  evidenceSuffix: ids => ` (evidence ${ids})`,
  machineCheck: '## Machine adversarial check',
  noMachineCheck: 'No attackable points found.',
  sourceKind: kind => kind === undefined ? 'Unlabeled' : ({
    'model-note': 'Model note',
    'search-snippet': 'Search snippet',
    'fetched-page': 'Fetched page',
    'workspace-file': 'Workspace file',
  })[kind],
}

/**
 * Select the report-boilerplate table.
 * @param locale - report language.
 * @returns the localized table.
 */
export function reportText(locale: ReportLocale): ReportText {
  return locale === 'en' ? en : zh
}
