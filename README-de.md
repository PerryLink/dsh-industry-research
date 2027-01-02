# dsh-industry-research

**Machen Sie Branchen- und Unternehmensresearch zu einer prüfbaren Beweiskette — jede Zahl trägt Quelle und Datum, und jede Datenlücke wird explizit ausgewiesen.**

Ein DeepSeek-Harness-Domain-Pack für Branchen- und Unternehmensresearch: 5 Workspace-Tools, 2 zweisprachige Methodik-Skills und ein Append-only-Artefaktbuch `versions.jsonl`. Jede werttragende Kennzahl erfordert eine registrierte `sourceRef`; fehlende Werte bleiben explizite Lücken.

> Kompatibilität: DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · Lizenz `Apache-2.0`

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

```sh
dsh plugin --profile web add dsh-industry-research
```

![dsh-industry-research Tool-Karte in der DSH Web-UI mit industry_map](docs/assets/dsh-industry-research-tool-card-2026-12-13.png)

## Überblick

`dsh-industry-research` strukturiert Branchenresearch als wiederholbare Pipeline: Quellen registrieren und Wertschöpfungsketten modellieren, öffentliche Politik- und Nachrichtenquellen versioniert verfolgen, Unternehmensdateien zu Kurzprofilen scannen und einen prüfbaren Bericht zusammenstellen. Mit `dsh-research-report` erfolgt die Versiegelung über `ctx.researchReport`, andernfalls ehrlich gekennzeichnet als `engine: 'builtin-fallback'`.

![Architekturdiagramm von dsh-industry-research](docs/assets/dsh-industry-research-flow-v5-light.svg)

## Schnellstart

1. **Installation** (Profil anschließend neu starten):

   ```sh
   dsh plugin --profile web add dsh-industry-research
   # Git-Kanal: dsh plugin --profile web add github:PerryLink/dsh-industry-research
   ```

2. **Minimale Konfiguration** (funktioniert standardmäßig):

   ```yaml
   - insert:
       - id: dsh-industry-research
         name: dsh-industry-research
         config:
           industryRoot: industry-research
           offline: false
   ```

3. **Prüfung & Deinstallation**:

   ```sh
   dsh --profile web --dump-config | grep dsh-industry-research
   # Deinstallation: dsh plugin --profile web remove dsh-industry-research
   ```

## Kernfunktionen

- **`industry_source`**: registriert öffentliche URLs (über `ctx.web`) oder Workspace-Dateien als `S<n>` mit SHA-256 in `sources.json`.
- **`industry_map`**: erstellt Upstream/Midstream/Downstream-Ketten (`chain.json`) mit verpflichtender `sourceRef` und optionalem `chain.svg` (`renderSvg: true`).
- **`industry_track`**: verfolgt Themen, explizite URLs und RSS/Atom-Feeds über `ctx.web` in `timeline.jsonl` (`background: true` unterstützt).
- **`company_scan`**: scannt Text-/Tabellendateien (sowie Office-Formate mit `ctx.officeKit`) in `card.json` + `card.md` (einzeln oder im Batch).
- **`industry_report`**: prüft `versions.jsonl`-Hashes, Liefervertrag und Bull/Bear-Checks und versiegelt oder schreibt `builtin-fallback`-Berichte.
- **Zweisprachige Skills & Oberflächen**: umfasst `industry-research-method`, `company-research-method`, `ctx.industryResearch`, `/industry-research` und Web-Tool-Karten.

## Konfiguration

Die 10 wichtigsten Schlüssel folgen unten; alle **17 Schlüssel** stehen in [docs/configuration.md](docs/configuration.md).

| Schlüssel | Standard | Bedeutung |
|---|---|---|
| `enabled` | `true` | Hauptschalter (`false` deaktiviert das Mounting) |
| `industryRoot` | `industry-research` | Wurzelverzeichnis für Artefakte |
| `fetchTimeoutMs` | `20000` | Zeitlimit pro `ctx.web`-Abruf (ms) |
| `timelineMaxEntries` | `500` | Maximale Einträge pro Branche in `timeline.jsonl` |
| `sourceAllowlist` | `[]` | Erlaubte Quell-Hosts (leer = alle erlaubt) |
| `sourceBlocklist` | `[]` | Blockierte Quell-Hosts (hat Vorrang vor Allowlist) |
| `offline` | `false` | Offline-Modus ausschließlich mit lokalen Workspace-Daten |
| `skillsDir` | *(nicht gesetzt)* | Explizites Überschreiben des Skills-Verzeichnisses |
| `skillsLocale` | `zh` | Sprache der Methodik-Skills: `zh` oder `en` |
| `reportLocale` | `zh` | Sprache der festen Berichtsbausteine: `zh` oder `en` |

## FAQ

- **Wo liegen die Daten?** Unter `<workspace>/<industryRoot>/`; keine Zugangsdaten, Netzwerkzugriffe nur über `ctx.web`, mit `offline: true` vollständig offline.
- **Was passiert ohne `ctx.web` oder `ctx.researchReport`?** Keine stillen Fehler: klare Fehlermeldung oder `builtin-fallback` mit `unverified`-Kennzeichnung.
- **Werden PDFs direkt gelesen?** Nein, bitte vorab in Text oder CSV umwandeln.

## Sicherheitsgrenzen

- **Workspace-Isolation**: Einzelpfad-Validierung und zweiseitige `path.resolve`-Prüfung gegen Pfadausbruch.
- **Herkunft per Konstruktion**: SHA-256 je Quelle; unbelegte Kennzahlen schlagen bei der Validierung fehl.
- **Nur Research**: Tools, Karten und Berichte weisen ausdrücklich darauf hin, dass keine Anlageberatung erfolgt.

## Berechtigungen & Daten

- **Deklarierte Berechtigungen**: `fs:workspace-write`, `network:ctx-web-only`, `session:read`, `native-code:none`.
- **Telemetrie**: keine (siehe [PRIVACY.md](PRIVACY.md)).

## Bekannte Einschränkungen

- Cordis-Events landen nicht im Sitzungslog; der dauerhafte Zustand liegt in den Workspace-Artefakten und `versions.jsonl`.
- Kein direkter PDF-Parser; Auto-Entwürfe sind mechanisch zusammengesetzt.

## Interoperabilität

- Minimale Injection `inject = ['skills', 'tools']`; keine Waterfall-Listener oder HTTP-Routen.
- Zeitgesteuerte Läufe übernimmt der Host-Scheduler (siehe [docs/scheduling.md](docs/scheduling.md)).

## Kompatibilität

| Dimension | Status |
|---|---|
| Harness | DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (siehe [docs/compatibility.md](docs/compatibility.md)) |
| Node | `^24.22.3 \|\| >=26.13.1` (ESM) |
| Plattform | Plattformübergreifend (TypeScript-Host + optionale Web-Tool-Karten) |
| Optionale Dienste | `ctx.web`, `ctx.researchReport`, `ctx.jobs`, `ctx.officeKit`, `ctx.commands` |

## Entwicklung & Ökosystem

```sh
pnpm install
pnpm run typecheck && pnpm run typecheck:ci
pnpm test && pnpm run build
pnpm run verify:self-contained && pnpm run verify:artifacts
pnpm run verify:readme-sync && pnpm run verify:skills
```

## Familie & Danksagung

Teil der PerryLink-Plugin-Familie für DeepSeek Harness — vollständiger Katalog in [docs/family.md](docs/family.md). Lizenziert unter [Apache License 2.0](LICENSE).
