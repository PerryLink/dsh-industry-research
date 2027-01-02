# Changelog

## [Unreleased]

## [0.3.47] - 2027-01-02

- Docs: standardize the 11-language READMEs, market docs, and documentation gate.
- Release: patch version bump.

## [0.3.46] - 2026-12-27

- Compatibility: support DeepSeek Harness `0.4.0-rc.1` and Node `>=24.9.0 <25 || >=26.13.1`.

## [0.3.45] - 2026-12-24

- Compatibility: align with DeepSeek Harness 0.4.0-alpha.1 (`dsh-v0.4.0-alpha.1`); refresh devDependencies/toolchain pins, append-only peer/engines clauses, and the five-language README verification stamps.

## [0.3.44] - 2026-12-24

### Changed

- fix(preset): remove workflowEngine and workflow-ptc rows removed in DSH 0.4.0
- style(theme): adapt client UI to DSH dark mode (--dsw-alias-* tokens)

## [0.3.43] - 2026-12-23

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.3.42] - 2026-12-21

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.3.41] - 2026-12-20

- Add v2 modules, tests and main-entry wiring.

## [0.3.40] - 2026-12-19

- Docs: add explicit no-telemetry statements to all five READMEs and describe the non-programming research/investment workflow, including the handoff to `dsh-research-report` for sealed reports.

## [0.3.39] - 2026-12-18

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.4 and refresh the README verification stamps; devDependencies/toolchain pins are aligned to 0.3.0-rc.4 (engines.dsh/peers only append >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.3.38] - 2026-12-17

### Changed

- Rebaseline to DeepSeek Harness 0.3.0-rc.3 (Cordis 4.2.1): refresh devDependencies, compatibility list, compat matrix, docs and lockfile; align the `schemastery` dev dependency to 3.20.1.
- Refresh the opt-in industry-research preset to mirror the rc.3 Standard preset (adds `progress-updates`) and document Chat/Standard tool visibility.

## [0.3.37] - 2026-12-15

### Fixed

- Windows CI: the optional Office conversion test now compares the platform-native `<industryRoot>/converted` directory instead of hard-coding a POSIX `/converted/` substring. No runtime change.

## [0.3.36] - 2026-12-15

### Added

- `industry_source`: explicit URL/workspace-file registration with stable `S<n>` refs; fetched pages become bounded content-addressed snapshots (`fetched-page`), workspace files become `workspace-file`.
- Bounded page snapshots under `<industryRoot>/<industry>/snapshots/`, SHA-256 verified on report load; `timeline.jsonl` and `sources.json` now enter the `versions.jsonl` ledger.
- `industry_track` accepts explicit `urls` and RSS/Atom `feeds`, normalizes relative provider dates, records final URLs/truncation, surfaces truncated searches, and versions same-URL content changes.
- `industry_track({ background: true })` starts a `ctx.jobs` job running the same foreground path and returns a job id; it requires a jobs controller and fails loud without one. The foreground path remains the default.
- Report auto-draft now turns company-card metrics into claims; company cards accept optional `industries` labels for report filtering.
- Web client half (`dsh.client`): custom `tool.call.toolview` cards for the five tools driven by durable `presentationMeta`.
- Optional read-only `ctx.industryResearch` service (`listIndustries`, `readArtifacts`), optional `/industry-research` command, and an opt-in research preset patch (`presets/industry-research.patch.yml`).
- Optional `ctx.officeKit` bridge for Word/Excel data files (converted text/CSV is stored under `<industryRoot>/converted/` and referenced from the card source).
- English methodology-skill edition (`skills-en/`) selected by the new `skillsLocale` config.
- `reportLocale` (`zh`/`en`) localizes fixed report boilerplate: title, section headings, auto-draft templates, appendices, table labels, disclaimer, and multi-perspective/check headings. Data, adversarial findings, perspective points, and source notes remain in their source language.
- Scheduling guide (`docs/scheduling.md`) for host-owned recurring `industry_track` runs with explicit `urls`/`feeds`.
- Environment-driven tests for the jobs-controller refusal, snapshots/sources/ledger integrity, URL/RSS tracking, Office conversion, service/command, and the opt-in preset.

### Fixed

- `ctx.jobs` may be mounted without a controller; `industry_report` and `company_scan(parallel: true)` now degrade with the reason instead of failing the whole call.
- Report/source provenance: truncated fetches, final URLs, and same-URL content changes are no longer silently collapsed.
- Engine-path provenance is disclosed: workspace evidence submitted inline is `originUnverified` by `dsh-research-report`; the result records that note.
- Deterministic adversarial/perspective note jobs are labeled accurately (no model review claim).
- `src/version.ts` now matches `package.json` and the version gate checks it.
- README no longer claims the attachment seam is image-only or that the plugin has no browser half.

### Changed

- README (five languages) and `docs/compatibility.md` document snapshots, source registration, URL/RSS, Office input, Web cards, the service/command, and the optional preset.
- `dshWorkshop` metadata/permissions updated for the expanded surface; compat matrix adds `0.3.0-rc.2`.
- `dsh-research-report` devDependency moves to 0.4.14 (frozen contract still compatible).

## [0.3.35] - 2026-12-15

### Fixed

- Security, correctness, documentation, and DSH 0.3.x compatibility fixes from the 2026-12-14 audit; peer dependencies aligned to the 0.3 line.
- Docs: the five-language README install comments no longer claim a stale npm-channel version; compatibility rows and peer ranges match the current `package.json`. No code/API change.

## [0.3.34] - 2026-12-13

### Changed

- Docs: the five-language README hero is now a **real tool-result-card screenshot** instead of an illustrative banner — `docs/assets/dsh-industry-research-tool-card-2026-12-13.png`, captured with Playwright from the live DeepSeek Harness `dsh-v0.3.0-rc.1` Web UI rendering a fixture session whose tool results are this plugin's genuine `industry_map` output (the repository's own committed 白酒 fixtures plus a chain authored from those notes). Because this repository ships no `samples/quickstart`, the fixture input is the smallest legal input constructed from the tool schema/README and is flagged `input_constructed: true` in the spec. `capture.json` and `screenshots.json` record the capture as `real: true` together with the session fixture, generation command, selectors, assertions and sha256. README version lines synced to 0.3.34. Generated banner/flow/demo images stay in docs/assets. No code/API change.

## [0.3.33] - 2026-12-13

### Changed

- Image assets are now labelled as **Illustrative mockup** (frames rendered from real command output, not screenshots): README captions/alt text were corrected, and `capture.json`/`screenshots.json` record the illustrative flag. No code/API change.

## [0.3.32] - 2026-12-13

### Changed

- README language filenames switched from `README.<lang>.md` to `README-<lang>.md` so the npm package page selects `README.md` (npm takes the alphabetically last `README*` file). Five-language switch links, `package.json#files`, and packaging checks were updated accordingly. No code/API change.

## [0.3.31] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-rc.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.3.30] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-alpha.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-alpha.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

- Compatibility: declare DeepSeek Harness 0.2.3-alpha.4 support (>=0.2.3-0 <0.3.0-0 in engines.dsh and every @deepseek-ai/dsh-* peer range) and refresh README verification stamps.

### Changed

- **Systemic release hygiene.** `engines.dsh` is now the single tested range `>=0.2.2-0 <0.3.0` (three overlapping 0.2.x clauses collapsed into one) and `engines.node` follows the host: `^24.22.3 || >=26.13.1`. `compat.yml` matrix-tests DSH `0.2.2-rc.5` (npm latest) and `0.2.3-alpha.4` (npm alpha) on Node 24, and the READMEs' `engines.dsh`/Node claims now match `package.json`. Added `scripts/check-version-sync.mjs` (`check:version`) and `scripts/check-published.mjs` (`check:published`). Peer `@deepseek-ai/dsh-*` ranges are intentionally left as-is (the host only gates on `engines.dsh`).

### Fixed

- **Source provenance is verified, not asserted.** `sourceRef` must now resolve to a registered `sources.json` ref or origin in chain validation, the report delivery contract, and the adversarial check; an unknown `S99` no longer ships as “来源 S99”.
- **Model notes and search snippets are typed.** `SourceEntry` carries `kind` (`model-note` / `search-snippet` / `fetched-page` / `workspace-file`); a `model-note` can never back a numeric value, and snippet-only citations are annotated in the report appendix, manifest, claims, and machine check.
- **Reports no longer leak absolute local paths.** Evidence and source-registry origins render root-relative in the report, appendix B, and manifest.
- README compatibility table now states one verified line (0.2.3-alpha.4), the correct `engines.dsh` key and full three-clause range, and the 0.2.3 peer clause; `dshWorkshop.compatibility.dshVersions` now lists 0.2.3-alpha.4 too.

## [0.3.29] - 2026-11-22

### Changed

- Marketplace display metadata: icon, localized title/description, author.

## [0.3.28] - 2026-11-22

- Compatibility: declare DeepSeek Harness 0.2.3-alpha.1 support (>=0.2.3-0 <0.3.0-0 in engines.dsh and every @deepseek-ai/dsh-* peer range) and refresh README verification stamps.

## [0.3.27] - 2026-11-18

### Changed

- Align with the 0.2.2-rc.4 host line and refresh the language READMEs.


## [0.0.1] - 2026-11-05

### Changed

- **Host 0.2.2 line support.** devDependencies move from 0.2.1-rc.2 to 0.2.2-rc.1, cordis to 4.1.0 / include 1.1.0 / loader 1.1.0, and schemastery to ~3.19.0 so a single copy resolves against `@deepseek-ai/dsh-llm` 0.2.2. `engines.dsh` appends `>=0.2.2-0 <0.3.0` (append-only) and `engines.node` becomes `^22.19.0 || >=24.9.0`.

### Fixed

- **Tool dispatch uses the 0.2.2 batch executor.** `ctx.tools.execute()` now takes `{ calls, signal }` with JSON-encoded `arguments` and settles `{ results }`; the native executor is mounted in the test harness and listed in the loader composition rows because raw batch execution moved behind a pluggable executor in 0.2.2.
- **Loader composition surfaces row failures again.** cordis 4.1.0 settles a failed row on its fiber instead of rejecting `loader.await()`; the runner awaits every row fiber so a broken row fails loud.
- Add `@deepseek-ai/dsh-package-manifest`: `@deepseek-ai/dsh-llm` 0.2.2's published types import it but its manifest does not declare it.

## [0.3.23] - 2026-10-19

### Fixed

- **Percentage metrics now produce verifiable claims (issue #10).** The snapshot stores `value` and `unit` separately, but the claim text concatenated them (`57.9%`), which the evidence matcher could not find. Percentage claims now read `57.9（单位：%）` while non-percentage units keep the previous `10元` form; regression test covers the percent case.

## [0.3.22] - 2026-10-18

### Changed

- Move `tsdown`/`typescript` (and `@types/react` where present) from runtime dependencies to devDependencies. Git installs still build: pnpm installs devDependencies for a git dependency and runs `prepare`; npm tarballs ship the built `lib/`. The runtime tree no longer carries the build chain.

## [0.3.21] - 2026-10-18

### Changed

- Add a 1280×720 hero and a 960×540, 4-second terminal GIF rendered from the test run; `screenshots.json` is an object array and `capture.json` records the command.

## [0.3.20] - 2026-10-17

### Fixed

- **Background report/company jobs carry a SessionId owner and the originating tool call.** They passed the Agent object as `owner`, which the jobs service resolves through `agents.get()` and rejects with "has no live agent"; and they omitted `toolCall`, so the job was unlinked from the `tool_start` that created it. Both are fixed at the three `jobs.start` sites.
- Compatibility: `engines.dsh` -> `>=0.2.1-0 <0.3.0`; devDependencies to `0.2.1-rc.2`; add `@deepseek-ai/dsh-working-directory`.

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.3.19] - 2026-10-10

### Changed

- The README now carries the terminal demo and an animated version of it: the same
  real run, shown assembling line by line. The static image stays as the primary
  one, because a crawler or an assistant can read a PNG and cannot read a GIF.

  Both frames are that plugin's own output — the card is generated by running its
  code over its own fixture, not drawn by hand.


## [0.3.18] - 2026-10-05

### Changed

- Correct the release date in the previous section, which was stamped with the literal string `undefined` by the release stamper. No content or behaviour change; the version is bumped only because npm will not republish an existing version.


## [0.3.25] - 2026-11-05

## [0.3.17] - 2026-10-04

undefined

## [0.3.16] - 2026-10-04


### Changed

- Host pins move to `0.2.1-alpha.1`; re-verified against that host line. Every `@deepseek-ai/dsh-*` dev/test dependency now pins `0.2.1-alpha.1`, the `dshWorkshop.compatibility.dshVersions` timeline appends `0.2.1-alpha.1`, and the compatibility baseline in every README records the `dsh-v0.2.1-alpha.1` host. The declared host ranges (`engines.dsh` and the `peerDependencies` union) gain the `|| >=0.2.0-0 <0.3.0 || >=0.2.1-0 <0.3.0` clauses: the previous upper bound was `<0.2.0`, which under semver rejects every 0.2.x host, so the probe host itself was not installable. Nothing was narrowed — the `0.1.x` clauses are unchanged, in place and in order.

### Fixed

- The invalid-config and default-export composition regressions (`test/composition.spec.ts`) now fail for the *real* reason again. `cordis-plugin-loader` 1.0.6 dropped the failure surface `loader.await()` had in 1.0.4: the old body collected each `entry._await()` outcome and rejected with the single failure (or an `AggregateError`), while 1.0.6 only polls `entry._initTask || entry.fiber?.inertia`. `Entry._reload()` resolves `fiber.inertia` in the same turn it swallows the throw into `fiber._error`, so a row whose `apply` threw — an invalid `enabled`/`fetchTimeoutMs`/`strictTicker`, or a default-export wrapper with no `inject` — leaves nothing pending and `await()` resolves cleanly, which let both cases be judged purely on the downstream symptom (`industry_map` missing from the tools registry) instead of the cause. `scripts/loader-runner.mjs` now re-awaits every `FAILED` row through `Fiber.await()`, which still rethrows the stored error, and rethrows the first failure; `DSH_LOADER_RUNNER_NO_RETHROW=1` disables that walk for re-measurement only. `apply`, `Config`, and the runner's positive path are unchanged, and the suite additionally pins the causal chain: the rethrow happens before the registry check, so stderr must carry the real reason and must *not* carry the "tool is missing" symptom.

## [0.3.15] - 2026-09-25

### Changed

- Host pins move to `0.1.7-rc.2`; re-verified against that host line. Every `@deepseek-ai/dsh-*` dev/test dependency now pins `0.1.7-rc.2`, the `dshWorkshop.compatibility.dshVersions` timeline appends `0.1.7-rc.2`, and the compatibility baseline in every README records the `dsh-v0.1.7-rc.2` host. The declared host ranges (`engines.dsh` and the `peerDependencies` union) are deliberately **unchanged** — they already admit `0.1.7-rc.2`, and a range is what the manifest accepts, not what has been tested.

## [0.3.14] - 2026-09-24
### Changed

- Move the `@deepseek-ai/dsh-*` pins from `0.1.7-alpha.2` to `0.1.7-rc.1` and re-verify against that host line. `dshWorkshop.compatibility.dshVersions` records `0.1.7-rc.1` alongside the earlier lines, the five READMEs name `dsh-v0.1.7-rc.1`, and the compat workflow installs the `0.1.7-rc.1` host (`@deepseek-ai/dsh`, `dsh-base`, `dsh-headless`). The declared peer ranges and `engines.dsh` are deliberately **unchanged**: the existing four-clause union already admits `0.1.7-rc.1`, and the family convention keeps the declared range wider than the verified line. `0.1.7-rc.1` carries no plugin-facing seam change over `0.1.7-alpha.2` — the host's core packages differ only in their version fields — so no source or test expectation had to change.

## [0.3.13] - 2026-09-23

### Added

- `typecheck:checkout` (`tsc -p tsconfig.checkout.json --noEmit`) compiles the same `src` + `test` + `vitest.config.ts` program as `typecheck`, with the nine `@deepseek-ai/*` packages this repo imports re-pointed at the local harness checkout's built type faces instead of the installed published ones. The nine entries were derived from the imports under `src/` and `test/` and each mapped path was verified to exist; `--listFiles` resolves 83 program files from the checkout and none from `node_modules/@deepseek-ai`. It complements rather than replaces `typecheck` (installed published faces) and `typecheck:ci` (published faces, `skipLibCheck` off). `AGENTS.md`'s checks chain and ruler note now name all three rulers.

### Changed

- Move the verified baseline to the published `0.1.7-alpha.2` line: every `@deepseek-ai/*` dev/test pin moves from `0.1.6-alpha.2` to `0.1.7-alpha.2` (11 packages), and the dev carets converge on what that line declares — `@deepseek-ai/cordis` `^4.0.2` → `^4.0.4`, `@deepseek-ai/schemastery` `^3.18.2` → `^3.18.4`. The tree now resolves exactly one `schemastery` copy (3.18.4), so the two-copy `Volatile` typing split cannot occur here. The seven remaining `0.1.5-rc.2` lockfile entries are auto-installed peers of the type-only third-party devDependency `dsh-research-report@0.3.10`, whose own published peer range excludes `0.1.7` prereleases; that count is unchanged from the pre-migration baseline and it is not reachable from any `@deepseek-ai` pin this manifest declares.
- Every declared host range gains `|| >=0.1.7-0 <0.2.0` — `engines.dsh` and the three `@deepseek-ai/dsh-skill` / `dsh-skill-filesystem` / `dsh-tools` peer bands, which now read `>=0.1.2-rc.1 <0.2.0 || >=0.1.5-alpha.1 <0.2.0 || >=0.1.6-0 <0.2.0 || >=0.1.7-0 <0.2.0`. This is a correctness fix, not a tightening: under npm semver's prerelease rule a comparator set whose only prerelease comparators sit on earlier `[major, minor, patch]` tuples cannot admit a later alpha, so the three-clause band excluded the very host line this release targets. No existing segment moved and nothing was narrowed.
- `dshWorkshop.compatibility.dshVersions` records `0.1.7-alpha.2`; the five-language README compatibility rows name `dsh-v0.1.7-alpha.2` and quote the four-clause band; the `compat.yml` profile smoke installs the `0.1.7-alpha.2` CLI and bundle.
- `THIRD_PARTY_NOTICES.md`'s `@deepseek-ai/dsh-*` peer row gains the fourth clause. Its `cordis` `^4.0.2` and `schemastery` `^3.18.2` rows describe the peer carets and already matched `package.json`, so they are unchanged.

## [0.3.12] - 2026-09-22

### Fixed

- Correct `src/version.ts`, which still declared `0.3.10` after the `0.3.11` release. The release session is documented in `AGENTS.md` as bumping `package.json` **and** `src/version.ts` together; the second half did not happen, so the published `0.3.11` exported a `VERSION` that named the previous release. `VERSION` is re-exported from `src/index.ts`, so it is part of the package's public surface rather than an internal detail. No runtime behaviour changes.

## [0.3.11] - 2026-09-19

### Added

- `pnpm run check:lockfile` (`scripts/check-lockfile-drift.mjs`) fails fast when `package.json` and `pnpm-lock.yaml` disagree; the probe is read-only and the documented checks chain runs it alongside the other gates.

### Changed

- The release workflow now publishes through **npm trusted publishing** (OIDC) instead of the long-lived `NPM_TOKEN` secret: `setup-node` no longer sets `registry-url` (its empty `_authToken` line made the registry answer 404 on PUT), npm is upgraded to >= 11.5.1 before publishing, and the "NPM_TOKEN is not set -> skip" guard is gone so a missing publisher cannot turn a release into a silent no-op.
## [0.3.10] - 2026-09-18

### Changed

- Move the verified baseline to the published `0.1.6-alpha.2` line: the `@deepseek-ai/dsh-*` dev/test pins and the `compat.yml` CLI/bundle pins now target it, and the peer range gains a third clause (`>=0.1.6-0 <0.2.0`). The two existing clauses are unchanged, so no previously supported host line is dropped. `dshWorkshop.compatibility.dshVersions` is unchanged: it records the lines verified by a real profile install, and the `0.1.6-alpha.2` smoke runs in CI rather than having been observed here.
- Declare `dsh.manifestVersion: 1` and `engines.dsh` on the package manifest (same shape as the rest of the family).
- **The `ctx.researchReport` contract is now owned by `dsh-research-report` instead of mirrored here.** `AssembleReportRequest`, `AssembleReportResult`, `EvidenceInput`, and `ReportSectionInput` were hand-copied interfaces in `src/engine-bridge.ts`, kept in sync by convention alone — if the sibling changed its contract, nothing here would have failed until a real call misbehaved. They are now imported with `import type` from `dsh-research-report@0.3.10`, so a mismatch is a compile error. The import is type-only and erased by the build: `lib/index.js` still contains no reference to the package, so the runtime seam is exactly as optional as before and the published package gains no dependency.
- `company_scan` batch mode now reports a capability downgrade instead of degrading silently: with `parallel: true` and no mounted `ctx.jobs`, the value carries `degraded: { capability: 'ctx.jobs', reason }` and the rendered result states it. Previously the caller could only infer this from `mode: 'sequential'`, which is indistinguishable from never having asked for parallelism.

### Fixed

- The untyped `ctx.get(...)` results were bridged with `as unknown as`, which asserted a shape nobody checked: a service mounted under that name without the expected methods was accepted at lookup time and failed later inside the call path. `ctx.researchReport`, `ctx.web`, and `ctx.jobs` are now all proven by structural guards (`isResearchReportLike`, `isWebLike`, `isJobsLike`), so a wrong-shaped service takes the honest unmounted path — the builtin report fallback, or the loud mount guidance for `industry_track` and the marked sequential degrade for `company_scan` — instead of throwing from inside a call.
- Pin `@deepseek-ai/dsh-sandbox` to `0.1.6-alpha.2`. A stale `0.1.1-rc.2` was resolved for it while the rest of the tree moved to `0.1.6-alpha.2`; that old build imports `assertNever` from `@deepseek-ai/dsh-llm`, which `0.1.6-alpha.2` no longer exports, so importing `@deepseek-ai/dsh-tools` — and therefore the built entry — failed to link at all (`does not provide an export named 'assertNever'`). Also pin `@deepseek-ai/dsh-user-approval` to `0.1.6-alpha.2`, which was the same class of stale resolution and broke `typecheck:ci` with `TS2614: Module '"@deepseek-ai/dsh-llm"' has no exported member 'CallId'`.

### Docs

- Refresh the five-language README compatibility sections to the `0.1.6-alpha.2` baseline and the three-clause peer range; the same correction is applied to `THIRD_PARTY_NOTICES.md`, and `AGENTS.md` now records that the report contract has one owner and that the optional lookup is guarded rather than asserted.

## [0.3.9] - 2026-09-12

### Changed

- Rename the four translated READMEs to `README-<lang>.md`. npm selects the package-page readme as the first markdown file matching its `{README,README.*}` glob (`@npmcli/package-json`, publish path), and that glob order puts `README.<lang>.md` ahead of `README.md` — so npm was serving the Simplified-Chinese file for this package too (measured on 15/15 sampled packages of the family). The new names sit outside the glob, so the English source is served again. No content changed apart from the language-switcher link each translation holds to its siblings, and the repo readme gate still passes. Takes effect with the next release; an already-published version cannot gain a corrected readme retroactively.
- Pin the `@deepseek-ai/dsh-*` dev/test dependencies to the published `0.1.5-rc.2` line and record `0.1.5-rc.2` in `dshWorkshop.compatibility.dshVersions`; the monthly Compat workflow now runs against `0.1.5-rc.2`. The peer range `>=0.1.2-rc.1 <0.2.0 || >=0.1.5-alpha.1 <0.2.0` is unchanged, so no supported host line is dropped.

### Fixed

- The release workflow claimed provenance but never passed the flag: it runs `npm publish --access public`, and npm only attests a token-based publish when `--provenance` is given explicitly. The publish step is now `npm publish --access public --provenance`, matching the rest of the family. Takes effect from the next release; an already-published version cannot gain attestations retroactively.
## [0.3.8] - 2026-09-10

### Changed

- Pin the `@deepseek-ai/dsh-*` dev/test dependencies to the published `0.1.5-rc.1` line and record `0.1.5-rc.1` in `dshWorkshop.compatibility.dshVersions`; the monthly Compat workflow now runs against `0.1.5-rc.1`. The peer range `>=0.1.2-rc.1 <0.2.0 || >=0.1.5-alpha.1 <0.2.0` is unchanged, so no supported host line is dropped.

### Docs

- Refresh the five-language README compatibility baseline to `dsh-v0.1.5-rc.1` (verified 2026-09-10).

## [0.3.7] - 2026-09-09

### Fixed

- Retarget the test harness `SystemPrompt` config from the removed `persona` field to `personaPrefix` (host commit `40792330c0` split it into `personaPrefix`/`personaSuffix`), which unblocked `typecheck` and `typecheck:ci` on the 0.1.5-alpha.1 peers; no behavior change.

### Changed

- Move the published-dependency baseline to dsh `0.1.5-alpha.1`: devDependency pins, `dshWorkshop.compatibility.dshVersions`, and the `compat.yml` CLI/bundle pins now target that line, while the `@deepseek-ai/dsh-*` peer ranges keep both the 0.1.2-rc.1 and 0.1.5-alpha.1 lines; no behavior change.

### Docs

- Refresh the five-language README Compatibility sections, AGENTS.md, and THIRD_PARTY_NOTICES.md to the verified `dsh-v0.1.5-alpha.1` baseline and the composite peer range; no behavior change.


## [0.3.6] - 2026-09-08

### Docs

- Repair GBK mojibake in historical CHANGELOG entries (em/en dashes, arrows, comparison signs, and two mangled Chinese taxonomy terms) and drop the hard-coded Chinese disclaimer prefix from the EN/ES/PT/HI README headlines; all restorations match the clean pre-corruption text; no behavior change.


## [0.3.5] - 2026-09-07

### Docs

- Fix the DSH plugin badge URL: shields.io rejects the four-segment static badge form with "404 badge not found"; the label now uses the documented double-dash form (`dsh--plugin`), rendering identically; no behavior change.


## [0.3.4] - 2026-09-07

### Fixed

- Align the `@deepseek-ai/dsh-*` peer ranges to `>=0.1.2-rc.1 <0.2.0`: the older `>=0.1.0-rc.8 <0.2.0` band resolved to only the `0.1.0-rc.8` prerelease under registry-driven resolution and broke fresh tarball installs; no behavior change.

### Docs

- Refresh the five-language README support-version wording: the verified GitHub tag `dsh-v0.1.3-alpha.1` now leads the compatibility claim, while npm `0.1.2-rc.1` stays the published dependency-pin line (peers `>=0.1.2-rc.1 <0.2.0`); no behavior change.


## [0.3.3] - 2026-09-04

### Changed

- Align the devDependency pins to the published dsh `0.1.2-rc.1` line, move the compat CI harness probes from `0.1.1-rc.2` to `0.1.2-rc.1`, refresh the stale alpha.3 references in AGENTS.md/THIRD_PARTY_NOTICES/test comments, drop the unused `@deepseek-ai/dsh-attachment` devDependency, and repair the corrupted em-dash in the package description; no behavior change.

## [0.3.2] - 2026-09-02

### Changed

- Align the devDependency pins to the published dsh 0.1.2-alpha.5 line and re-verify the adaptation claims; no behavior change.

## [0.3.1] - 2026-09-01

### Changed

- Upgrade the `@deepseek-ai/dsh-*` devDependency family from `0.1.1-rc.2` to `0.1.2-alpha.3` (DeepSeek Harness alpha.3); the `@deepseek-ai/cordis` and `@deepseek-ai/schemastery` devDependencies align to `^4.0.2` / `^3.18.2`. The `dsh-tools` / `dsh-skill` / `dsh-skill-filesystem` peer dependencies remain `>=0.1.0-rc.8 <0.2.0`.
- Derive the test call id from the `ToolExecution['callId']` contract (`test/call-id.ts`) and a local opaque identity in `scripts/loader-runner.mjs` instead of importing the dsh-llm `CallId` brand, which the alpha.2 host renamed to `ToolCallId`; the dual-ruler brand keeps both the typed harness and the plain-Node Loader runner green on both published lines.

## [0.3.0] - 2026-08-26

### Added

- Multi-perspective bull/bear debate synthesis in `industry_report`: `synthesizePerspectives` deterministically derives bull and bear perspective points from the loaded artifacts and evidence, `renderPerspectivesNote` writes a `perspectives-note.md` artifact (appended to the SHA-256 ledger), and the report result gains a `perspectives` outcome — a forked subagent job when `ctx.jobs` is mounted, otherwise `skipped(jobs unavailable)`.

### Fixed

- Serialize `recordVersion` writes in the artifact version ledger (`src/versions.ts`): each path's ledger appends are chained through a per-path promise tail so a read never observes a torn write and no record is lost to a stale read when the report flow and its background jobs (red review, bull/bear debate) append `versions.jsonl` concurrently.

## [0.2.0] - 2026-08-23

### Added

- Deterministic `chain.json` → SVG network renderer (`src/chain-svg.ts`): tier-column layout, directed arrow edges, and dual-rule bottleneck detection (funnel: in-degree ≥ 2 and out-degree ≤ 1; hub: in-degree ≥ 2 and out-degree ≥ 2) with highlight colors. `industry_map` gains a `renderSvg` flag that writes `chain.svg` beside `chain.json` and returns the bottleneck summary; all user text is XML-escaped and the output is byte-stable for the same input.
- Status assertions with dates: chain nodes and company cards may carry a `status` (`public`/`private`/`acquired`/`IPO`) that must carry a non-future `statusAsOf`; missing or future dates fail validation loud.
- Price discipline and ticker validation: company cards accept sourced `metrics` (every value requires `source` + `asOf`) and a `ticker` checked against built-in formats (A-share 6 digits, US 1–5 letters, HK 1–5 digits), with the `scan.strictTicker` config exemption.
- Research depth routing (`src/depth.ts`): `industry_map` / `industry_track` / `company_scan` accept a `depth` argument (quick/standard/comprehensive, default standard) that deterministically scales web collection — quick uses minimal source counts, comprehensive uses maximum — with loud failure out of range.
- Per-company scan failure isolation: `company_scan` accepts a `companies` batch argument; one company's failure (bad file, path escape, validation) no longer aborts the batch and is reported in a `failures` list with its reason while the rest produce normally.
- Artifact version ledger (`src/versions.ts` + `versions.jsonl` at the industry root): `industry_map` / `company_scan` / `industry_report` append a root-relative path + SHA-256 + injected timestamp + change type on every artifact write; artifact reads verify against the ledger and fail loud on a hash mismatch (unrecorded artifacts are skipped).
- Built-in industry taxonomy anchor table (`src/taxonomy.ts`, 国民经济行业分类 大类 code-name-keywords); chain nodes may declare a `taxonomyCode` that must hit the table, with loud failure for unknown codes.
- Evidence category labels: timeline entries may carry an `evidenceCategory` (`confirmed-catalyst` / `market-narrative` / `forum-buzz` / `technical-confirmation` / `macro-amplifier` / `background-noise`) validated on write; the auto-draft groups timeline entries by category.
- Delivery contract validation (`validateDeliveryContract`): `industry_report` runs a deterministic pre-production check (complete blocks, status assertions with dates, value assertions with source + asOf, no placeholder residue) and fails loud instead of emitting a half-assembled report.
- Research-state memory (`src/research-state.ts` + `research-state.json` per industry): `industry_map` / `industry_track` persist the last run's depth, latest artifact hashes, source URLs, evidence-category counts, gaps, and an injected timestamp, and return a deterministic "vs last run" delta (new/removed sources, unchanged evidence); a corrupt state fails loud and the write is registered in `versions.jsonl`.
- Red-team adversarial review (`src/adversarial.ts`): `industry_report` runs the deterministic `adversarialCheck` machine-check baseline (dead evidence links, unsourced/undated numbers, statuses without dates) and, when `ctx.get('jobs')` is mounted, spawns a devil's-advocate review job that writes `red-review-note.md`; without `jobs` it records `review: skipped(jobs unavailable)`.
- Per-company parallel scan: `company_scan` batch mode accepts `parallel` (default false); with `parallel: true` and a mounted `ctx.jobs` it fans each company out into an independent job with failure isolation and reports the execution `mode`, otherwise it falls back to the sequential path.

### Deviations

- **chain.json Slot client visualization UI** — needs a new client face plus packaging changes; the deterministic `chain.svg` artifact already covers the core value.
- **Industry-expert subagent team (model orchestration)** — covered by failure isolation, depth routing, and adversarial review; a full model team exceeds this repo's determinism-first principle.
- **Exa external retrieval service** — third-party API dependency, out of scope.
- **Skill self-evolution (Hermes shadow agent)** — exceeds the DSH skill-provider mechanism.

## [0.1.3] - 2026-08-23

### Added

- `verify:skills` gate (`scripts/check-skills.mjs` + `test/skills.spec.ts`): every packaged skill must carry `name`/`description` frontmatter and resolve its cited `references/*.md`; wired into the CI gates.
- Tool triple-interface assertions (`test/tools.spec.ts`): schema + canonical value + content blocks asserted together for all four tools through the real registry.
- Web degradation tests (`test/web.spec.ts` + `test/track.spec.ts`): per-request timeout signal firing, caller-cancel signal propagation, machine-routable web error codes, `requireWeb` fail-closed, and search-provider throw fail-closed.

### Changed

- Harden the illegal-config negatives: `track.maxResultsPerTopic` and `scan.maxFileBytes` / `scan.maxFigureCandidates` out-of-range now have unit and Loader-level regression cases.
- Add a fiber-dispose assertion proving the four tools and both skills disappear from the authoritative registries after `dispose()` (HMR-safety), plus a direct `'default' in builtEntry === false` assertion on the shipped bundle.

## [0.1.2] - 2026-08-22

### Changed

- Upgrade the `@deepseek-ai/dsh-*` dependency family from `0.1.0-rc.8` to `0.1.1-rc.2` (DeepSeek Harness rc2): the eight dev peers (`dsh-agent`, `dsh-llm`, `dsh-session`, `dsh-skill`, `dsh-skill-filesystem`, `dsh-system-prompt`, `dsh-tools`, `dsh-web`) stay exact-pinned at `0.1.1-rc.2`; the `dsh-tools` / `dsh-skill` / `dsh-skill-filesystem` peer dependencies remain `>=0.1.0-rc.8 <0.2.0` (no rc2-only API is required). `@deepseek-ai/cordis` and non-dsh dependencies are unchanged.
- `dshWorkshop.compatibility.dshVersions` now declares `0.1.1-rc.2`; the workspace `minimumReleaseAgeExclude` broadens to the whole `@deepseek-ai/*` scope so the freshly published rc2 family resolves.
- Five-language READMEs, `AGENTS.md`, and `THIRD_PARTY_NOTICES.md` state the rc2 peer family; `compat.yml` installs the CLI and `dsh-base` / `dsh-headless` at `0.1.1-rc.2`.

## [0.1.1] - 2026-08-21

### Changed

- Upgrade the `@deepseek-ai/dsh-*` dependency family from `0.1.0-rc.6` to `0.1.0-rc.8` (DeepSeek Harness rc8): the `dsh-tools` / `dsh-skill` / `dsh-skill-filesystem` peer dependencies now declare `>=0.1.0-rc.8 <0.2.0`, and the rc.8 dev peers (`dsh-agent`, `dsh-llm`, `dsh-session`, `dsh-skill`, `dsh-skill-filesystem`, `dsh-system-prompt`, `dsh-tools`, `dsh-web`) stay exact-pinned. `@deepseek-ai/cordis` and non-dsh dependencies are unchanged.
- Five-language READMEs, `AGENTS.md`, and `THIRD_PARTY_NOTICES.md` state the rc.8 peer family; the session-event design note is restated for the rc.8 session envelope (the durable record is the workspace artifacts; model-visible tool results ride the durable `tool/result` session event; observability rides the typed Cordis events).
- `compat.yml` profile smoke installs the CLI and `dsh-base` / `dsh-headless` at `0.1.0-rc.8`, and the workspace `minimumReleaseAgeExclude` pins the rc.8 peer family.

## [0.1.0] - 2026-08-19

### Added

- Industry/company research domain pack: four workspace-bound tools and two methodology skills.
- `industry_map` — validate and persist an industry chain map (`chain.json`): upstream/midstream/downstream nodes, edges, and metric slots where every value requires a `sourceRef` (unsourced values are rejected; value-less slots are explicit gaps). Seed notes/files and an optional `ctx.web` digest are registered as citable sources (`sources.json`).
- `industry_track` — public-source policy/news tracking over the official `ctx.web` seam (never a hand-rolled fetch): per-topic search, host allow/block lists, `since` filtering, bounded snapshot fetches with SHA-256 provenance hashes, and append + dedupe into `timeline.jsonl` with a retention cap. Fails loud when `ctx.web` is unmounted or `offline: true`.
- `company_scan` — company cards (`card.json` + `card.md`) from user-supplied workspace data files (hashed, with Markdown outlines and figure-candidate lines so every number cites a file and a line) plus an optional `ctx.web` citation complement. Text formats only in v1 (no PDF).
- `industry_report` — report assembly with two paths: the frozen-contract `ctx.researchReport` engine (`assemble` → sealed directory + per-claim verdicts) when mounted, or an honest builtin fallback (`reports/<YYYYMMDD-HHmmss>/report.md` + `manifest.json` with a SHA-256 source-traceability table, claims marked `unverified`, `engine: 'builtin-fallback'`).
- Methodology skills `industry-research-method` and `company-research-method` (chain decomposition, supply/demand discipline, sourcing and gap-declaration discipline, compliance wording) published from the packaged `skills/` directory.
- Typed Cordis events `industry-research/map`, `industry-research/track`, and `industry-research/report` emitted after each committed artifact.
- Fail-loud Schemastery config (`industryRoot`, `fetchTimeoutMs`, `timelineMaxEntries`, `sourceAllowlist`/`sourceBlocklist`, `offline`, `skillsDir`, `track.*`, `scan.*`); vitest suites over the real 0.1.0-rc.6 `Context`/`Session`/`ToolRuntime`/`SkillRegistry`/`WebRuntime`; a keyless offline end-to-end suite over the 白酒 fixtures.
