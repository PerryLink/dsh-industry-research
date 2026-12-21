# dsh-industry-research 完整配置指南

全部可调项均为 Schemastery `Config` 字段，可在 profile 的 `cordis.patch.yml`（或 `cordis.yml`）中覆盖；非法值在加载期响亮失败。按 `id` 覆盖会替换整行，请重述所有需要的键。完整内联注释另见仓库根目录 [`cordis.patch.yml`](../cordis.patch.yml)。

## 全部 17 个配置键

| 键 | 默认值 | 含义 |
|---|---|---|
| `enabled` | `true` | 总开关；`false` 不挂载任何能力 |
| `industryRoot` | `industry-research` | 产物根目录（相对会话工作区或绝对路径） |
| `fetchTimeoutMs` | `20000` | `ctx.web` 检索/抓取的单次请求超时（毫秒） |
| `timelineMaxEntries` | `500` | 每个行业 `timeline.jsonl` 的保留条数（最旧先弃） |
| `sourceAllowlist` | `[]` | 跟踪来源主机白名单（空 = 全部允许） |
| `sourceBlocklist` | `[]` | 跟踪来源主机黑名单（优先于白名单） |
| `offline` | `false` | 离线模式：不触网，仅使用本地工作区数据 |
| `skillsDir` | *(未设置)* | 显式 skills 根目录覆盖；缺省使用随包 `skills/` 或 `skills-en/` |
| `skillsLocale` | `zh` | 随包方法论技能的语言：`zh` 或 `en` |
| `reportLocale` | `zh` | 报告固定样板（标题、章节、附录、免责声明）的语言：`zh` 或 `en` |
| `track.maxResultsPerTopic` | `10` | 每个主题的 `web_search` `maxResults` 上限 |
| `track.maxFetchesPerCall` | `10` | 每次 `industry_track` 调用的快照抓取预算 |
| `track.storeSnapshots` | `true` | 将抓取到的页面正文保存为有界快照 |
| `track.maxSnapshotBytes` | `1000000` | 单个快照的最大字节数；超过时仅保留哈希 |
| `scan.maxFileBytes` | `1048576` | 公司数据文件的单文件读取上限（字节） |
| `scan.maxFigureCandidates` | `100` | 每次公司扫描的数字候选行预算 |
| `scan.strictTicker` | `true` | 公司卡 `ticker` 必须匹配内置格式（A 股 6 位数字、美股 1–5 字母、港股 1–5 数字）；`false` 豁免格式校验 |

## Profile Patch 覆盖示例

```yaml
- insert:
    - id: dsh-industry-research
      name: dsh-industry-research
      config:
        industryRoot: industry-research
        offline: false
        skillsLocale: zh
        reportLocale: zh
        track:
          maxFetchesPerCall: 5
          maxSnapshotBytes: 1000000
        scan:
          strictTicker: false
```

返回 [README.md](../README.md) · [README-en.md](../README-en.md)
