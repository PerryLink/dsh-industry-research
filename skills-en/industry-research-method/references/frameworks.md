# Industry research frameworks (industry-research-method reference)

Load this on demand for supply-demand framing and common chain templates.

## Supply-demand framing

Every industry judgment rests on checkable facts on both sides:

- **Demand**: end-consumption volume/value from an industry association, statistical bureau, or leading-company disclosure; list each driver. Every number carries value, unit, source, and `asOf`.
- **Supply**: capacity, output, inventory, imports/exports; note "capacity ≠ output".
- **Price and spread**: record sourced price points only; do not forecast.
- **Policy**: entries from the `industry_track` timeline, with issuer and effective scope.

Label judgments as judgments ("the researcher believes...") and keep them out of the evidence section.

## Common chain templates

### Manufacturing / consumer (e.g. baijiu, appliances)

- Upstream: raw materials, packaging, energy, equipment.
- Midstream: manufacturing by process/category, brands, OEM.
- Downstream: distributors, KA/supermarkets, e-commerce, catering/special channels, exports.

### TMT / internet

- Upstream: chips/hardware, cloud infrastructure, content/IP.
- Midstream: platforms, product R&D, operations and distribution.
- Downstream: end users, advertisers, enterprises, developer ecosystems.

### Healthcare

- Upstream: APIs, CXO, device components.
- Midstream: innovative/generic drugs, devices, vaccines.
- Downstream: hospitals, pharmacies, distributors, public/private payers.

## Metric-slot suggestions

- Upstream: capacity, output, price points, self-sufficiency.
- Midstream: market size, CR5/concentration, gross-margin range, utilization.
- Downstream: channel mix, end-market growth, inventory turns.

Write `key` first; add `value` + `sourceRef` + `asOf` only after finding a source.
