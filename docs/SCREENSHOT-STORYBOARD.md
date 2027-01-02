# `dsh-industry-research` 截图分镜（Screenshot Storyboard）

> 既有实拍资产 `docs/assets/dsh-industry-research-tool-card-2026-12-13.png` 与架构图 `docs/assets/dsh-industry-research-flow-v5-light.svg` 保留不动；本分镜用于后续 1440×900 市场三图补拍或复拍核对。

## 图 1：产业链图与显式缺口工具卡片（Hero）
- **目标画面**：DSH Web UI 会话页中调用 `industry_map` 后展开的工具结果卡片，展示节点/边计数、缺口清单与可选 `chain.svg` 落盘路径。
- **必含信息**：`sourceRef` 绑定要求、显式缺口列表以及「仅供研究，不构成投资建议」边界提示。
- **脱敏要求**：使用仓内 fixtures 或合成示例行业，隐藏宿主机用户名与绝对盘符路径。

## 图 2：公司速览与证据登记簿（Company Scan & Sources）
- **目标画面**：调用 `industry_source` 与 `company_scan` 后的结果卡片，展示 `S<n>` 来源 SHA-256 哈希与 `card.md` 关键指标候选行。
- **必含信息**：来源编号 `S1`/`S2`、`versions.jsonl` 追加记录提示。

## 图 3：可核查行业报告与正反方校验（Report & Contract Gate）
- **目标画面**：调用 `industry_report` 后的结果卡片，展示 `versions.jsonl` 校验状态、bull/bear 检查结论以及 `ctx.researchReport` 封存或 `builtin-fallback` 引擎标注。
- **必含信息**：报告目录路径、`manifest.json` 摘要与降级诚实声明。
