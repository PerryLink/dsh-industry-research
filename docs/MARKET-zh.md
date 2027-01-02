# 行业研究（`dsh-industry-research`）

**把一份行业与公司研究做成可核查的证据链——每个数字带来源与日期，每个缺口如实声明。**

## 解决什么问题

- **研究资料散落、数字出处难回溯**：通过 `industry_source` 将公开 URL 或工作区文件登记为带 SHA-256 的 `S<n>` 来源；`industry_map` 强制每个带值指标绑定 `sourceRef`，无值槽位保留为显式缺口。
- **政策与动态跟踪难版本化留痕**：`industry_track` 经宿主 `ctx.web` 跟踪公开源与 RSS/Atom，按白/黑名单版本化追加至 `timeline.jsonl`。
- **报告交付与证据脱节**：`industry_report` 校验 `versions.jsonl` 哈希并执行交付契约与正反方（bull/bear）检查；挂载 `dsh-research-report` 时自动封存，缺席时走 `builtin-fallback` 并如实标注。

## 核心工具、技能与界面

- `industry_source`：登记公开 URL 或工作区文件为 `S<n>` 来源并计算 SHA-256。
- `industry_map`：构建上/中/下游产业链图（`chain.json`），支持 `renderSvg: true` 输出分层 `chain.svg`。
- `industry_track`：按主题、显式 URL 与 RSS/Atom 跟踪政策与要闻，支持 `background: true`。
- `company_scan`：扫描工作区文本/表格（挂载 `ctx.officeKit` 时支持 Word/Excel/ODF）产出 `card.json` + `card.md`，支持批量与并行。
- `industry_report`：校验哈希与交付契约并输出版本化研究报告。
- 双语技能与扩展面：随包提供 `industry-research-method` 与 `company-research-method`（中/英），提供 `ctx.industryResearch`、`/industry-research` 与 Web 工具卡片。

## 快速安装

```sh
dsh plugin --profile web add dsh-industry-research
```

安装后重启 profile，对 agent 说：

> 加载 industry-research-method 技能，先用 industry_map 构建产业链图并标注缺口，再用 industry_report 生成可核查研究报告。

## 权限、安全边界与已知限制

- **纯研究合规**：所有工具描述、卡片与报告均声明「仅供研究，不构成投资建议」。
- **权限与隔离**：声明 `fs:workspace-write`、`network:ctx-web-only`、`session:read`、`native-code:none`；仅读写工作区 `<industryRoot>/`，不存凭据，零遥测，`offline: true` 完全离线。
- **已知限制**：不直接解析 PDF（需先转为文本或 CSV）；Office 文件转换依赖可选 `ctx.officeKit`；高质量报告叙述仍需模型基于已登记证据撰写 `draft`。
