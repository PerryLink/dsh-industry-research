# dsh-industry-research

**Transformez la recherche sectorielle en chaîne de preuves vérifiable : chaque chiffre porte sa source et sa date, et chaque lacune est déclarée explicitement.**

Pack sectoriel et d'analyse d'entreprises pour DeepSeek Harness : 5 outils de workspace, 2 skills méthodologiques bilingues et un registre d'artefacts en ajout seul `versions.jsonl`. Chaque métrique chiffrée exige une référence `sourceRef` enregistrée, et les valeurs manquantes restent des lacunes explicites.

> Compatibilité : DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · Licence `Apache-2.0`

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

```sh
dsh plugin --profile web add dsh-industry-research
```

![Carte d'outil dsh-industry-research dans l'interface Web DSH affichant industry_map](docs/assets/dsh-industry-research-tool-card-2026-12-13.png)

## Présentation

`dsh-industry-research` structure la recherche sectorielle en pipeline rejouable : enregistrement des sources et cartographie de la chaîne de valeur, suivi des politiques et actualités publiques, analyse de fichiers d'entreprise en fiches synthétiques et assemblage d'un rapport vérifiable. Si `dsh-research-report` est monté, les rapports sont scellés via `ctx.researchReport` ; sinon, le repli intégré écrit des artefacts versionnés étiquetés `engine: 'builtin-fallback'`.

![Diagramme d'architecture de dsh-industry-research](docs/assets/dsh-industry-research-flow-v5-light.svg)

## Démarrage rapide

1. **Installation** (redémarrer le profil pour activer) :

   ```sh
   dsh plugin --profile web add dsh-industry-research
   # canal git : dsh plugin --profile web add github:PerryLink/dsh-industry-research
   ```

2. **Configuration minimale** (fonctionne par défaut) :

   ```yaml
   - insert:
       - id: dsh-industry-research
         name: dsh-industry-research
         config:
           industryRoot: industry-research
           offline: false
   ```

3. **Vérification et désinstallation** :

   ```sh
   dsh --profile web --dump-config | grep dsh-industry-research
   # Désinstallation : dsh plugin --profile web remove dsh-industry-research
   ```

## Capacités principales

- **`industry_source`** : enregistre une URL publique (via `ctx.web`) ou un fichier du workspace dans `sources.json` avec référence `S<n>` et empreinte SHA-256.
- **`industry_map`** : construit des graphes amont/milieu/aval (`chain.json`) avec `sourceRef` obligatoire sur les métriques chiffrées et rendu `chain.svg` (`renderSvg: true`).
- **`industry_track`** : suit les politiques et actualités via recherche `ctx.web`, URLs explicites et flux RSS/Atom dans `timeline.jsonl` (`background: true` pris en charge).
- **`company_scan`** : analyse les fichiers texte/tabulaires (et Office si `ctx.officeKit` est monté) en `card.json` + `card.md` (simple ou lot).
- **`industry_report`** : vérifie les empreintes `versions.jsonl`, le contrat de livraison et les contrôles bull/bear avant scellement ou sortie `builtin-fallback`.
- **Skills bilingues et surfaces** : inclut `industry-research-method`, `company-research-method`, `ctx.industryResearch`, `/industry-research` et les cartes Web.

## Configuration

Les 10 clés principales sont ci-dessous. Voir [docs/configuration.md](docs/configuration.md) pour les **17 clés** complètes.

| Clé | Défaut | Signification |
|---|---|---|
| `enabled` | `true` | Interrupteur principal (`false` désactive le montage) |
| `industryRoot` | `industry-research` | Répertoire racine des artefacts |
| `fetchTimeoutMs` | `20000` | Délai maximal par requête `ctx.web` (ms) |
| `timelineMaxEntries` | `500` | Nombre maximal d'entrées par secteur dans `timeline.jsonl` |
| `sourceAllowlist` | `[]` | Liste blanche d'hôtes autorisés (vide = tout autoriser) |
| `sourceBlocklist` | `[]` | Liste noire d'hôtes bloqués (prioritaire sur la liste blanche) |
| `offline` | `false` | Mode hors ligne utilisant uniquement le workspace local |
| `skillsDir` | *(non défini)* | Surcharge explicite du répertoire de skills |
| `skillsLocale` | `zh` | Langue des skills méthodologiques : `zh` ou `en` |
| `reportLocale` | `zh` | Langue des sections fixes du rapport : `zh` ou `en` |

## FAQ

- **Où sont stockées les données ?** Dans `<workspace>/<industryRoot>/`. Aucun identifiant stocké ; tout accès réseau passe par `ctx.web`, et `offline: true` coupe tout appel réseau.
- **Que se passe-t-il si `ctx.web` ou `ctx.researchReport` est absent ?** Aucune défaillance silencieuse : erreur explicite ou repli `builtin-fallback` marqué `unverified`.
- **Peut-il lire directement des PDF ?** Non ; convertissez d'abord les PDF en texte ou CSV.

## Limites de sécurité

- **Isolation du workspace** : noms validés en segment unique et double vérification `path.resolve`.
- **Traçabilité par construction** : chaque source porte un SHA-256 et tout chiffre sans source échoue à la validation.
- **Conformité recherche uniquement** : les outils, cartes et rapports précisent que la sortie ne constitue pas un conseil d'investissement.

## Permissions et données

- **Permissions déclarées** : `fs:workspace-write`, `network:ctx-web-only`, `session:read`, `native-code:none`.
- **Télémétrie** : aucune (voir [PRIVACY.md](PRIVACY.md)).

## Limites connues

- Les événements Cordis restent hors journaux de session ; l'état durable réside dans le workspace et `versions.jsonl`.
- Pas d'analyse PDF directe ; le brouillon automatique est mécanique et demande une rédaction finale fondée sur les preuves.

## Interopérabilité

- Injection minimale `inject = ['skills', 'tools']` ; aucun listener waterfall ni route HTTP.
- Planification déléguée à l'hôte (voir [docs/scheduling.md](docs/scheduling.md)).

## Compatibilité

| Dimension | Statut |
|---|---|
| Harness | DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (voir [docs/compatibility.md](docs/compatibility.md)) |
| Node | `^24.22.3 \|\| >=26.13.1` (ESM) |
| Plateforme | Multiplateforme (hôte TypeScript + cartes Web optionnelles) |
| Services optionnels | `ctx.web`, `ctx.researchReport`, `ctx.jobs`, `ctx.officeKit`, `ctx.commands` |

## Développement et écosystème

```sh
pnpm install
pnpm run typecheck && pnpm run typecheck:ci
pnpm test && pnpm run build
pnpm run verify:self-contained && pnpm run verify:artifacts
pnpm run verify:readme-sync && pnpm run verify:skills
```

## Famille et crédits

Membre de la famille de plugins DeepSeek Harness de PerryLink — catalogue complet dans [docs/family.md](docs/family.md). Licence [Apache License 2.0](LICENSE).
