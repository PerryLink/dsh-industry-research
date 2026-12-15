# AGENTS.md

Standalone DeepSeek Harness plugin repository (`dsh-industry-research`). Development follows the dsh-plugin-guide skill and the official plugin contract; this file records repo-local decisions.

## Layout

- `src/index.ts` — function-plugin contract (`name`/`inject`/`Config`/`apply`; NO default export). Injects `skills` and `tools` only. Publishes the packaged `skills/` or `skills-en/` directory through the official `FileSystemSkillProvider` and registers the five tools.
- `src/config.ts` — Schemastery schema + explicit `resolveConfig` (no hidden `?? default` in run paths). Bounds fail loud at mount.
- `src/chain.ts` — the `ChainMap` data model + validation (pure): unique node ids, legal tiers, no dangling edges, and every `value` requires a `sourceRef` (a value-less slot is an explicit gap).
- `src/timeline.ts` — the `timeline.jsonl` store (pure fs): URL-normalized dedupe, host allow/block lists, corrupt-line tolerance with a surfaced count, and the retention cap.
- `src/sources.ts` — the per-industry `sources.json` registry: stable `S<n>` refs, origins, and SHA-256 content hashes.
- `src/company.ts` — company scan: text-format data files (no PDF), Markdown outlines, figure-candidate lines, `card.json` + `card.md`; optional `industries` labels.
- `src/report.ts` — report assembly: evidence/sections/claims building, draft validation, the mechanical auto-draft, and the builtin-fallback Markdown + manifest renderer.
- `src/report-text.ts` — localized fixed report boilerplate (`zh`/`en`) selected by `reportLocale`; data/findings/source notes keep their source language.
- `src/engine-bridge.ts` — the optional `ctx.researchReport` contract, imported as **types only** from `dsh-research-report` (erased at build time — the built entry never imports it at runtime) plus the structural `ctx.get('researchReport')` lookup behind an `isResearchReportLike` guard. Never injected, never reached through a runtime import.
- `src/web.ts` — the structural `ctx.web` lookup, the offline/unmounted loud failures, and per-request timeout signals.
- `src/snapshots.ts` — bounded content-addressed page snapshots (`snapshots/<sha>.<html|txt>`) and their integrity check.
- `src/feeds.ts` — dependency-free RSS/Atom and HTML metadata readers for explicit URL/feed tracking.
- `src/presentation.ts` — pure, replay-safe `output.presentationMeta` projections for the Web cards.
- `src/service.ts` — optional read-only `ctx.industryResearch` service (`listIndustries`, `readArtifacts`).
- `src/industries.ts` — read-only industry roster shared by the command and service.
- `src/commands.ts` — optional `/industry-research [filter]` command attached through `ctx.inject(['commands'], ...)`.
- `src/office.ts` — optional `ctx.officeKit` bridge for Word/Excel conversion into `<industryRoot>/converted/`.
- `src/client/index.js` — browser half: locale namespace + five keyed `tool.call.toolview` cards.
- `presets/industry-research.patch.yml` — opt-in research preset patch; not part of the default bundle patch.
- `src/paths.ts` / `src/toolkit.ts` — workspace containment and the `<cwd>/<industryRoot>/` layout.
- `src/events.ts` — typed Cordis events (`industry-research/map|track|source|report`, `@mode emit`).
- `src/tools/*.ts` — the five `defineTool` definitions.
- `skills/`, `skills-en/` — the two methodology SKILL.md bundles in Chinese and English; `skillsLocale` selects the packaged edition.
- `fixtures/baijiu/` — committed teaching fixtures for the keyless e2e suite (clearly fictional).
- `scripts/` — `prepare.mjs` (build), `verify-self-contained.mjs`, `verify-artifacts.mjs`, `check-readme-sync.mjs` (five-language gate), `check-skills.mjs` (skills frontmatter gate), `fix-dts.mjs` (declaration-specifier rewrite), `changelog-section.mjs`, `loader-runner.mjs` (real Loader composition runner).
- `test/` — vitest; REAL `Context`/`SessionStore`/`Session`/`ToolRuntime`/`SkillRegistry`/`WebRuntime` from the 0.1.7-rc.2 peers. Only the pluggable edges (web providers, the optional report engine) are scripted, through the real registration mechanisms.

## Hard rules applied here

- **Optional capabilities are looked up, never injected.** `ctx.web`, `ctx.researchReport`, `ctx.jobs`, and `ctx.officeKit` are resolved with `ctx.get(...)` (with shape guards) at execution time; `ctx.commands` is attached with `ctx.inject`; without them `industry_track`/`industry_source` fail loud, `industry_report` takes the builtin fallback, jobs degrade with a reason, and Office files are rejected with an actionable message. Writing them into `inject` would park the plugin in PENDING forever on deployments without those siblings.
- **The report contract has one owner.** `AssembleReportRequest`/`AssembleReportResult`/`EvidenceInput`/`ReportSectionInput` are imported as types from `dsh-research-report`; they are never mirrored here, because a hand-kept mirror drifts silently. `dsh-research-report` is a type-only devDependency (the build erases it — `lib/index.js` must never import it), and the untyped `ctx.get` result is proven by the `isResearchReportLike` guard before use, never asserted with `as unknown as`.
- **Cordis events, not session-log events.** `industry-research/*` events are typed Cordis observability events and are never appended to the session log: the durable record is the workspace artifacts, model-visible tool results ride the durable `tool/result` session event, and observability rides the typed Cordis events.
- **No network outside `ctx.web`.** Feed/page retrieval in `industry_track` and `industry_source` uses `ctx.web`; the Office bridge never fetches. All retrieval goes through the official seam (provider selection, timeouts, and error taxonomy have one owner); `offline: true` disables it entirely.
- **No invented data.** A metric value without a source is a validation error; a missing value is an explicit gap slot; reports list gaps instead of filling them. Fictitious fixture data is clearly marked as teaching material.
- **Workspace containment.** Industry/company names are validated segments; data files are containment-checked against the session cwd (both sides `resolve()`d — Windows backslash trap).
- **No tunables hardcoded.** Every knob is a validated `Config` field with a default in `src/config.ts`, an inline comment in `cordis.patch.yml`, and a row in the five-language README configuration table.
- **Research-only compliance.** Tool descriptions, cards, and reports carry 「仅供研究，不构成投资建议」; data points carry asOf and sources.
- **This plugin registers no waterfall listeners.** If one is ever added, allow/passthrough MUST call `next()`.

## Checks

`pnpm run typecheck && pnpm run typecheck:ci && pnpm run typecheck:checkout && pnpm test && pnpm run build && pnpm run verify:self-contained && pnpm run verify:artifacts && pnpm run verify:readme-sync && pnpm run verify:skills && pnpm run check:lockfile && pnpm run pack:check`

- `typecheck` resolves `@deepseek-ai/*` through the installed 0.1.7-rc.2 peers; `typecheck:ci` clears `skipLibCheck` and enables `verbatimModuleSyntax` against the published types; `typecheck:checkout` compiles the same file set against the local harness checkout's built types through `tsconfig.checkout.json` (no paths in the other two, so this is the only ruler that sees the checkout). All three must stay green.
- `test/composition.spec.ts` drives `scripts/loader-runner.mjs` in a child process. `cordis-plugin-loader` 1.0.6 no longer makes `loader.await()` reject when a row's `apply` threw (`Entry._reload()` swallows the throw into `fiber._error` in the same turn it resolves `fiber.inertia`), so the runner re-awaits every `FAILED` row — `Fiber.await()` still rethrows the stored error — and rethrows the first failure. Without that walk the invalid-config and default-export negatives are judged on the downstream symptom ("tool is missing from the tools registry") instead of the cause. The two reports are mutually exclusive — the rethrow precedes the registry check — and the suite asserts exactly that, so a symptom-only stderr fails. `DSH_LOADER_RUNNER_NO_RETHROW=1` disables the walk for re-measurement only.

## Release

The release session bumps package.json + `src/version.ts`, stamps the CHANGELOG `[Unreleased]` section, re-runs the full gate, and commits + tags (never pushes from a dev session). `.github/workflows/release.yml` publishes to npm with provenance on version tags.

## Docs

- Five-language READMEs (`README.md`, `README-en.md`, `README-es.md`, `README-pt.md`, `README-hi.md`) — keep all five in sync; the English file is the source of truth. `scripts/check-readme-sync.mjs` (CI) enforces section structure and configuration-table keys.
- GitHub topics `dsh`, `dsh-plugin`, `deepseek-harness`, `cordis`, `industry-research`, `company-research`, `research`, `report` (mirror `package.json` keywords).
- License is Apache-2.0 (`LICENSE` + the package.json `license` field). `THIRD_PARTY_NOTICES.md` documents the build-time dependencies.
