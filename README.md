<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-industry-research/main/docs/assets/dsh-industry-research-tool-card-2026-12-13.png" width="100%" alt="dsh-industry-research 真实工具结果卡片：DeepSeek Harness Web UI 中 industry_map 工具调用展开后的输入参数与真实输出">

<sub>真实工具结果卡片：`industry_map` 用仓库自带的白酒 fixtures 建出 4 节点 / 3 边的产业链图，如实声明「高粱亩产」「经销渠道占比」两处缺口并标出 1 个漏斗型瓶颈；同一轮还真实调用了 `company_scan`（样例酒业速览卡，6 条数字候选行）与 `industry_report`（builtin-fallback 报告，claims 全部标 unverified）。仅供研究，不构成投资建议。</sub>

# dsh-industry-research

当前版本 `0.3.41`。

**把一份行业研究做成可核查的证据链——每个数字带来源与日期，每个缺口如实声明。**

面向 DeepSeek Harness 的行业/公司研究领域包：四个工作区工具 + 两个方法论技能，只读公开源，只做研究支持。

最近一次核验：DeepSeek Harness `dsh-v0.3.0-rc.4`（2026-12-18）。

[安装](#三步上手) · [配置](#配置) · [FAQ](#faq) · [简体中文](README.md) · [English](README-en.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE)
[![DSH](https://img.shields.io/badge/DSH-%E2%89%A50.2.2--0%20%3C0.4.0--0-4B67B4?style=flat-square&labelColor=2B3245)](#兼容性)
[![npm](https://img.shields.io/npm/v/dsh-industry-research?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-industry-research)
[![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-industry-research/ci.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-industry-research/actions/workflows/ci.yml)
[![Node](https://img.shields.io/badge/node-%5E24.22.3%20%7C%7C%20%3E%3D26.13.1-339933?style=flat-square&labelColor=2B3245)](#兼容性)

[![Stars](https://img.shields.io/github/stars/PerryLink/dsh-industry-research?style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-industry-research/stargazers)
[![npm downloads](https://img.shields.io/npm/dm/dsh-industry-research?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-industry-research)
[![dshfind](https://dshfind.com/api/badge/PerryLink/dsh-industry-research?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-industry-research?ref=badge)
[![OpenSSF Scorecard](https://api.securityscorecards.dev/projects/github.com/PerryLink/dsh-industry-research/badge)](https://securityscorecards.dev/viewer/?uri=github.com/PerryLink/dsh-industry-research)
[![DSH Market](https://img.shields.io/badge/DSH_Market-listed-4B67B4?style=flat-square&labelColor=2B3245)](https://dsh.market/)
[![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-industry-research)

```sh
dsh plugin --profile <name> add dsh-industry-research
```

</div>

<sub>社区插件，与 DeepSeek 官方无关。唯一仓库：<https://github.com/PerryLink/dsh-industry-research>（Gitee 为镜像）。</sub>

## 它是什么

README 的 hero 已换成**真实工具结果截图** `docs/assets/dsh-industry-research-tool-card-2026-12-13.png`：工具的真实输出经 `make-session.mjs` 构造成宿主编校验通过的 v4 会话 fixture，再由隔离 `DSH_HOME` 中的 DSH v0.3.0-rc.1 Web UI 渲染并用 Playwright 截图（2026-12-13；本仓无 `samples/quickstart`，输入是按工具 schema/README 构造的最小合法输入，spec 中标注 `input_constructed: true`；采集管线见 [`00-live/fleet-2026-12-13/assets/toolview-capture/README.md`](https://github.com/PerryLink/deepseek-community-hub/blob/main/00-live/fleet-2026-12-13/assets/toolview-capture/README.md)）。程序生成的旧 hero、流程图与演示图保留在 `docs/assets/` 供外链使用。

![dsh-industry-research 终端输出示意渲染](https://raw.githubusercontent.com/PerryLink/dsh-industry-research/main/docs/assets/dsh-industry-research-demo.gif)

*示意动图（Illustrative mockup）：由本仓库真实命令输出渲染的示意帧，不是真实截图。*

`dsh-industry-research` 把行业研究拆成一条可回放的流水线：先建产业链结构图，再跟踪公开源政策与要闻，然后扫描公司出速览卡，最后组装成可核查报告。每个带值的指标必须带 `sourceRef`，每个缺口是显式槽位而不是编造的数字；报告要么交给封存引擎，要么走内置降级路径并如实标注。它只做研究支持：不接交易、不预测价格、不使用付费或需登录的数据源。

**研究与投研工作流。** 分析师不必写代码：直接用自然语言问某个行业的规模、增速与集中度，模型负责建产业链图、扫描公开源，随后检查显式缺口与带来源的报告；同一批证据可交给 `dsh-research-report` 封存成任何可复核的报告。付费或需登录的数据源不在范围内；本插件不交易、不预测价格。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-industry-research/main/docs/assets/dsh-industry-research-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-industry-research/main/docs/assets/dsh-industry-research-flow-v5-light.svg" width="100%" alt="dsh-industry-research 结构图：三源汇流——左侧 industry_map（chain.json + sources.json + 可选 chain.svg）、industry_track（timeline.jsonl）、company_scan（card.json + card.md）分别汇入证据登记簿（E-chain / E-timeline / E-company-&lt;slug&gt;，逐份 sha256）；industry_report 契约闸门校验区块与段落、来源与日期（sourceRef / statusAsOf / card asOf）、占位符残留与 claims→evidenceIds，并跑确定性对抗检查与可选的确定性审阅/正反方笔记；右侧双出海口：ctx.researchReport 封存（sealHash + 逐 claim 结论）或 builtin-fallback（reports/&lt;ts&gt;/report.md + manifest.json，claims unverified）；底部 versions.jsonl 账本带记录 map/track/source/scan/report 的每次落盘，读取时校验哈希、不一致即响亮失败；虚线表示 ctx.web / ctx.jobs 等运行时查找的可选缝隙">
</picture>

## 三步上手

1. **安装**（二选一，两条渠道都会把 bundle 行装入 profile 的 `dsh.profile.bundles` 栈，重启生效）：

   ```sh
   # git 通道（钉 commit；首次 add 会在 profile 的 pnpm-workspace.yaml 写入 allowBuilds 条目）
   dsh plugin --profile demo add "github:PerryLink/dsh-industry-research#<sha>"
   # npm 通道
   dsh plugin --profile demo add dsh-industry-research
   ```

2. **最小配置**（默认即可用；只有要改产物目录或离线时才需要覆盖）：

   ```yaml
   - insert:
       - id: dsh-industry-research
         name: dsh-industry-research
         config:
           industryRoot: industry-research
           offline: false
   ```

3. **验证已生效**：

   ```sh
   dsh --profile demo --dump-config | grep dsh-industry-research
   ```

   然后在会话里按顺序调用工具：

   ```
   加载 industry-research-method 技能，然后研究白酒行业：
   先 industry_map 建产业链图，再 industry_track 跟踪政策，最后 industry_report 出报告。
   ```

**卸载**：`dsh plugin --profile demo remove dsh-industry-research`（或从 profile patch 删掉该行）。

<details>
<summary>从 DSH Desktop 市场安装</summary>

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。

</details>

## 核心能力

- **`industry_source`** —— 明确登记一条 URL（经 `ctx.web` 抓取并保存有界快照）或工作区文件到 `sources.json`，返回稳定的 `S<n>` 引用，供 `sourceRef` / `metrics.source` 使用；`fetched-page` 来源类型由此启用。
- **`industry_map`** —— 构建或更新产业链结构图（`chain.json`）：上/中/下游节点、边与指标槽位。带 `value` 的指标必须带 `sourceRef`；无值槽位即显式缺口。节点 `status` 断言必须带 `statusAsOf`，可选 `taxonomyCode` 必须命中内置国民经济行业分类大类表。`renderSvg: true` 时另写确定性的、按层级分层的 `chain.svg` 网络图并高亮漏斗/枢纽瓶颈。`depth` 调节 web 辅助规模。种子笔记/文件与可选 `ctx.web` 摘要登记为可引用来源（`S1`、`S2`……）。
- **`industry_track`** —— 经官方 `ctx.web` 缝隙跟踪公开源政策/要闻：按主题检索、显式 `urls`、RSS/Atom `feeds`、来源主机白/黑名单、`since` 过滤、预算内快照抓取（SHA-256 哈希与快照存储），按 URL 版本化合并进 `timeline.jsonl`。同 URL 内容变化会追加新版本；抓取失败不会覆盖已有快照证据。条目可带经校验的 `evidenceCategory`；`depth` 调节预算。`background: true` 且有可用 jobs controller 时启动后台 job 并立即返回 job id。web 能力不可达时响亮失败。
- **`company_scan`** —— 以工作区数据文件生成公司速览卡（`card.json` + `card.md`）：SHA-256 哈希、Markdown 大纲、数字候选行（每个数字可标注文件与行号），另可选 `ctx.web` 引用补充。卡片带上市状态（含 `statusAsOf`）、格式校验的 `ticker`、可选 `industries` 标签与带来源的价格/估值指标（各带 `source` + `asOf`）。批量模式（`companies`）隔离单个坏公司、不中断整批；`depth` 调节 web 补充规模。挂载 `ctx.officeKit` 时 `.doc/.docx/.xls/.xlsx/.odt/.ods` 先转 txt/csv；PDF 仍不解析。
- **`industry_report`** —— 汇总结构图、时间线与公司卡产出可核查报告。产出前跑确定性交付契约校验（区块、状态/价格断言、占位符残留；不通过即响亮失败，绝不交付半成品）。时间线条目按 `evidenceCategory` 分组。确定性正反方（bull/bear）合成把「有来源且带日期的数值」列为多方、「缺口与数据质量发现」列为空方，嵌入报告多视角小节，并由确定性笔记 job 写回 `perspectives-note.md` 入账本。挂载 `ctx.researchReport` 引擎时证据/章节/claims 提交其 `assemble` 封存并回传逐 claim 结论；缺席时内置降级路径写入版本化 `reports/<YYYYMMDD-HHmmss>/report.md` + `manifest.json`（含 SHA-256 来源回溯表），并如实标注 `engine: 'builtin-fallback'`。
- **产物版本账本** —— `industry_map` / `industry_track` / `industry_source` / `company_scan` / `industry_report` 落盘的 `timeline.jsonl`、`sources.json`、种子笔记、快照、卡片与报告都会向 `versions.jsonl` 追加记录；读取时校验哈希，不一致即响亮失败。
- **两个方法论技能（中/英双版本）** —— `industry-research-method` 与 `company-research-method` 随包提供 `skills/`（中文）与 `skills-en/`（英文）；`skillsLocale` 选择随包版本（显式 `skillsDir` 仍优先）。
- **类型化 Cordis 事件** —— 每份产物落盘后发出 `industry-research/map`、`industry-research/track`、`industry-research/source`、`industry-research/report`。
- **Web 工具卡片** —— Web 客户端加载包的 `dsh.client` 半后，五个工具会从持久 `presentationMeta` 渲染自定义卡片（产业链图、时间线、公司指标、报告 verdict、来源快照）。
- **可选研究 preset** —— `presets/industry-research.patch.yml` 是可选手动 patch：禁用宿主行并把本包装进专属 Agent preset；默认不启用。
- **只读服务与命令** —— `ctx.industryResearch` 暴露 `listIndustries` / `readArtifacts`；`/industry-research [filter]` 在命令服务存在时列出产物与缺口。

两个方法论技能经标准 `skill` 工具按需加载（`加载 industry-research-method 技能`）。

### 工具面

#### `industry_map({ industry, seed?, seedFiles?, web?, chain?, renderSvg?, depth? })`

带 `chain` 调用：校验（悬空边、无来源数值、非法 tier、重复 id、status/statusAsOf、未知 `taxonomyCode`——带完整问题清单响亮失败）并落盘 `chain.json`，随后列出显式缺口槽位与瓶颈节点。不带 `chain` 调用：返回当前图、已登记来源与可选 `ctx.web` 产业链结构摘要，供模型迭代。`renderSvg: true` 时另写确定性的 `chain.svg`。`depth`（quick/standard/comprehensive）调节 web 辅助检索规模。返回与上次 `research-state.json` 相比的 `delta` 摘要。发出 `industry-research/map` 事件。

#### `industry_track({ industry, topics?, urls?, feeds?, since?, depth?, evidenceCategory?, background? })`

经 `ctx.web` 逐主题检索（`topics: []` 可关闭），加入显式 `urls`，解析 RSS/Atom `feeds`，按白/黑名单与 `since` 过滤，在调用预算内抓取页面快照，保存有界正文到 `snapshots/`，把每个候选登记为 `sources.json` 来源（`fetched-page` 或明确标注的 `search-snippet`），再合并进 `timeline.jsonl`。同 URL 内容变化追加新版本。`depth` 调节预算；`evidenceCategory` 为本批条目打分类标签。`fetchFailed` 与 `searchTruncated` 如实报告抓取失败/检索截断。`background: true`（需要 `ctx.jobs` 与可用 controller）立即返回 job id，同一前台路径在 job 内运行，结果用 `job_output` 读取。发出 `industry-research/track` 事件。

#### `industry_source({ industry, url? | file?, title? })`

把一个 URL 或工作区文件登记进该行业的 `sources.json`，返回 `S<n>` 引用与 SHA-256/字节数。URL 经 `ctx.web` 抓取并保存有界快照（`fetched-page`）；文件登记为 `workspace-file`。超过上限或提供方截断的正文如实记录，不冒充整页。URL 在 `ctx.web` 缺失/offline 时响亮失败。发出 `industry-research/source` 事件。

#### `company_scan({ name | companies, dataFiles?, web?, status?, statusAsOf?, ticker?, metrics?, depth?, parallel? })`

读取工作区数据文件（`.md/.txt/.csv/.tsv/.json`；挂载 `ctx.officeKit` 时还包括 `.doc/.docx/.xls/.xlsx/.odt/.ods`，先转 txt/csv；PDF 不解析），计算哈希，提取 Markdown 大纲与数字候选行，可选附加 `ctx.web` 引用，落盘速览卡。`status` 必须带非未来 `statusAsOf`；`ticker` 必须匹配内置格式（除非 `scan.strictTicker: false`）；每条 `metrics` 数值必须带 `source` + `asOf`。`companies`（批量）单公司失败不中断整批；`parallel: true` 且 `ctx.jobs` 有可用 controller 时按公司 fan-out 为独立 job；否则回退顺序路径并在 `degraded` 注明原因。未采纳文件带原因返回；卡片无法确立的内容一律写入显式缺口。

#### `industry_report({ industry, sections?, companies?, draft? })`

组装证据（`E-chain`、`E-timeline`、`E-company-<slug>`），读取时对照 `versions.jsonl` 校验哈希（不一致响亮失败），或校验你提供的 `draft`（章节 + claims；每条 claim 的 `evidenceIds` 必须引用已登记证据），或机械自动生成草稿（有来源的链指标、公司卡指标与近期时间线条目生成 claims，按 `evidenceCategory` 分组）。产出前跑确定性交付契约校验（缺区块/占位符/无来源或无日期断言即响亮失败）。确定性对抗机器检查始终执行；挂载 `ctx.jobs` 且有 controller 时启动确定性审阅笔记 job 写回 `red-review-note.md`（否则 `review: skipped(...)`）。确定性正反方（bull/bear）合成嵌入报告多视角小节，并由同一路径写回 `perspectives-note.md`。这些是确定性笔记 job，不是模型审阅。引擎路径：封存目录 + `sealHash` + 逐 claim 结论。降级路径：版本化 Markdown + manifest，claims 如实标记 `unverified`。发出 `industry-research/report` 事件。

### 示例

以下为插件真实入口；安装后调用一个即可。

**详细示例** —— 命令 `industry_map`，输入：

~~~sh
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
~~~

输出：

~~~text
行业「示例」产业链图：已校验并写入 /tmp/dsh-industry-research-test-Pxf1l8/industry-research/示例/chain.json
节点 2 / 边 1；缺口 2 项。
与上次相比：新增源 0，移除源 0，未变化证据 0。
缺口清单：节点「下游渠道」(down) 的指标「占比」待补（无来源数值）；产业链缺少 midstream 层节点
web 辅助未执行：调用方指定 web: false
~~~

*Observed from `README.md:151-153; test/map.spec.ts:44-51; src/tools/map.ts:157-163; src/chain.ts:177-194`*

**失败分支** —— 输入：

~~~text
{"industry":"白酒","web":false,"chain":{"industry":"白酒","nodes":[{"id":"upstream-1","name":"高粱种植","tier":"upstream","metrics":[{"key":"市场规模","value":120,"unit":"亿元"}]}],"edges":[]}}
~~~

输出：

~~~text
isError=true; error.message=chain 校验失败（1 项）：node "upstream-1" metric "市场规模" carries a value without a sourceRef — register the source or mark the slot 待补 (omit value)
~~~

*Observed from `plugins/dsh-industry-research/src/chain.ts:158-159 (rule); plugins/dsh-industry-research/src/tools/map.ts:232-234 (throw); plugins/dsh-industry-research/README.md:179 (unsourced values fail loud); exercised through plugins/dsh-industry-research/test/harness.ts`*

**简短示例**：`industry_track` · `company_scan` · `industry_report`

### 数据布局

```
<工作区>/<industryRoot>/versions.jsonl              工件版本清单（SHA-256 + 时间戳 + 变更类型）
<工作区>/<industryRoot>/<行业>/research-state.json  研究状态记忆
<工作区>/<industryRoot>/<行业>/chain.json           industry_map
<工作区>/<industryRoot>/<行业>/chain.svg            industry_map（renderSvg: true）
<工作区>/<industryRoot>/<行业>/timeline.jsonl       industry_track
<工作区>/<industryRoot>/<行业>/sources.json         可引用来源登记（S1、S2……）
<工作区>/<industryRoot>/<行业>/notes/               种子笔记
<工作区>/<industryRoot>/<行业>/red-review-note.md   industry_report（确定性审阅笔记，需 jobs 与 controller）
<工作区>/<industryRoot>/<行业>/perspectives-note.md industry_report（正反方辩论，需 jobs）
<工作区>/<industryRoot>/<行业>/reports/<ts>/        industry_report（report.md + manifest.json）
<工作区>/<industryRoot>/companies/<公司>/card.*     company_scan
```

## 配置

全部可调项均为 Schemastery `Config` 字段（可从 cordis.yml 覆盖）；非法值在加载期响亮失败。按 id 覆盖会替换整行——请重述所有需要的键。`cordis.patch.yml` 逐键内联注释。

最常用键：

| 键 | 默认值 | 含义 |
|---|---|---|
| `enabled` | `true` | 总开关；`false` 不挂载任何能力。 |
| `industryRoot` | `industry-research` | 产物根目录（相对会话工作区，或绝对路径）。 |
| `fetchTimeoutMs` | `20000` | `ctx.web` 检索/抓取的单次请求超时（毫秒）。 |
| `timelineMaxEntries` | `500` | 每个行业 `timeline.jsonl` 的保留条数（最旧先弃）。 |
| `sourceAllowlist` | `[]` | 跟踪来源主机白名单（空 = 全部允许）。 |
| `sourceBlocklist` | `[]` | 跟踪来源主机黑名单（优先于白名单）。 |
| `offline` | `false` | 离线模式：不触网，只用本地工作区数据。 |
| `skillsDir` | _(未设置)_ | 显式 skills 根目录覆盖；缺省用随包 `skills/` 或 `skills-en/`。 |
| `skillsLocale` | `zh` | 随包方法论技能的语言：`zh` 或 `en`。 |
| `reportLocale` | `zh` | 报告固定样板（标题、章节、附录、免责声明）的语言：`zh` 或 `en`。 |

<details>
<summary>完整配置表（17 个键）</summary>

| 键 | 默认值 | 含义 |
|---|---|---|
| `enabled` | `true` | 总开关；`false` 不挂载任何能力。 |
| `industryRoot` | `industry-research` | 产物根目录（相对会话工作区，或绝对路径）。 |
| `fetchTimeoutMs` | `20000` | `ctx.web` 检索/抓取的单次请求超时（毫秒）。 |
| `timelineMaxEntries` | `500` | 每个行业 `timeline.jsonl` 的保留条数（最旧先弃）。 |
| `sourceAllowlist` | `[]` | 跟踪来源主机白名单（空 = 全部允许）。 |
| `sourceBlocklist` | `[]` | 跟踪来源主机黑名单（优先于白名单）。 |
| `offline` | `false` | 离线模式：不触网，只用本地工作区数据。 |
| `skillsDir` | _(未设置)_ | 显式 skills 根目录覆盖；缺省用随包 `skills/` 或 `skills-en/`。 |
| `skillsLocale` | `zh` | 随包方法论技能的语言：`zh` 或 `en`。 |
| `reportLocale` | `zh` | 报告固定样板（标题、章节、附录、免责声明）的语言：`zh` 或 `en`。 |
| `track.maxResultsPerTopic` | `10` | 每个主题的 `web_search` maxResults。 |
| `track.maxFetchesPerCall` | `10` | 每次 `industry_track` 调用的快照抓取预算。 |
| `track.storeSnapshots` | `true` | 把抓取到的页面正文保存为有界快照。 |
| `track.maxSnapshotBytes` | `1000000` | 单个快照的最大字节数；超过时只保留哈希。 |
| `scan.maxFileBytes` | `1048576` | 公司数据文件的单文件读取上限（字节）。 |
| `scan.maxFigureCandidates` | `100` | 每次公司扫描的数字候选行预算。 |
| `scan.strictTicker` | `true` | 公司卡 ticker 必须匹配内置格式（A 股 6 位数字、美股 1–5 字母、港股 1–5 数字）；`false` 豁免格式校验。 |

</details>

profile patch 覆盖示例：

```yaml
- insert:
    - id: dsh-industry-research
      name: dsh-industry-research
      config:
        industryRoot: industry-research
        offline: false
        track:
          maxFetchesPerCall: 5
        scan:
          strictTicker: false
```

## FAQ

<details>
<summary>数据存在哪？会不会传出去？</summary>

产物全部写在会话工作区的 `<industryRoot>/` 下（默认 `industry-research/`）：`chain.json`、`timeline.jsonl`、`sources.json`、`reports/<ts>/`、公司卡与 `versions.jsonl` 版本账本。插件自身不发起网络请求、不存凭据；一切检索经 `ctx.web`，provider 选择与超时由部署方与你的配置决定。付费或需登录的数据源不在范围内——请自行导出后作为 `dataFiles` 传入。

</details>

<details>
<summary>没挂 `ctx.web` 或 `ctx.researchReport` 会怎样？会静默失效吗？</summary>

不会静默。缺少 `ctx.web` 时 `industry_track` 响亮失败并点名缺失能力；缺少 `ctx.researchReport` 时 `industry_report` 走内置降级路径，写版本化 `report.md` + `manifest.json` 并如实标注 `engine: 'builtin-fallback'`，claims 标记 `unverified`。`ctx.jobs` 对批量和报告路径可选：注册表或 controller 缺失时 `parallel: true` 顺序降级，确定性审阅/正反方笔记记为 `skipped` 并写明原因；但 `industry_track` 的 `background: true` 在无 controller 时会响亮失败，改用默认前台路径。

</details>

<details>
<summary>会和其他插件冲突吗？</summary>

不会。只注入 `skills` 与 `tools`；可选服务（`ctx.web`、`ctx.researchReport`、`ctx.jobs`、`ctx.officeKit`、`ctx.commands`）在使用点查找（命令经 `ctx.inject`），缺兄弟插件时不会把插件树停在 PENDING。Web 端只为自己的五个工具名注册 keyed 工具视图和一个 locale 命名空间，不注册 waterfall 监听器或 `webServer` 路由。逐条依据见「互操作性」。

</details>

<details>
<summary>性能开销多大？</summary>

全是本地确定性计算：读写 Markdown/JSON、算 SHA-256、校验结构，不调用模型。联网只发生在 `industry_track` / `industry_source`（以及 `industry_map` / `company_scan` 的 web 辅助）里，且被 `track.maxFetchesPerCall`、`track.maxResultsPerTopic` 与 `fetchTimeoutMs` 限定；默认前台，`background: true` 在有 controller 时把这些预算放进后台 job。`offline: true` 可完全关掉联网。

</details>

<details>
<summary>能直接读 PDF 吗？</summary>

不能。它读取文本格式（`.md/.txt/.csv/.tsv/.json`），并在挂载 `ctx.officeKit` 时先把 `.doc/.docx/.xls/.xlsx/.odt/.ods` 转成文本/CSV；PDF 仍不解析，请先转成文本/CSV。

</details>

## 安全边界

- **工作区隔离** —— 行业/公司名校验为单一路径段；数据文件对照会话 cwd 做包含性检查（双侧 resolve）。
- **构造即溯源** —— 来源带 SHA-256 哈希；无来源数字即校验错误；损坏时间线行跳过且计数如实上报，绝不静默。
- **诚实降级** —— 缺少 `ctx.web` / `ctx.researchReport` 时响亮失败或产出如实标注的降级产物，绝不静默编造。
- **可逆注册** —— 一切贡献经 `ctx.effect()` / `ctx.on()` / `register()`。
- **纯研究合规** —— 工具描述、卡片与报告均带「仅供研究，不构成投资建议」；数据点带 asOf 与来源。

## 已知限制

- **Cordis 事件而非会话日志事件** —— `industry-research/*` 事件是类型化 Cordis 可观测性事件，绝不追加进会话日志；持久记录是工作区产物本身；模型可见的工具结果走持久 `tool/result` 会话事件。
- **报告仍是工作区文件** —— 0.3 附件存储已支持通用文件，但报告交付仍保持版本化工作区文件并由路径引用；Web 卡片可通过宿主的文件打开能力打开。
- **PDF 不解析** —— Word/Excel 需要可选 `ctx.officeKit`；PDF 仍需先转文本/CSV。
- **工具描述与工具结果渲染仍为中文** —— 两套技能随包、报告固定样板跟随 `reportLocale`、Web 卡片已本地化；tool description、工具结果渲染、对抗检查发现、正反方观点与来源数据仍保留源语言。
- **引擎路径的来源标记** —— `dsh-research-report` 会把内联工作区证据记为 `originUnverified`（字节不可变，但 origin 由调用方断言）；报告结果会带这条说明。
- **自动草稿是机械组装** —— 它把有来源的链/公司数值与近期时间线条目生成 claims；叙述质量来自模型撰写的 `draft`。

## 互操作性

本插件只消费公开缝隙，不接管任何共享资源：

- **只注入两个服务** —— `inject = ['skills', 'tools']`；`ctx.web`、`ctx.researchReport`、`ctx.jobs`、`ctx.officeKit` 都是执行期 `ctx.get(...)` 结构查找（带形状守卫）；`ctx.commands` 经 `ctx.inject` 附加，缺任何一个都不会让插件停在 PENDING。
- **不注册监听器** —— 没有任何 waterfall 监听器，也不监听 `agent/pre-step`、`tools/post-execute` 等共享事件，因此不存在短路或饿死其他插件的可能。
- **不抢共享命名** —— 只注册自己的五个工具名、`tool.call.toolview` 下的 keyed 工具视图、一个 `industry-research` locale 命名空间、可选 `/industry-research` 命令与只读 `ctx.industryResearch` 服务；不占裸名、不覆盖既有行。
- **skills 走独立 provider** —— 以 `industry-research` 为名、`includeDefaultRoots: false` 挂载，选择 `skills/` 或 `skills-en/` 版本，不接管也不替换全局 skills 根；`skillsDir` 非法时加载期响亮失败。
- **patch 只 insert 自己** —— 组合包 patch 只插入自己那一行，从不覆写内置行的 `config`。
- **与 `dsh-research-report` 的契约在类型侧** —— `AssembleReportRequest` 等以 type-only devDependency 引入、构建时擦除，运行时只经 `ctx.get('researchReport')` 查找；未挂载时走内置降级，绝不静默编造封存结果。
- **与 `dsh-base`** —— `ctx.web` 由 base bundle 组合；缺失时 `industry_track` 响亮失败并给出挂载指引。可选 Office 桥需要 profile 挂载 `ctx.officeKit`；插件客户端面需要 Web profile。
- **定时刷新交给宿主调度** —— 插件不注册定时器；用宿主的 schedule 能力运行一个提示词，调用带显式 `urls`/`feeds` 的 `industry_track`。见 [docs/scheduling.md](docs/scheduling.md)。
- **持续体检** —— `.github/workflows/plugin-doctor.yml` 跑插件体检；结论以工作流输出为准。
- **可选 preset 是 patch，不是 bundle 行** —— 应用 `presets/industry-research.patch.yml` 会禁用宿主行并在新 preset 内挂载本包；它镜像 DSH 0.3.0-rc.3 的 standard preset 子插件列表，升级宿主时需复核。

## 权限与数据

`dsh-industry-research` 只消费公开缝隙：`ctx.tools`、`ctx.skills`，以及可选查找的 `ctx.web` 与 `ctx.researchReport`。本插件自身不发起任何网络访问（一切检索经 `ctx.web`，provider 选择与超时由部署方与你的配置决定），不存凭据，只在会话工作区的 `industryRoot` 下写文件。只使用公开源；付费或需登录的数据源不在范围内——请自行导出后作为 `dataFiles` 传入。

- **遥测**：无。本插件不含分析统计、没有托管账户，也不向 PerryLink 发送任何数据（见 [PRIVACY.md](PRIVACY.md)）。

## 兼容性

| 维度 | 状态 |
|---|---|
| Harness | DeepSeek Harness `dsh-v0.3.0-rc.4`（最近核验 2026-12-18）；`engines.dsh`：`>=0.2.2-0 <0.4.0-0`；DSH peer 包范围见 `package.json`。 |
| Node | `^24.22.3 \|\| >=26.13.1`，仅 ESM（`"type": "module"`）。 |
| Peer 依赖 | `@deepseek-ai/cordis ^4.0.5-alpha.1 || ~4.2.0-alpha.3`、`@deepseek-ai/schemastery ^3.18.5-alpha.1 || ~3.20.0-alpha.3`，以及 `@deepseek-ai/dsh-tools`、`@deepseek-ai/dsh-skill`、`@deepseek-ai/dsh-skill-filesystem`（peer 范围 `>=0.1.2-rc.1 <0.2.0 \|\| >=0.1.5-alpha.1 <0.2.0 \|\| >=0.1.6-0 <0.2.0 \|\| >=0.1.7-0 <0.2.0 \|\| >=0.2.0-0 <0.4.0-0 \|\| >=0.2.1-0 <0.4.0-0 \|\| >=0.2.2-0 <0.4.0-0 \|\| >=0.2.3-0 <0.4.0-0 \|\| >=0.3.0-0 <0.4.0-0`，官方 `dsh-base` bundle 均已组合）。 |
| 平台 | 任何 DSH 可运行处；主机端为 TypeScript，可选 Web 端为 lazy-CJS 卡片 bundle。 |
| 可选能力 | 执行时查找：`ctx.web`（公开源检索）、`ctx.researchReport`（兄弟 `dsh-research-report` 封存引擎）、`ctx.jobs`（后台 job 需要 controller）、`ctx.officeKit`（Word/Excel 转换）、`ctx.commands`（经 `ctx.inject` 附加，用于 `/industry-research`）。 |

## 生态与质量

- [Gitee 镜像](https://gitee.com/perrylink/dsh-industry-research)（同步镜像，以 GitHub 为准）
- [dshfind 插件页](https://dshfind.com/plugins/PerryLink/dsh-industry-research)（安装量与排名）
- [OpenSSF Scorecard 报告](https://securityscorecards.dev/viewer/?uri=github.com/PerryLink/dsh-industry-research)（由 [.github/workflows/scorecard.yml](.github/workflows/scorecard.yml) 驱动）
- [dsh-plugin-doctor 验证报告](https://github.com/PerryLink/dsh-plugin-doctor#verified-徽章)
- [DSH Market](https://dsh.market/)（已上架）
- **1024 商店渠道**：先 `npm i -g dsh1024`，再 `dsh1024 plugin --profile web add dsh-industry-research`（计入 [deepseek1024.com](https://deepseek1024.com) 安装排行）
- [生态实测知识库](https://perrylink.github.io/dsh-plugin-guide/)（实测数据，不是营销）：插件开发指南 · 选型实测数据 · 维护取舍判据

## 开发

```sh
pnpm install
pnpm run typecheck && pnpm run typecheck:ci     # 已发布 peer 面 + 清空 skipLibCheck 的发布线面
pnpm test                                       # vitest
pnpm run build                                  # scripts/prepare.mjs → lib/
pnpm run verify:self-contained && pnpm run verify:artifacts
pnpm run verify:readme-sync                     # 五语 README 结构与配置键一致性
pnpm run verify:skills                          # skills frontmatter 门禁
pnpm run pack:check
```

配图由 [`scripts/gen-readme-assets.py`](scripts/gen-readme-assets.py) 程序化生成（Python + Pillow），可重复执行：`python scripts/gen-readme-assets.py`。深浅两版 SVG 都在 `docs/assets/`，图内只放命令与产物 token，五语共用。

| 路径 | 内容 |
|---|---|
| `src/` | 函数式插件入口（`index.ts`）、`config.ts`、五个工具、presentation 投影、可选 service/command/Office 桥与纯数据模型 |
| `skills/`, `skills-en/` | 两个方法论技能的中文与英文版（`SKILL.md` 包） |
| `cordis.patch.yml` | bundle 行声明，逐键内联注释 |
| `test/` | vitest 套件（真实 Context / ToolRuntime / SkillRegistry / WebRuntime） |
| `fixtures/` | 白酒行业教学样例（虚构，明确标注） |
| `scripts/` | 构建与门禁：`prepare.mjs`、`verify-*`、`check-readme-sync.mjs`、`check-skills.mjs` |
| `docs/assets/` | README 配图（本脚本生成） |
| `.github/workflows/` | CI、compat、plugin-doctor、release、scorecard |

Topics：`dsh`、`dsh-plugin`、`deepseek-harness`、`cordis`、`industry-research`、`company-research`、`research`、`report`

## 家族与致谢

本项目是 [PerryLink](https://github.com/PerryLink) 维护的 DeepSeek Harness 插件家族成员（全部 Apache-2.0）。如果这个插件帮到了你，**给个 star**——它不解锁任何功能，但会让下一个人更容易找到它。

- 初始设计与实现：`dsh-v0.2.2-rc.4`（2026-11-18）；`dsh-industry-research` 开发会话（DeepSeek Harness）。
- 欢迎外部贡献——提交 issue 或 pull request。

<details>
<summary>展开全部插件</summary>

| 插件 | 状态 |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 已退役 — 见仓库 README |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-drill-script-check](https://github.com/PerryLink/dsh-drill-script-check)** |  |
| **[dsh-eia-guide-check](https://github.com/PerryLink/dsh-eia-guide-check)** |  |
| **[dsh-emergency-plan](https://github.com/PerryLink/dsh-emergency-plan)** |  |
| **[dsh-essay-rubric-check](https://github.com/PerryLink/dsh-essay-rubric-check)** |  |
| **[dsh-evidence-check](https://github.com/PerryLink/dsh-evidence-check)** |  |
| **[dsh-export-ctl-check](https://github.com/PerryLink/dsh-export-ctl-check)** |  |
| **[dsh-fast](https://github.com/PerryLink/dsh-fast)** |  |
| **[dsh-fmea-table-check](https://github.com/PerryLink/dsh-fmea-table-check)** |  |
| **[dsh-forecast-penalty](https://github.com/PerryLink/dsh-forecast-penalty)** |  |
| **[dsh-fund-research](https://github.com/PerryLink/dsh-fund-research)** |  |
| **[dsh-github-bot](https://github.com/PerryLink/dsh-github-bot)** |  |
| **[dsh-gongwen-flow-check](https://github.com/PerryLink/dsh-gongwen-flow-check)** |  |
| **[dsh-gongwen-word-check](https://github.com/PerryLink/dsh-gongwen-word-check)** |  |
| **[dsh-guard-plan-qc](https://github.com/PerryLink/dsh-guard-plan-qc)** |  |
| **[dsh-hazchem-check](https://github.com/PerryLink/dsh-hazchem-check)** |  |
| **[dsh-hazplan-check](https://github.com/PerryLink/dsh-hazplan-check)** |  |
| **[dsh-hidden-risk-map](https://github.com/PerryLink/dsh-hidden-risk-map)** |  |
| **[dsh-hs-classify](https://github.com/PerryLink/dsh-hs-classify)** |  |
| **[dsh-icd-rule-check](https://github.com/PerryLink/dsh-icd-rule-check)** |  |
| **[dsh-industry-research](https://github.com/PerryLink/dsh-industry-research)** |  |
| **[dsh-lawcite-adapter](https://github.com/PerryLink/dsh-lawcite-adapter)** |  |
| **[dsh-laya](https://github.com/PerryLink/dsh-laya)** |  |
| **[dsh-lc-doc-check](https://github.com/PerryLink/dsh-lc-doc-check)** |  |
| **[dsh-learning-gap-check](https://github.com/PerryLink/dsh-learning-gap-check)** |  |
| **[dsh-library](https://github.com/PerryLink/dsh-library)** |  |
| **[dsh-local-ai](https://github.com/PerryLink/dsh-local-ai)** |  |
| **[dsh-lsp-actions](https://github.com/PerryLink/dsh-lsp-actions)** |  |
| **[dsh-mask](https://github.com/PerryLink/dsh-mask)** |  |
| **[dsh-mcp-panel](https://github.com/PerryLink/dsh-mcp-panel)** |  |
| **[dsh-medrec-qc](https://github.com/PerryLink/dsh-medrec-qc)** |  |
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-nsfc-form-check](https://github.com/PerryLink/dsh-nsfc-form-check)** |  |
| **[dsh-nurse-record-check](https://github.com/PerryLink/dsh-nurse-record-check)** |  |
| **[dsh-observe](https://github.com/PerryLink/dsh-observe)** |  |
| **[dsh-origin-rvc-check](https://github.com/PerryLink/dsh-origin-rvc-check)** |  |
| **[dsh-ota-review-check](https://github.com/PerryLink/dsh-ota-review-check)** |  |
| **[dsh-output-styles](https://github.com/PerryLink/dsh-output-styles)** |  |
| **[dsh-paper-doc-adapter](https://github.com/PerryLink/dsh-paper-doc-adapter)** |  |
| **[dsh-param-repair](https://github.com/PerryLink/dsh-param-repair)** |  |
| **[dsh-permission-rules](https://github.com/PerryLink/dsh-permission-rules)** |  |
| **[dsh-permit-report-check](https://github.com/PerryLink/dsh-permit-report-check)** |  |
| **[dsh-phocinae](https://github.com/PerryLink/dsh-phocinae)** |  |
| **[dsh-phone-inbox](https://github.com/PerryLink/dsh-phone-inbox)** |  |
| **[dsh-pipeline-check](https://github.com/PerryLink/dsh-pipeline-check)** |  |
| **[dsh-pleading-draft](https://github.com/PerryLink/dsh-pleading-draft)** |  |
| **[dsh-policy-brief-draft](https://github.com/PerryLink/dsh-policy-brief-draft)** |  |
| **[dsh-power-loss-split](https://github.com/PerryLink/dsh-power-loss-split)** |  |
| **[dsh-power-ticket-check](https://github.com/PerryLink/dsh-power-ticket-check)** |  |
| **[dsh-ppap-check](https://github.com/PerryLink/dsh-ppap-check)** |  |
| **[dsh-primer](https://github.com/PerryLink/dsh-primer)** |  |
| **[dsh-protest-deadline](https://github.com/PerryLink/dsh-protest-deadline)** |  |
| **[dsh-railway-window](https://github.com/PerryLink/dsh-railway-window)** |  |
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 已退役 — 见仓库 README |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 已退役 — 见仓库 README |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>

## License

Apache-2.0 —— 见 [LICENSE](LICENSE)。

<p align="center"><sub>Apache-2.0 · 社区插件，与 DeepSeek 无关。</sub></p>
