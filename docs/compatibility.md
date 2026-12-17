# Compatibility

Declared compatibility for this plugin, quoted verbatim from `package.json`.
This file keeps no separate version matrix of its own.

## Host (`@deepseek-ai/dsh`) and Node

- `engines.dsh`: `>=0.2.2-0 <0.4.0-0`
- `engines.node`: `^24.22.3 || >=26.13.1`
- `peerDependencies` for DSH packages (grouped by identical range):
  - `>=0.1.2-rc.1 <0.2.0 || >=0.1.5-alpha.1 <0.2.0 || >=0.1.6-0 <0.2.0 || >=0.1.7-0 <0.2.0 || >=0.2.0-0 <0.4.0-0 || >=0.2.1-0 <0.4.0-0 || >=0.2.2-0 <0.4.0-0 || >=0.2.3-0 <0.4.0-0 || >=0.3.0-0 <0.4.0-0` — `@deepseek-ai/dsh-skill`, `@deepseek-ai/dsh-skill-filesystem`, `@deepseek-ai/dsh-tools`
- Other peers (not DSH releases): `@deepseek-ai/cordis` `^4.0.5-alpha.1 || ~4.2.0-alpha.3`, `@deepseek-ai/schemastery` `^3.18.5-alpha.1 || ~3.20.0-alpha.3`

## Client / host shape

- `dsh.client`: present (web) → five keyed `tool.call.toolview` cards plus the host tools/skills; host-only profiles still load the plugin without the browser face.

## Upgrade policy

- Minor follows the host: this plugin minor tracks the DSH minor line it targets.
- Patch = fixes: patch releases fix bugs/docs and never change the declared host ranges.
- Widening or narrowing a host range ships as a plugin minor.

## Verification

- `pnpm install`
- `pnpm run check` — aggregate gate, declared in `package.json`.
- `pnpm test` — `vitest run`
- The full `check` gate was run against DSH `0.3.0-rc.3` during this review; the weekly/profile Compat matrix smoke-tests `0.2.2-rc.5` (declared floor) and `0.3.0-rc.3` (latest tested).

## Known limitations

- The Compat matrix smoke-tests the declared floor and the latest tested host line; it does not test every release admitted by the ranges.
- Report boilerplate follows `reportLocale`; tool descriptions, tool-result rendering, adversarial findings, perspective points, and source data remain in their source language. The two methodology skills and Web cards ship in Chinese and English.
- PDF is not text-parsed; Word/Excel require the optional `ctx.officeKit`.
