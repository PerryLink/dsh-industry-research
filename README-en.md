# dsh-industry-research

[![npm version](https://img.shields.io/npm/v/dsh-industry-research?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-industry-research)
[![CI status](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-industry-research/ci.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-industry-research/actions/workflows/ci.yml)
[![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE)
[![npm downloads](https://img.shields.io/npm/dm/dsh-industry-research?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-industry-research)
[![dshfind downloads](https://dshfind.com/api/badge/PerryLink/dsh-industry-research?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-industry-research?ref=badge)

**Turn industry research into a verifiable evidence chain — every figure carries a source and date, and every gap is declared explicitly.**

A DeepSeek Harness domain pack for industry and company research: 5 workspace tools, 2 bilingual methodology skills, and an append-only `versions.jsonl` artifact ledger. Every numeric metric requires a registered `sourceRef`, missing values stay explicit gap slots, and outbound fetches run only on public sources via `ctx.web` for research support.

<!-- automd:compat -->
> Compatibility: DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · License `Apache-2.0` · Last verified `dsh-v0.4.0-rc.1` (2026-12-24)
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm total downloads: **21,983** (2026-08-19 to 2026-12-21, [official API](https://api.npmjs.org/downloads/point/2026-08-19:2026-12-21/dsh-industry-research); raw npm count incl. CI/mirrors/bots)
<!-- /automd:npm-downloads -->

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

```sh
dsh plugin --profile web add dsh-industry-research
```

![Real tool card screenshot of dsh-industry-research in DeepSeek Harness Web UI showing expanded industry_map input and real output](docs/assets/dsh-industry-research-tool-card-2026-12-13.png)

*Real screenshot (2026-12-13, DSH `dsh-v0.3.0-rc.1` Web UI): real tool cards for `industry_map`, `company_scan`, and `industry_report` running on the repository baijiu fixtures. For research only, not investment advice.*

*Community plugin, not affiliated with DeepSeek. Canonical repository: <https://github.com/PerryLink/dsh-industry-research> ([Gitee mirror](https://gitee.com/perrylink/dsh-industry-research)).*

## What it is

`dsh-industry-research` structures industry research into a replayable pipeline: register sources and build a value-chain graph, track public policy and news into a versioned timeline, scan company files into structured quick-look cards, and assemble a verifiable report. Every value-bearing metric must reference a registered `sourceRef`, and missing data stays an explicit gap. When `dsh-research-report` is mounted, reports seal through `ctx.researchReport`; otherwise the built-in fallback writes versioned artifacts honestly tagged `engine: 'builtin-fallback'`.

![dsh-industry-research architecture diagram showing industry_map, industry_track, and company_scan feeding the SHA-256 evidence registry, industry_report contract gate, dual output paths, and versions.jsonl ledger](docs/assets/dsh-industry-research-flow-v5-light.svg)

*Architecture: three sources (`industry_map` / `industry_track` / `company_scan`) → SHA-256 evidence registry → `industry_report` contract gate → dual output (`ctx.researchReport` seal or `builtin-fallback`), backed by hash-checked `versions.jsonl`.*

## Quick start

1. **Install** (npm recommended; restart profile to activate):

   ```sh
   # npm channel (recommended)
   dsh plugin --profile web add dsh-industry-research
   # git channel (pinned commit or latest main)
   dsh plugin --profile web add github:PerryLink/dsh-industry-research
   ```

2. **Minimal configuration** (works out of the box; override only to change root path or enable offline mode):

   ```yaml
   - insert:
       - id: dsh-industry-research
         name: dsh-industry-research
         config:
           industryRoot: industry-research
           offline: false
   ```

3. **Verify and uninstall**:

   ```sh
   # macOS / Linux
   dsh --profile web --dump-config | grep dsh-industry-research
   # Windows PowerShell
   dsh --profile web --dump-config | Select-String dsh-industry-research
   # In session: load industry-research-method, run industry_map → industry_track → industry_report
   # Uninstall: dsh plugin --profile web remove dsh-industry-research
   ```

### Runtime overhead and permissions snapshot

| Dimension | Details |
|---|---|
| Mounted surfaces | 5 tools (`industry_map`, `industry_track`, `industry_source`, `company_scan`, `industry_report`), 2 bilingual skills, read-only `ctx.industryResearch` service, optional `/industry-research` command, and Web tool cards |
| Declared permissions | `fs:workspace-write`, `network:ctx-web-only`, `session:read`, `native-code:none`; workspace-scoped I/O with zero native binaries |
| Network and telemetry | Public sources and RSS/Atom via `ctx.web` only; fully offline when `offline: true`; zero telemetry — see [PRIVACY.md](PRIVACY.md) |
| Performance and cost | Local deterministic file I/O and SHA-256 checks with zero extra model calls; fetch budgets bounded by `track.*` and `fetchTimeoutMs` |

### Install from DSH Desktop Market

Browse all PerryLink plugins in DSH Desktop Market: **Market → Sources → Add Source → paste** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ Select**. Installation still goes through npm identity verification and your confirmation.

## Core capabilities

- **`industry_source`**: Register a public URL (fetched via `ctx.web` with bounded snapshot) or workspace file into `sources.json`, returning stable `S<n>` references for `sourceRef`.
- **`industry_map`**: Build or update upstream/midstream/downstream chain graphs (`chain.json`) with mandatory `sourceRef` on valued metrics, `statusAsOf` on status assertions, optional `taxonomyCode` validation, and deterministic `chain.svg` rendering (`renderSvg: true`).
- **`industry_track`**: Track public policy and news via `ctx.web` topic search, explicit `urls`, RSS/Atom `feeds`, and host allow/blocklists into versioned `timeline.jsonl`; supports `background: true` via `ctx.jobs`.
- **`company_scan`**: Read workspace text/tabular files (plus Office formats when `ctx.officeKit` is mounted; PDF excluded), extract outlines and numeric candidate lines into `card.json` + `card.md`, with batch `companies` and optional `parallel: true`.
- **`industry_report`**: Verify `versions.jsonl` hashes, enforce the delivery contract and deterministic bull/bear checks, and either seal via `ctx.researchReport` or emit a versioned `builtin-fallback` report + manifest.
- **Bilingual skills and surfaces**: Bundles `industry-research-method` and `company-research-method` (`skills/` and `skills-en/`), emits typed `industry-research/*` Cordis events, and provides Web tool cards, optional `presets/industry-research.patch.yml`, `ctx.industryResearch`, and `/industry-research`.

### Tools and surfaces

| Surface | Type | Description |
|---|---|---|
| `industry_source` | Tool | Register public URLs or workspace files as `S<n>` with SHA-256 |
| `industry_map` | Tool | Validate and persist `chain.json` / `chain.svg`, listing gaps and bottlenecks |
| `industry_track` | Tool | Search and snapshot public feeds/URLs into versioned `timeline.jsonl` |
| `company_scan` | Tool | Scan company data files into `card.json` + `card.md` (single or batch) |
| `industry_report` | Tool | Verify hashes and contract, then seal or emit fallback versioned reports |
| `ctx.industryResearch` | Service | Read-only `listIndustries` and `readArtifacts` |
| `/industry-research` | Command | List industry artifacts and explicit gaps (requires `ctx.commands`) |

### Examples

Observed success (`industry_map` offline graph with explicit gap detection):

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

Observed failure branch (valued metric without `sourceRef` fails loud):

```text
isError=true; error.message=chain 校验失败（1 项）：node "upstream-1" metric "市场规模" carries a value without a sourceRef — register the source or mark the slot 待补 (omit value)
```

### Data layout

```text
<workspace>/<industryRoot>/
  versions.jsonl                 # Artifact version ledger (SHA-256 + timestamp + change type)
  <industry>/chain.json          # industry_map (optional chain.svg)
  <industry>/timeline.jsonl      # industry_track
  <industry>/sources.json        # Registered source references (S1, S2...)
  <industry>/reports/<ts>/       # industry_report (report.md + manifest.json)
  companies/<company>/card.*     # company_scan
```

## Configuration

Static configuration lives in your profile's `cordis.patch.yml` as Schemastery `Config` fields; invalid values fail loud on load. Overriding by `id` replaces the entire row, so restate all required keys.

Most-used keys:

| Key | Default | Meaning |
|---|---|---|
| `enabled` | `true` | Master toggle; `false` mounts no capabilities |
| `industryRoot` | `industry-research` | Artifact root directory (relative to session workspace or absolute) |
| `fetchTimeoutMs` | `20000` | Per-request timeout (ms) for `ctx.web` search/fetch |
| `timelineMaxEntries` | `500` | Maximum entries retained per industry in `timeline.jsonl` |
| `sourceAllowlist` | `[]` | Allowed source hostnames (empty = allow all) |
| `sourceBlocklist` | `[]` | Blocked source hostnames (takes precedence over allowlist) |
| `offline` | `false` | Offline mode using local workspace data only |
| `skillsDir` | *(unset)* | Explicit skills directory override; defaults to bundled `skills/` or `skills-en/` |
| `skillsLocale` | `zh` | Bundled methodology skills language: `zh` or `en` |
| `reportLocale` | `zh` | Report boilerplate language: `zh` or `en` |

See [docs/configuration.md](docs/configuration.md) for all **17 configuration keys** (including `track.*` and `scan.*`) and profile patch examples.

## FAQ

### Where is data stored, and is anything sent externally?

All artifacts stay under `<workspace>/<industryRoot>/`. The plugin stores no credentials and makes no direct network calls; web fetches run exclusively through host `ctx.web`, and `offline: true` disables network access entirely. Export paywalled sources manually and pass them via `dataFiles`.

### What happens if `ctx.web` or `ctx.researchReport` is not mounted?

Nothing fails silently. Missing `ctx.web` causes `industry_track` to fail loud naming the missing capability; missing `ctx.researchReport` routes `industry_report` to `builtin-fallback` with claims marked `unverified`. Missing `ctx.jobs` degrades `parallel: true` sequentially, while `background: true` fails loud.

### Will it conflict with other plugins?

No. It only injects `skills` and `tools`, looks up optional services via `ctx.get(...)` at call time, and registers zero waterfall listeners or HTTP routes.

### What is the performance overhead?

Core operations are deterministic local I/O and SHA-256 hashing with zero model calls. Network activity happens only on explicit tracking/fetching paths bounded by `track.maxFetchesPerCall` and `fetchTimeoutMs`.

### Can it read PDFs directly?

No. It reads `.md/.txt/.csv/.tsv/.json` (plus Office formats when `ctx.officeKit` is mounted). Convert PDFs to text or CSV first.

## Security boundaries

- **Workspace isolation**: Industry and company names are validated as single path segments; data files pass two-sided `path.resolve` containment checks.
- **Provenance by construction**: Registered sources carry SHA-256 hashes, unsourced numbers fail validation, and corrupt timeline lines are skipped and counted explicitly.
- **Honest degradation**: Missing optional services fail loud or produce explicitly labeled fallback artifacts.
- **Reversible registration**: All contributions use `ctx.effect()` / `register()` for clean unload.
- **Research-only compliance**: Tool descriptions, cards, and reports carry research-only disclaimers and dated source attributions.

## Permissions & data

- **Declared permissions**: `fs:workspace-write`, `network:ctx-web-only`, `session:read`, `native-code:none`.
- **Storage**: Writes only under `<workspace>/<industryRoot>/`; stores no credentials.
- **Telemetry**: None. No analytics, accounts, or data transmission to PerryLink — see [PRIVACY.md](PRIVACY.md).

## Known limitations

- **Cordis events stay out of session logs**: `industry-research/*` are observability events; durable state lives in workspace artifacts and `versions.jsonl`.
- **Reports remain workspace files**: Versioned reports live in the workspace directory and open via host file-open actions from Web cards.
- **No PDF parser**: Convert PDFs to text/CSV first; Office conversion requires optional `ctx.officeKit`.
- **Tool prose remains Chinese-first**: Skills and report boilerplate follow `skillsLocale`/`reportLocale`, while tool descriptions and raw rendered tool outputs remain in their source language.
- **Engine provenance tag**: `dsh-research-report` tags inline workspace evidence as `originUnverified` and surfaces that note in results.
- **Mechanical auto-draft**: Narrative quality comes from an LLM-authored `draft` grounded in registered evidence.

## Interoperability

- **Minimal injection**: `inject = ['skills', 'tools']`; optional `ctx.web`, `ctx.researchReport`, `ctx.jobs`, and `ctx.officeKit` are resolved via `ctx.get(...)`, and `ctx.commands` via optional `ctx.inject`.
- **Zero shared listeners**: Registers no waterfall listeners (`agent/pre-step`, `tools/*`), avoiding chain interference.
- **Isolated skills provider**: Mounts as `industry-research` with `includeDefaultRoots: false` without overriding global skills roots.
- **Scheduling and preset**: Recurring refreshes use host scheduling (see [docs/scheduling.md](docs/scheduling.md)); optional standalone preset lives in `presets/industry-research.patch.yml`.

## Compatibility

| Dimension | Status |
|---|---|
| Harness | DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (last verified `dsh-v0.4.0-rc.1`, 2026-12-24) |
| Node | `^24.22.3 \|\| >=26.13.1` (ESM) |
| Platform | Cross-platform (TypeScript host + optional lazy-CJS Web tool cards) |
| Optional services | `ctx.web`, `ctx.researchReport`, `ctx.jobs`, `ctx.officeKit`, `ctx.commands` |

## Development & ecosystem

```sh
pnpm install
pnpm run typecheck && pnpm run typecheck:ci
pnpm test
pnpm run build
pnpm run verify:self-contained && pnpm run verify:artifacts
pnpm run verify:readme-sync && pnpm run verify:skills
pnpm run pack:check
```

- Mirrors & distribution: [Gitee mirror](https://gitee.com/perrylink/dsh-industry-research) · [dshfind page](https://dshfind.com/plugins/PerryLink/dsh-industry-research) · [DSH Market](https://dsh.market/) · `dsh1024` ([deepseek1024.com](https://deepseek1024.com))
- Quality & guide: [OpenSSF Scorecard](https://securityscorecards.dev/viewer/?uri=github.com/PerryLink/dsh-industry-research) · [dsh-plugin-doctor](https://github.com/PerryLink/dsh-plugin-doctor#verified-徽章) · [Ecosystem Field Guide](https://perrylink.github.io/dsh-plugin-guide/)

## Family & credits

Part of the [PerryLink](https://github.com/PerryLink) DeepSeek Harness plugin family — see [docs/family.md](docs/family.md) for the full catalog. If this plugin helps your workflow, consider starring the repository; issues and pull requests are welcome.

Licensed under [Apache License 2.0](LICENSE).
