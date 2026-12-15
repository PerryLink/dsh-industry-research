# Scheduled refresh with URL/RSS tracking

The plugin does not own a timer or a scheduler. It exposes `industry_track` (including explicit `urls` and RSS/Atom `feeds`) and lets the host's scheduling capability own recurrence, ownership, and delivery. The default is still foreground; optional `industry_track({ background: true })` requires a jobs controller and returns a job id for the host scheduler to poll.

## What to schedule

Run a prompt that calls `industry_track` with explicit sources instead of a broad search, for example:

```text
Use industry_track for 白酒 with:
  urls: ["https://example.gov.cn/policy/123"]
  feeds: ["https://example.org/baijiu.xml"]
  topics: []
  since: "2026-01-01"
After it finishes, report new entries, same-URL content changes, failed fetches,
and search/fetch truncation. Do not invent entries for failed sources.
```

- `topics: []` prevents a search when you only want the explicit sources.
- `since` filters by the source publication date; undated sources stay candidates and are reported as undated.
- Same-URL content changes append a new timeline version with `contentChangedFrom`; failed refetches do not overwrite existing snapshot evidence.
- Bounded snapshots follow `track.storeSnapshots` and `track.maxSnapshotBytes`.

## Host setup

The host's schedule tool is the owner of the timer and target. Create the schedule on the profile/session that should receive the result, and make sure that session has `ctx.web` and the tool set. A schedule that targets a fresh session needs a profile whose preset exposes the industry-research pack.

For a profile that mounts the optional research preset, apply `presets/industry-research.patch.yml` first (see the README) so the scheduled prompt has the research tools and skills. The optional preset is not applied by default.

## Limits and compliance

- The plugin does not create, modify, or delete schedules; only the user or a host command does that.
- The default `industry_track` path is foreground and bounded by `track.maxFetchesPerCall`, `track.maxResultsPerTopic`, and `fetchTimeoutMs`; the optional `background: true` mode uses the same budgets inside a job and requires a controller.
- Scheduling does not bypass source allow/block lists, `offline`, or untrusted-content rules.
- This is research support, not investment advice; do not use it for real-time alerts or trading.
- Paid or login-walled sources must be exported by the user and passed as workspace data.
