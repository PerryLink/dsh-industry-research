# dsh-industry-research

**把一份產業研究做成可核查的證據鏈——每個數字帶來源與日期，每個缺口如實聲明。**

面向 DeepSeek Harness 的產業與公司研究領域包：提供 5 個工作區工具、2 套中英雙語方法論技能與追加式版本帳本 `versions.jsonl`。任何帶值指標皆須綁定已登記的 `sourceRef`，缺漏欄位以顯式缺口保留；僅讀取公開來源與工作區資料，專注研究支援。

> 相容性：DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · 授權 `Apache-2.0`

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

```sh
dsh plugin --profile web add dsh-industry-research
```

![dsh-industry-research 真實工具結果卡片：DeepSeek Harness Web UI 中 industry_map 工具呼叫展開後的輸入參數與輸出](docs/assets/dsh-industry-research-tool-card-2026-12-13.png)

## 它是什麼

`dsh-industry-research` 將產業研究拆成可回放的管線：先登記來源並建構產業鏈結構圖，再追蹤公開源政策與要聞，接著掃描公司資料產生速覽卡，最後組裝成可核查報告。每個帶值指標必須附 `sourceRef`，缺口皆為顯式槽位；掛載 `dsh-research-report` 時由封存引擎處理，缺席時走 `builtin-fallback` 並如實標註。

![dsh-industry-research 結構圖](docs/assets/dsh-industry-research-flow-v5-light.svg)

## 三步上手

1. **安裝**（安裝後重啟 profile 生效）：

   ```sh
   dsh plugin --profile web add dsh-industry-research
   # git 通道：dsh plugin --profile web add github:PerryLink/dsh-industry-research
   ```

2. **最小設定**（預設開箱可用）：

   ```yaml
   - insert:
       - id: dsh-industry-research
         name: dsh-industry-research
         config:
           industryRoot: industry-research
           offline: false
   ```

3. **驗證與解除安裝**：

   ```sh
   dsh --profile web --dump-config | grep dsh-industry-research
   # 解除安裝：dsh plugin --profile web remove dsh-industry-research
   ```

## 核心能力

- **`industry_source`**：登記公開 URL（經 `ctx.web` 擷取有界快照）或工作區檔案至 `sources.json`，回傳穩定 `S<n>` 參照。
- **`industry_map`**：建構上/中/下游產業鏈圖（`chain.json`），強制帶值指標綁定 `sourceRef`，可選 `renderSvg: true` 輸出 `chain.svg`。
- **`industry_track`**：經 `ctx.web` 追蹤主題、顯式 URL 與 RSS/Atom，版本化併入 `timeline.jsonl`，支援 `background: true`。
- **`company_scan`**：掃描工作區文字/表格檔案（掛載 `ctx.officeKit` 時支援 Office 格式）產出 `card.json` + `card.md`，支援批次與並行。
- **`industry_report`**：校驗 `versions.jsonl` 雜湊、交付契約與正反方（bull/bear）檢查，封存或降級輸出版本化報告。
- **雙語方法論技能**：附帶 `industry-research-method` 與 `company-research-method`（`skills/` 與 `skills-en/`），並提供 `ctx.industryResearch`、`/industry-research` 與 Web 卡片。

## 設定

最常用設定鍵如下，完整 **17 個設定鍵**見 [docs/configuration.md](docs/configuration.md)。

| 鍵 | 預設值 | 含義 |
|---|---|---|
| `enabled` | `true` | 總開關；`false` 不掛載任何能力 |
| `industryRoot` | `industry-research` | 產物根目錄 |
| `fetchTimeoutMs` | `20000` | `ctx.web` 單次請求逾時（毫秒） |
| `timelineMaxEntries` | `500` | 各產業 `timeline.jsonl` 保留筆數上限 |
| `sourceAllowlist` | `[]` | 追蹤來源主機白名單 |
| `sourceBlocklist` | `[]` | 追蹤來源主機黑名單（優先於白名單） |
| `offline` | `false` | 離線模式：僅使用本機工作區資料 |
| `skillsDir` | *(未設定)* | 顯式 skills 目錄覆寫 |
| `skillsLocale` | `zh` | 方法論技能語言：`zh` 或 `en` |
| `reportLocale` | `zh` | 報告固定樣板語言：`zh` 或 `en` |

## FAQ

- **資料存在哪？會不會外發？** 所有產物寫入 `<workspace>/<industryRoot>/`；不存憑證，聯網僅經宿主 `ctx.web`，`offline: true` 完全離線。
- **沒掛 `ctx.web` 或 `ctx.researchReport` 會靜默失效嗎？** 不會。缺 `ctx.web` 時 `industry_track` 明確報錯；缺 `ctx.researchReport` 時 `industry_report` 走 `builtin-fallback` 並如實標記 `unverified`。
- **能直接讀 PDF 嗎？** 不能，請先轉為文字或 CSV；Office 轉換依賴可選 `ctx.officeKit`。

## 安全邊界

- **工作區隔離**：產業與公司名驗證為單一路徑段，資料檔案經雙側 `path.resolve` 檢查防止越界。
- **建構即溯源**：來源附 SHA-256 雜湊，無來源數值直接校驗失敗。
- **純研究合規**：工具描述、卡片與報告均聲明「僅供研究，不構成投資建議」。

## 權限與資料

- **聲明權限**：`fs:workspace-write`、`network:ctx-web-only`、`session:read`、`native-code:none`。
- **遙測**：零遙測，詳見 [PRIVACY.md](PRIVACY.md)。

## 已知限制

- Cordis 事件不入工作階段日誌，持久事實源為工作區產物與 `versions.jsonl`。
- 不解析 PDF；自動草稿為機械組裝，高品質敘述仍需模型結合已登記證據撰寫。

## 互操作性

- 最小注入 `inject = ['skills', 'tools']`，其餘可選能力於呼叫點探測；零共享 waterfall 監聽器。
- 定時重新整理交由宿主排程（見 [docs/scheduling.md](docs/scheduling.md)）。

## 相容性

| 維度 | 狀態 |
|---|---|
| Harness | DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（詳見 [docs/compatibility.md](docs/compatibility.md)） |
| Node | `^24.22.3 \|\| >=26.13.1`（ESM） |
| 平台 | 全平台（TypeScript 宿主 + 可選 Web 工具卡片） |
| 可選能力 | `ctx.web`、`ctx.researchReport`、`ctx.jobs`、`ctx.officeKit`、`ctx.commands` |

## 開發與生態

```sh
pnpm install
pnpm run typecheck && pnpm run typecheck:ci
pnpm test && pnpm run build
pnpm run verify:self-contained && pnpm run verify:artifacts
pnpm run verify:readme-sync && pnpm run verify:skills
```

## 家族與致謝

本專案屬於 PerryLink 的 DeepSeek Harness 外掛家族，完整目錄見 [docs/family.md](docs/family.md)。基於 [Apache License 2.0](LICENSE) 開源。
