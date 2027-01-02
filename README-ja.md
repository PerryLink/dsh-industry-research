# dsh-industry-research

**業界・企業リサーチを検証可能なエビデンスチェーンに変える——すべての数値に出典と日付を紐づけ、欠損は明示的に宣言します。**

DeepSeek Harness 向けの業界・企業リサーチドメインパック：5 つのワークスペースツール、2 つの日英対応（中英バイリンガル）メソッドスキル、追記専用バージョン台帳 `versions.jsonl` を提供します。値を持つすべての指標に `sourceRef` を必須とし、欠損スロットは明示的に保持します。

> 互換性: DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · ライセンス `Apache-2.0`

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

```sh
dsh plugin --profile web add dsh-industry-research
```

![dsh-industry-research の Web UI ツール結果カード（industry_map の入力と実行結果）](docs/assets/dsh-industry-research-tool-card-2026-12-13.png)

## 概要

`dsh-industry-research` は業界調査を再現可能なパイプラインに構造化します。出典を登録してサプライチェーン図を作成し、公開政策・ニュースを時系列追跡し、企業ファイルをスキャンしてカード化し、検証可能なレポートへ組み立てます。`dsh-research-report` が有効なら封印エンジンへ連携し、未導入時は `builtin-fallback` として明示的に出力します。

![dsh-industry-research アーキテクチャ図](docs/assets/dsh-industry-research-flow-v5-light.svg)

## クイックスタート

1. **インストール**（導入後にプロファイルを再起動）：

   ```sh
   dsh plugin --profile web add dsh-industry-research
   # git チャネル: dsh plugin --profile web add github:PerryLink/dsh-industry-research
   ```

2. **最小設定**（既定値のまま動作）：

   ```yaml
   - insert:
       - id: dsh-industry-research
         name: dsh-industry-research
         config:
           industryRoot: industry-research
           offline: false
   ```

3. **確認とアンインストール**：

   ```sh
   dsh --profile web --dump-config | grep dsh-industry-research
   # アンインストール: dsh plugin --profile web remove dsh-industry-research
   ```

## 主な機能

- **`industry_source`**：公開 URL（`ctx.web` 経由）またはワークスペースファイルを SHA-256 付き `S<n>` として `sources.json` に登録。
- **`industry_map`**：上流・中流・下流のバリューチェーン図（`chain.json`）を構築し、値付き指標に `sourceRef` を強制。`renderSvg: true` で `chain.svg` を生成。
- **`industry_track`**：`ctx.web` によるトピック検索・明示 URL・RSS/Atom 追跡を `timeline.jsonl` へバージョン管理追記（`background: true` 対応）。
- **`company_scan`**：ワークスペースのテキスト/表ファイル（`ctx.officeKit` 導入時は Office 形式も対応）を解析し `card.json` + `card.md` を生成。
- **`industry_report`**：`versions.jsonl` のハッシュと交付契約・bull/bear チェックを検証し、封印または `builtin-fallback` でレポート出力。
- **バイリンガルスキルと拡張面**：`industry-research-method`、`company-research-method`、`ctx.industryResearch`、`/industry-research`、Web ツールカードを提供。

## 設定

主要な 10 キーを下表に示します。全 **17 キー**は [docs/configuration.md](docs/configuration.md) を参照してください。

| キー | 既定値 | 説明 |
|---|---|---|
| `enabled` | `true` | 全体スイッチ（`false` で無効化） |
| `industryRoot` | `industry-research` | 成果物ルートディレクトリ |
| `fetchTimeoutMs` | `20000` | `ctx.web` 検索・取得のタイムアウト（ミリ秒） |
| `timelineMaxEntries` | `500` | 業界ごとの `timeline.jsonl` 上限件数 |
| `sourceAllowlist` | `[]` | 許可ホスト名リスト（空は全許可） |
| `sourceBlocklist` | `[]` | 拒否ホスト名リスト（allowlist より優先） |
| `offline` | `false` | オフラインモード（ローカルデータのみ使用） |
| `skillsDir` | *(未設定)* | スキルディレクトリの明示上書き |
| `skillsLocale` | `zh` | 同梱メソッドスキルの言語：`zh` または `en` |
| `reportLocale` | `zh` | レポート定型文の言語：`zh` または `en` |

## FAQ

- **データの保存先と外部送信は？** すべて `<workspace>/<industryRoot>/` に保存され、認証情報は保持しません。外部通信は `ctx.web` 経由のみで、`offline: true` なら完全オフラインです。
- **`ctx.web` や `ctx.researchReport` がない場合は？** サイレント失敗せず、明示エラーまたは `builtin-fallback`（`unverified` 付与）へ降格します。
- **PDF を直接読めますか？** いいえ。先にテキストまたは CSV へ変換してください。

## セキュリティ境界

- **ワークスペース隔離**：業界名・企業名は単一パスセグメントとして検証し、データファイルは双方向 `path.resolve` で越境を防止。
- **構造的な出典保証**：全ソースに SHA-256 を付与し、出典のない数値は検証エラーになります。
- **リサーチ専用**：ツール説明・カード・レポートに「研究目的のみ、投資助言ではない」旨を明記します。

## 権限とデータ

- **宣言権限**：`fs:workspace-write`、`network:ctx-web-only`、`session:read`、`native-code:none`。
- **テレメトリ**：なし（詳細は [PRIVACY.md](PRIVACY.md)）。

## 既知の制限

- Cordis イベントはセッションログには残らず、永続状態はワークスペース成果物と `versions.jsonl` に保存されます。
- PDF は直接解析しません。自動ドラフトは機械組み立てであり、最終文章は登録済みエビデンスに基づきモデルが執筆します。

## 相互運用性

- 最小注入 `inject = ['skills', 'tools']` で他プラグインと競合しません。waterfall リスナーや HTTP ルートは登録しません。
- 定期更新はホストのスケジュール機能に委譲します（[docs/scheduling.md](docs/scheduling.md)）。

## 互換性

| 項目 | 状態 |
|---|---|
| Harness | DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（詳細: [docs/compatibility.md](docs/compatibility.md)） |
| Node | `^24.22.3 \|\| >=26.13.1`（ESM） |
| プラットフォーム | クロスプラットフォーム（TypeScript ホスト + 任意の Web ツールカード） |
| 任意サービス | `ctx.web`, `ctx.researchReport`, `ctx.jobs`, `ctx.officeKit`, `ctx.commands` |

## 開発とエコシステム

```sh
pnpm install
pnpm run typecheck && pnpm run typecheck:ci
pnpm test && pnpm run build
pnpm run verify:self-contained && pnpm run verify:artifacts
pnpm run verify:readme-sync && pnpm run verify:skills
```

## ファミリーとクレジット

PerryLink DeepSeek Harness プラグインファミリーの一員です。一覧は [docs/family.md](docs/family.md) を参照してください。ライセンスは [Apache License 2.0](LICENSE) です。
