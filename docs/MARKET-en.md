# Industry Research (`dsh-industry-research`)

**Turn industry and company research into a verifiable evidence chain — every figure carries a source and date, and every gap is declared explicitly.**

## What Problem It Solves

- **Unverified metrics and scattered sources**: `industry_source` registers public URLs or workspace files as SHA-256-hashed `S<n>` references; `industry_map` enforces `sourceRef` on every value-bearing metric while leaving missing slots as explicit gaps.
- **Unversioned policy and news tracking**: `industry_track` monitors public sources and RSS/Atom feeds via host `ctx.web` under allow/blocklists and appends versioned entries to `timeline.jsonl`.
- **Disconnected report delivery**: `industry_report` verifies `versions.jsonl` hashes and delivery/bull-bear checks, sealing via `ctx.researchReport` when mounted or emitting a versioned `builtin-fallback` report + manifest.

## Core Tools, Skills & UI

- `industry_source`: Registers public URLs or workspace files as `S<n>` references with SHA-256 hashes.
- `industry_map`: Builds upstream/midstream/downstream chain graphs (`chain.json`) with optional `chain.svg` rendering (`renderSvg: true`).
- `industry_track`: Tracks public policy and news via topic search, explicit URLs, and RSS/Atom feeds (`background: true` supported).
- `company_scan`: Scans workspace text/tabular files (plus Office formats when `ctx.officeKit` is mounted) into `card.json` + `card.md`, with batch and parallel support.
- `industry_report`: Verifies hashes and delivery contracts, then seals or writes versioned fallback reports.
- Bilingual skills & surfaces: Bundles `industry-research-method` and `company-research-method` (`zh`/`en`), `ctx.industryResearch`, `/industry-research`, and Web tool cards.

## Quick Install

```sh
dsh plugin --profile web add dsh-industry-research
```

Restart the profile, then ask the agent:

> Load industry-research-method, build a value-chain map with industry_map flagging gaps, and assemble a verifiable report with industry_report.

## Security Boundaries & Limitations

- **Research-only compliance**: All tool descriptions, cards, and reports declare research-only usage, not investment advice.
- **Permissions & isolation**: Declares `fs:workspace-write`, `network:ctx-web-only`, `session:read`, and `native-code:none`; writes only under `<workspace>/<industryRoot>/`, stores no credentials, sends zero telemetry, and runs fully offline when `offline: true`.
- **Known limitations**: Does not parse PDFs directly (convert to text/CSV first); Office conversion requires optional `ctx.officeKit`; narrative quality comes from an LLM-authored `draft` grounded in registered evidence.
