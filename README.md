# dsh-industry-research

[![npm version](https://img.shields.io/npm/v/dsh-industry-research?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-industry-research)
[![CI status](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-industry-research/ci.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-industry-research/actions/workflows/ci.yml)
[![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE)
[![npm downloads](https://img.shields.io/npm/dm/dsh-industry-research?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-industry-research)
[![dshfind downloads](https://dshfind.com/api/badge/PerryLink/dsh-industry-research?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-industry-research?ref=badge)

**把一份行业研究做成可核查的证据链——每个数字带来源与日期，每个缺口如实声明。**

面向 DeepSeek Harness 的行业与公司研究领域包：提供 5 个工作区工具、2 套中英双语方法论技能与追加式版本账本 `versions.jsonl`。任何带值的指标都必须绑定已登记的 `sourceRef`，无值槽位显式保留为缺口；仅读公开来源与工作区数据，专注研究支持。

<!-- automd:compat -->
> 兼容性：DSH `>=0.4.0-rc.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` PTC 默认模式） · Node `^24.22.3 || >=26.13.1` · 协议 `Apache-2.0` · 最近核验 `dsh-v0.4.0-rc.1`（2026-12-24）
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累计下载量：**21,983**（2026-08-19 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-08-19:2026-12-21/dsh-industry-research)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

```sh
dsh plugin --profile web add dsh-industry-research
```

![dsh-industry-research 真实工具结果卡片：DeepSeek Harness Web UI 中 industry_map 工具调用展开后的输入参数与真实输出](docs/assets/dsh-industry-research-tool-card-2026-12-13.png)

*真实截图（2026-12-13，DSH `dsh-v0.3.0-rc.1` Web UI）：基于仓内白酒 fixtures 运行 `industry_map`、`company_scan` 与 `industry_report` 的真实工具卡片渲染。仅供研究，不构成投资建议。*

*社区插件，与 DeepSeek 官方无关。唯一仓库：<https://github.com/PerryLink/dsh-industry-research>（[Gitee 镜像](https://gitee.com/perrylink/dsh-industry-research)）。*


### 装完后第一句试试

> 加载 industry-research-method 技能，先用 industry_map 构建产业链图并标注缺口，再用 industry_report 生成可核查研究报告。

## 它是什么

`dsh-industry-research` 把行业研究拆成一条可回放的流水线：先登记来源并构建产业链结构图，再跟踪公开源政策与要闻，然后扫描公司生成速览卡，最后组装成可核查报告。每个带值的指标必须带 `sourceRef`，每个缺口都是显式槽位；报告在挂载 `dsh-research-report` 时交给封存引擎，缺席时走内置降级路径并如实标注 `engine: 'builtin-fallback'`。

![dsh-industry-research 结构图：industry_map、industry_track 与 company_scan 三源汇入证据登记簿，经 industry_report 契约闸门输出至 ctx.researchReport 封存或 builtin-fallback，底部由 versions.jsonl 校验哈希](docs/assets/dsh-industry-research-flow-v5-light.svg)

*结构：三源汇流（`industry_map` / `industry_track` / `company_scan`）→ 证据登记簿（逐份 SHA-256）→ `industry_report` 契约闸门 → 双出海口（`ctx.researchReport` 封存或 `builtin-fallback`），底部 `versions.jsonl` 校验每次落盘哈希。*

## 三步上手

1. **安装**（推荐 npm 渠道，重启生效）：

   ```sh
   # npm 渠道（推荐）
   dsh plugin --profile web add dsh-industry-research
   # git 渠道（钉 commit 或最新 main）
   dsh plugin --profile web add github:PerryLink/dsh-industry-research
   ```

2. **最小配置**（默认开箱可用；仅在更改产物目录或开启离线模式时覆盖）：

   ```yaml
   - insert:
       - id: dsh-industry-research
         name: dsh-industry-research
         config:
           industryRoot: industry-research
           offline: false
   ```

3. **验证与卸载**：

   ```sh
   # macOS / Linux
   dsh --profile web --dump-config | grep dsh-industry-research
   # Windows PowerShell
   dsh --profile web --dump-config | Select-String dsh-industry-research
   # 会话内示例：加载 industry-research-method 技能，先 industry_map 建图，再 industry_track 跟踪，最后 industry_report 出报告
   # 卸载：dsh plugin --profile web remove dsh-industry-research
   ```

### 运行时开销与权限速览

| 维度 | 说明 |
|---|---|
| 挂载组件 | 5 个工具（`industry_map`、`industry_track`、`industry_source`、`company_scan`、`industry_report`）、2 个双语方法论技能、`ctx.industryResearch` 只读服务、可选 `/industry-research` 命令与 Web 工具卡片 |
| 声明权限 | `fs:workspace-write`、`network:ctx-web-only`、`session:read`、`native-code:none`；仅读写工作区内研究目录，零原生二进制 |
| 外联与遥测 | 仅经宿主 `ctx.web` 抓取公开来源与 RSS/Atom；`offline: true` 时完全离线，零遥测，详见 [PRIVACY.md](PRIVACY.md) |
| 性能与成本 | 核心计算全为本地确定性读写与 SHA-256 校验，不额外调用模型；联网预算受 `track.*` 与 `fetchTimeoutMs` 约束 |

### 从 DSH Desktop 市场安装

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。

## 核心能力

- **`industry_source`**：登记 URL（经 `ctx.web` 抓取并保存有界快照）或工作区文件到 `sources.json`，返回稳定 `S<n>` 引用供 `sourceRef` 使用。
- **`industry_map`**：构建或更新上/中/下游产业链图（`chain.json`），带值指标必带 `sourceRef`，节点 `status` 必带 `statusAsOf`，可选 `taxonomyCode` 校验国民经济行业分类；`renderSvg: true` 另写分层 `chain.svg` 并高亮瓶颈节点。
- **`industry_track`**：经 `ctx.web` 按主题检索、显式 `urls`、RSS/Atom `feeds` 与白/黑名单跟踪政策与要闻，版本化合并进 `timeline.jsonl`；支持 `background: true` 后台任务。
- **`company_scan`**：读取工作区文本/表格文件（挂载 `ctx.officeKit` 时支持 `.doc/.docx/.xls/.xlsx/.odt/.ods`；不解析 PDF），提取大纲与数字候选行并落盘 `card.json` + `card.md`，支持批量 `companies` 与 `parallel: true`。
- **`industry_report`**：汇总证据并校验 `versions.jsonl` 哈希，执行交付契约与确定性对抗/正反方（bull/bear）检查；挂载 `ctx.researchReport` 时输出封存目录与逐 claim 结论，缺席时走 `builtin-fallback` 写版本化 `report.md` + `manifest.json`。
- **双语方法论技能与扩展面**：随包提供 `industry-research-method` 与 `company-research-method`（`skills/` 与 `skills-en/`）；发出 `industry-research/*` 类型化 Cordis 事件；提供 Web 工具卡片、可选 `presets/industry-research.patch.yml` 预设、`ctx.industryResearch` 服务与 `/industry-research` 命令。

### 工具与界面

| 界面 | 类型 | 说明 |
|---|---|---|
| `industry_source` | 工具 | 登记公开 URL 或工作区文件为 `S<n>` 来源并计算 SHA-256 |
| `industry_map` | 工具 | 校验并落盘 `chain.json` / `chain.svg`，列出显式缺口与瓶颈 |
| `industry_track` | 工具 | 检索与抓取公开源/RSS，版本化合并进 `timeline.jsonl` |
| `company_scan` | 工具 | 扫描公司资料生成 `card.json` + `card.md`，支持批量与并行 |
| `industry_report` | 工具 | 校验哈希与交付契约，封存或降级输出版本化研究报告 |
| `ctx.industryResearch` | 服务 | 只读暴露 `listIndustries` / `readArtifacts` |
| `/industry-research` | 命令 | 列出已建行业产物与显式缺口（需 `ctx.commands`） |

### 示例

成功调用（`industry_map` 离线建图并自动识别缺口）：

```sh
industry_map({
  industry: "示例",
  web: false,
  chain: {
    nodes: [
      { id: "up", name: "上游原料", tier: "upstream", metrics: [{ key: "价格", value: 10, unit: "元", asOf: "2026-01-01", sourceRef: "S1" }] },
      { id: "down", name: "下游渠道", tier: "downstream", metrics: [{ key: "占比" }] }
    ],
    edges: [{ from: "up", to: "down" }]
  }
})
```

```text
节点 2 / 边 1；缺口 2 项。
缺口清单：节点「下游渠道」(down) 的指标「占比」待补（无来源数值）；产业链缺少 midstream 层节点
web 辅助未执行：调用方指定 web: false
```

失败分支（有值指标缺少 `sourceRef` 时响亮失败）：

```text
isError=true; error.message=chain 校验失败（1 项）：node "upstream-1" metric "市场规模" carries a value without a sourceRef — register the source or mark the slot 待补 (omit value)
```

### 数据布局

```text
<工作区>/<industryRoot>/
  versions.jsonl                 # 工件版本账本（SHA-256 + 时间戳 + 变更类型）
  <行业>/chain.json              # industry_map（可选 chain.svg）
  <行业>/timeline.jsonl          # industry_track
  <行业>/sources.json            # 可引用来源登记（S1、S2……）
  <行业>/reports/<ts>/           # industry_report（report.md + manifest.json）
  companies/<公司>/card.*        # company_scan
```

## 配置

静态配置写在 profile 的 `cordis.patch.yml` 中，所有项均为 Schemastery `Config` 字段，非法值在加载期响亮失败；按 `id` 覆盖会替换整行，请重述所有需要的键。

最常用键：

| 键 | 默认值 | 含义 |
|---|---|---|
| `enabled` | `true` | 总开关；`false` 不挂载任何能力 |
| `industryRoot` | `industry-research` | 产物根目录（相对会话工作区或绝对路径） |
| `fetchTimeoutMs` | `20000` | `ctx.web` 检索/抓取的单次请求超时（毫秒） |
| `timelineMaxEntries` | `500` | 每个行业 `timeline.jsonl` 的保留条数上限 |
| `sourceAllowlist` | `[]` | 跟踪来源主机白名单（空表示全部允许） |
| `sourceBlocklist` | `[]` | 跟踪来源主机黑名单（优先于白名单） |
| `offline` | `false` | 离线模式：仅使用本地工作区数据 |
| `skillsDir` | *(未设置)* | 显式 skills 根目录覆盖；缺省使用随包 `skills/` 或 `skills-en/` |
| `skillsLocale` | `zh` | 随包方法论技能语言：`zh` 或 `en` |
| `reportLocale` | `zh` | 报告固定样板语言：`zh` 或 `en` |

完整的 **17 个配置键**（含 `track.*` 与 `scan.*` 子项）与 profile patch 覆盖示例见 [docs/configuration.md](docs/configuration.md)。

## FAQ

### 数据存在哪？会不会外发？

所有产物写在会话工作区的 `<industryRoot>/` 下。插件自身不发起网络请求、不存凭据；联网仅经宿主 `ctx.web`，`offline: true` 时完全离线。付费或需登录数据源请自行导出后经 `dataFiles` 传入。

### 没挂 `ctx.web` 或 `ctx.researchReport` 会静默失效吗？

不会。缺少 `ctx.web` 时 `industry_track` 响亮失败并点名缺失能力；缺少 `ctx.researchReport` 时 `industry_report` 走 `builtin-fallback` 并如实标记 claims 为 `unverified`。缺少 `ctx.jobs` 时批量并行自动顺序降级，`background: true` 则响亮提示改用前台路径。

### 会和其他插件冲突吗？

不会。只声明 `inject = ['skills', 'tools']`，其余可选能力在调用点经 `ctx.get(...)` 探测；不注册任何 waterfall 监听器或 HTTP 路由。

### 性能开销多大？

核心逻辑均为本地确定性文件读写与 SHA-256 校验，不额外调用模型；联网仅发生在显式跟踪/抓取路径且受 `track.maxFetchesPerCall` 与 `fetchTimeoutMs` 限制。

### 能直接读 PDF 吗？

不能。支持 `.md/.txt/.csv/.tsv/.json`（挂载 `ctx.officeKit` 时支持 Word/Excel/ODF 转换）；PDF 请先转为文本或 CSV。

## 安全边界

- **工作区隔离**：行业与公司名校验为单一路径段，数据文件双侧 `resolve` 检查防止越界读取。
- **构造即溯源**：来源均带 SHA-256 哈希，无来源数值直接校验报错，损坏时间线行如实计数上报。
- **诚实降级**：缺失可选能力时响亮报错或明确标注降级产物，绝不编造结果。
- **可逆注册**：所有注册经 `ctx.effect()` / `register()` 管理，卸载干净。
- **纯研究合规**：工具描述、卡片与报告均声明「仅供研究，不构成投资建议」，数据点附带 `asOf` 与来源。

## 权限与数据

- **声明权限**：`fs:workspace-write`、`network:ctx-web-only`、`session:read`、`native-code:none`。
- **数据落盘**：仅写入工作区 `<industryRoot>/`；不存储凭据，不直接发起私有网络请求。
- **遥测**：无。不收集统计数据，也不向 PerryLink 发送任何信息，详见 [PRIVACY.md](PRIVACY.md)。

## 已知限制

- **Cordis 事件不入会话日志**：`industry-research/*` 为可观测性事件，持久事实源为工作区产物与 `versions.jsonl`。
- **报告交付为工作区文件**：版本化报告存放在工作区目录，Web 卡片通过宿主文件打开能力访问。
- **不解析 PDF**：需先转换为文本或 CSV；Office 文件转换依赖可选 `ctx.officeKit`。
- **工具文案仍以中文为主**：技能与报告样板支持 `zh`/`en`，但 tool description、工具结果渲染与来源正文保留源语言。
- **引擎路径来源标记**：`dsh-research-report` 会把内联工作区证据记为 `originUnverified`，并在结果中如实说明。
- **自动草稿为机械组装**：高质量叙述仍需模型结合证据撰写 `draft`。

## 互操作性

- **最小注入**：`inject = ['skills', 'tools']`；`ctx.web`、`ctx.researchReport`、`ctx.jobs`、`ctx.officeKit` 均在运行时经 `ctx.get(...)` 探测，`ctx.commands` 经 `ctx.inject` 可选挂载。
- **零共享监听器**：不监听 `agent/pre-step` 或 `tools/*` waterfall，无短路风险。
- **独立 skills provider**：以 `industry-research`、`includeDefaultRoots: false` 挂载，不覆盖全局 skills 根。
- **定时刷新与预设**：定时抓取交给宿主调度（见 [docs/scheduling.md](docs/scheduling.md)）；可选研究预设见 `presets/industry-research.patch.yml`。

## 兼容性

| 维度 | 状态 |
|---|---|
| Harness | DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（最近核验 `dsh-v0.4.0-rc.1`，2026-12-24；已适配 `0.4.1-alpha.1` PTC 默认模式） |
| Node | `^24.22.3 \|\| >=26.13.1`（ESM） |
| 平台 | 全平台（宿主 TypeScript + 可选 Web lazy-CJS 工具卡片） |
| 可选能力 | `ctx.web`、`ctx.researchReport`、`ctx.jobs`、`ctx.officeKit`、`ctx.commands` |

## 开发与生态

```sh
pnpm install
pnpm run typecheck && pnpm run typecheck:ci
pnpm test
pnpm run build
pnpm run verify:self-contained && pnpm run verify:artifacts
pnpm run verify:readme-sync && pnpm run verify:skills
pnpm run pack:check
```

- 镜像与分发：[Gitee 镜像](https://gitee.com/perrylink/dsh-industry-research) · [dshfind 插件页](https://dshfind.com/plugins/PerryLink/dsh-industry-research) · [DSH Market](https://dsh.market/) · `dsh1024`（[deepseek1024.com](https://deepseek1024.com)）
- 质量与文档：[OpenSSF Scorecard](https://securityscorecards.dev/viewer/?uri=github.com/PerryLink/dsh-industry-research) · [dsh-plugin-doctor](https://github.com/PerryLink/dsh-plugin-doctor#verified-徽章) · [生态实测知识库](https://perrylink.github.io/dsh-plugin-guide/)

## 家族与致谢

本项目是 [PerryLink](https://github.com/PerryLink) 维护的 DeepSeek Harness 插件家族成员，完整列表见 [docs/family.md](docs/family.md)。如果这个插件帮到了你，欢迎给仓库点个 star，也欢迎提交 issue 或 pull request。

基于 [Apache License 2.0](LICENSE) 开源。
