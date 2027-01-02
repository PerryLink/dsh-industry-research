# dsh-industry-research

[![npm version](https://img.shields.io/npm/v/dsh-industry-research?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-industry-research)
[![CI status](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-industry-research/ci.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-industry-research/actions/workflows/ci.yml)
[![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE)
[![npm downloads](https://img.shields.io/npm/dm/dsh-industry-research?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-industry-research)
[![dshfind downloads](https://dshfind.com/api/badge/PerryLink/dsh-industry-research?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-industry-research?ref=badge)

**Convierte la investigación sectorial en una cadena de evidencia verificable: cada cifra lleva fuente y fecha, y cada vacío se declara de forma explícita.**

Un paquete de dominio de DeepSeek Harness para investigación sectorial y empresarial: 5 herramientas de espacio de trabajo, 2 skills metodológicas bilingües y un registro de artefactos `versions.jsonl` solo de anexado. Cada métrica numérica exige una referencia `sourceRef` registrada, los valores faltantes permanecen como huecos explícitos y las consultas salientes se ejecutan solo sobre fuentes públicas mediante `ctx.web` como apoyo de investigación.

<!-- automd:compat -->
> Compatibilidad: DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · Licencia `Apache-2.0` · Última verificación `dsh-v0.4.0-rc.1` (2026-12-24)
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Descargas acumuladas en npm: **21,983** (2026-08-19 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-08-19:2026-12-21/dsh-industry-research); conteo bruto de npm incl. CI/espejos/bots)
<!-- /automd:npm-downloads -->

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

```sh
dsh plugin --profile web add dsh-industry-research
```

![Real tool card screenshot of dsh-industry-research in DeepSeek Harness Web UI showing expanded industry_map input and real output](docs/assets/dsh-industry-research-tool-card-2026-12-13.png)

*Captura real (2026-12-13, DSH `dsh-v0.3.0-rc.1` Web UI): tarjetas reales de `industry_map`, `company_scan` e `industry_report` ejecutándose sobre los fixtures de baijiu del repositorio. Solo para investigación, no constituye asesoramiento de inversión.*

*Plugin comunitario, sin afiliación con DeepSeek. Repositorio canónico: <https://github.com/PerryLink/dsh-industry-research> ([espejo en Gitee](https://gitee.com/perrylink/dsh-industry-research)).*

## Qué es

`dsh-industry-research` estructura la investigación sectorial en un flujo reproducible: registra fuentes y construye un grafo de cadena de valor, rastrea políticas públicas y noticias en una línea temporal versionada, escanea archivos de empresas en fichas rápidas estructuradas y ensambla un informe verificable. Cada métrica con valor debe referenciar una `sourceRef` registrada, y los datos ausentes quedan como huecos explícitos. Cuando `dsh-research-report` está montado, los informes se sellan mediante `ctx.researchReport`; de lo contrario, el respaldo integrado escribe artefactos versionados etiquetados con `engine: 'builtin-fallback'`.

![dsh-industry-research architecture diagram showing industry_map, industry_track, and company_scan feeding the SHA-256 evidence registry, industry_report contract gate, dual output paths, and versions.jsonl ledger](docs/assets/dsh-industry-research-flow-v5-light.svg)

*Arquitectura: tres fuentes (`industry_map` / `industry_track` / `company_scan`) → registro de evidencia SHA-256 → compuerta contractual `industry_report` → salida dual (sellado `ctx.researchReport` o `builtin-fallback`), respaldado por `versions.jsonl` verificado por hash.*

## Inicio rápido

1. **Instalar** (se recomienda npm; reinicia el perfil para activar):

   ```sh
   # Canal npm (recomendado)
   dsh plugin --profile web add dsh-industry-research
   # Canal git (commit fijado o último main)
   dsh plugin --profile web add github:PerryLink/dsh-industry-research
   ```

2. **Configuración mínima** (funciona de inmediato; sobrescribe solo para cambiar la ruta raíz o activar el modo sin conexión):

   ```yaml
   - insert:
       - id: dsh-industry-research
         name: dsh-industry-research
         config:
           industryRoot: industry-research
           offline: false
   ```

3. **Verificar y desinstalar**:

   ```sh
   dsh --profile web --dump-config | grep dsh-industry-research
   # Windows PowerShell
   dsh --profile web --dump-config | Select-String dsh-industry-research
   # En sesión: carga industry-research-method, ejecuta industry_map → industry_track → industry_report
   # Desinstalar: dsh plugin --profile web remove dsh-industry-research
   ```

### Sobrecarga en tiempo de ejecución y resumen de permisos

| Dimensión | Detalles |
|---|---|
| Superficies montadas | 5 herramientas (`industry_map`, `industry_track`, `industry_source`, `company_scan`, `industry_report`), 2 skills bilingües, servicio de solo lectura `ctx.industryResearch`, comando opcional `/industry-research` y tarjetas Web |
| Permisos declarados | `fs:workspace-write`, `network:ctx-web-only`, `session:read`, `native-code:none`; E/S limitada al espacio de trabajo sin binarios nativos |
| Red y telemetría | Fuentes públicas y RSS/Atom únicamente vía `ctx.web`; totalmente sin conexión con `offline: true`; cero telemetría — consulta [PRIVACY.md](PRIVACY.md) |
| Rendimiento y costo | E/S local determinista y comprobaciones SHA-256 sin llamadas extra a modelos; presupuesto de descarga acotado por `track.*` y `fetchTimeoutMs` |

### Instalar desde DSH Desktop Market

Explora todos los plugins de PerryLink en DSH Desktop Market: **Market → Sources → Add Source → pega** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ Select**. La instalación sigue pasando por la verificación de identidad de npm y tu confirmación.

## Capacidades principales

- **`industry_source`**: Registra una URL pública (obtenida mediante `ctx.web` con instantánea acotada) o un archivo del espacio de trabajo en `sources.json`, devolviendo referencias estables `S<n>` para `sourceRef`.
- **`industry_map`**: Construye o actualiza grafos de cadena upstream/midstream/downstream (`chain.json`) con `sourceRef` obligatorio en métricas con valor, `statusAsOf` en aserciones de estado, validación opcional de `taxonomyCode` y renderizado determinista de `chain.svg` (`renderSvg: true`).
- **`industry_track`**: Rastrea políticas públicas y noticias mediante búsqueda temática en `ctx.web`, `urls` explícitas, feeds RSS/Atom (`feeds`) y listas de hosts permitidos/bloqueados hacia `timeline.jsonl` versionado; admite `background: true` mediante `ctx.jobs`.
- **`company_scan`**: Lee archivos de texto o tabulares del espacio de trabajo (más formatos Office si `ctx.officeKit` está montado; PDF excluido), extrae esquemas y líneas candidatas numéricas a `card.json` + `card.md`, con lotes `companies` y `parallel: true` opcional.
- **`industry_report`**: Verifica los hashes de `versions.jsonl`, aplica el contrato de entrega y comprobaciones deterministas alcistas/bajistas, y sella mediante `ctx.researchReport` o emite un informe `builtin-fallback` versionado + manifiesto.
- **Skills bilingües y superficies**: Incluye `industry-research-method` y `company-research-method` (`skills/` y `skills-en/`), emite eventos Cordis tipados `industry-research/*`, y ofrece tarjetas Web, `presets/industry-research.patch.yml` opcional, `ctx.industryResearch` y `/industry-research`.

### Herramientas y superficies

| Superficie | Tipo | Descripción |
|---|---|---|
| `industry_source` | Herramienta | Registra URLs públicas o archivos locales como `S<n>` con SHA-256 |
| `industry_map` | Herramienta | Valida y guarda `chain.json` / `chain.svg`, listando huecos y cuellos de botella |
| `industry_track` | Herramienta | Busca y captura feeds/URLs públicas en `timeline.jsonl` versionado |
| `company_scan` | Herramienta | Escanea archivos de empresa en `card.json` + `card.md` (individual o en lote) |
| `industry_report` | Herramienta | Verifica hashes y contrato, luego sella o emite informes versionados de respaldo |
| `ctx.industryResearch` | Servicio | `listIndustries` y `readArtifacts` de solo lectura |
| `/industry-research` | Comando | Lista artefactos sectoriales y huecos explícitos (requiere `ctx.commands`) |

### Ejemplos

Éxito observado (`industry_map` en grafo sin conexión con detección explícita de huecos):

```sh
industry_map({
  industry: "示例",
  web: false,
  chain: {
    nodes: [
      { id: "up", name: "上游原料", tier: "upstream", metrics: [{ key: "价格", value: 10, unit: "元", asOf: "2026-01-01", sourceRef: "S1" }] },
      { id: "down", name: "下游渠道", tier: "downstream", metrics: [{ key: "占比" }] }
    ],
    edges: [{ from: "up", to: "down" }]
  }
})
```

```text
节点 2 / 边 1；缺口 2 项。
缺口清单：节点「下游渠道」(down) 的指标「占比」待补（无来源数值）；产业链缺少 midstream 层节点
web 辅助未执行：调用方指定 web: false
```

Rama de fallo observada (una métrica con valor sin `sourceRef` falla explícitamente):

```text
isError=true; error.message=chain 校验失败（1 项）：node "upstream-1" metric "市场规模" carries a value without a sourceRef — register the source or mark the slot 待补 (omit value)
```

### Estructura de datos

```text
<workspace>/<industryRoot>/
  versions.jsonl                 # Registro de versiones de artefactos (SHA-256 + timestamp + tipo de cambio)
  <industry>/chain.json          # industry_map (chain.svg opcional)
  <industry>/timeline.jsonl      # industry_track
  <industry>/sources.json        # Referencias de fuentes registradas (S1, S2...)
  <industry>/reports/<ts>/       # industry_report (report.md + manifest.json)
  companies/<company>/card.*     # company_scan
```

## Configuración

La configuración estática reside en `cordis.patch.yml` de tu perfil como campos `Config` de Schemastery; los valores inválidos fallan explícitamente al cargar. Sobrescribir por `id` reemplaza toda la fila, así que vuelve a declarar todas las claves necesarias.

Claves más usadas:

| Clave | Predeterminado | Significado |
|---|---|---|
| `enabled` | `true` | Interruptor principal; `false` no monta ninguna capacidad |
| `industryRoot` | `industry-research` | Directorio raíz de artefactos (relativo al espacio de trabajo o absoluto) |
| `fetchTimeoutMs` | `20000` | Tiempo de espera por solicitud (ms) para búsqueda/descarga en `ctx.web` |
| `timelineMaxEntries` | `500` | Máximo de entradas retenidas por sector en `timeline.jsonl` |
| `sourceAllowlist` | `[]` | Hosts de fuentes permitidos (vacío = permitir todos) |
| `sourceBlocklist` | `[]` | Hosts de fuentes bloqueados (tiene prioridad sobre allowlist) |
| `offline` | `false` | Modo sin conexión usando solo datos locales del espacio de trabajo |
| `skillsDir` | *(sin definir)* | Ruta explícita de skills; por defecto usa `skills/` o `skills-en/` integrados |
| `skillsLocale` | `zh` | Idioma de las skills metodológicas integradas: `zh` o `en` |
| `reportLocale` | `zh` | Idioma de la plantilla del informe: `zh` o `en` |

Consulta [docs/configuration.md](docs/configuration.md) para ver las **17 claves de configuración** (incluidas `track.*` y `scan.*`) y ejemplos de parches de perfil.

## Preguntas frecuentes (FAQ)

### ¿Dónde se almacenan los datos y se envía algo al exterior?

Todos los artefactos permanecen bajo `<workspace>/<industryRoot>/`. El plugin no almacena credenciales ni realiza llamadas de red directas; las descargas web pasan exclusivamente por `ctx.web` del host, y `offline: true` desactiva la red por completo. Exporta manualmente fuentes de pago y pásalas vía `dataFiles`.

### ¿Qué ocurre si `ctx.web` o `ctx.researchReport` no están montados?

Nada falla en silencio. La ausencia de `ctx.web` hace que `industry_track` falle explícitamente nombrando la capacidad faltante; la ausencia de `ctx.researchReport` dirige `industry_report` a `builtin-fallback` con afirmaciones marcadas como `unverified`. Si falta `ctx.jobs`, `parallel: true` degrada a ejecución secuencial, mientras que `background: true` falla explícitamente.

### ¿Entrará en conflicto con otros plugins?

No. Solo inyecta `skills` y `tools`, resuelve servicios opcionales mediante `ctx.get(...)` en tiempo de llamada y no registra listeners en cascada ni rutas HTTP.

### ¿Cuál es la sobrecarga de rendimiento?

Las operaciones centrales son E/S local determinista y hashing SHA-256 sin llamadas a modelos. La actividad de red ocurre solo en rutas explícitas de rastreo/descarga limitadas por `track.maxFetchesPerCall` y `fetchTimeoutMs`.

### ¿Puede leer PDF directamente?

No. Lee `.md/.txt/.csv/.tsv/.json` (además de formatos Office si `ctx.officeKit` está montado). Convierte primero los PDF a texto o CSV.

## Límites de seguridad

- **Aislamiento del espacio de trabajo**: Los nombres de sectores y empresas se validan como segmentos de ruta únicos; los archivos de datos pasan verificaciones bilaterales de contención con `path.resolve`.
- **Trazabilidad por diseño**: Las fuentes registradas llevan hashes SHA-256, los números sin fuente fallan la validación y las líneas corruptas del timeline se omiten y contabilizan explícitamente.
- **Degradación honesta**: Los servicios opcionales ausentes fallan explícitamente o generan artefactos de respaldo claramente etiquetados.
- **Registro reversible**: Todas las contribuciones usan `ctx.effect()` / `register()` para una descarga limpia.
- **Cumplimiento solo para investigación**: Descripciones de herramientas, fichas e informes incluyen avisos de solo investigación y atribuciones de fuentes con fecha.

## Permisos y datos

- **Permisos declarados**: `fs:workspace-write`, `network:ctx-web-only`, `session:read`, `native-code:none`.
- **Almacenamiento**: Escribe únicamente bajo `<workspace>/<industryRoot>/`; no almacena credenciales.
- **Telemetría**: Ninguna. Sin analítica, cuentas ni transmisión de datos a PerryLink — consulta [PRIVACY.md](PRIVACY.md).

## Limitaciones conocidas

- **Los eventos Cordis no entran en los logs de sesión**: `industry-research/*` son eventos de observabilidad; el estado duradero vive en los artefactos del espacio de trabajo y `versions.jsonl`.
- **Los informes siguen siendo archivos locales**: Los informes versionados residen en el espacio de trabajo y se abren mediante acciones del host desde las tarjetas Web.
- **Sin analizador de PDF**: Convierte los PDF a texto/CSV primero; la conversión de Office requiere `ctx.officeKit` opcional.
- **Texto de herramientas centrado en chino**: Las skills y la plantilla del informe siguen `skillsLocale`/`reportLocale`, mientras que las descripciones de herramientas y salidas renderizadas brutas permanecen en su idioma original.
- **Etiqueta de procedencia del motor**: `dsh-research-report` etiqueta evidencia local en línea como `originUnverified` y muestra esa nota en los resultados.
- **Borrador automático mecánico**: La calidad narrativa proviene de un `draft` redactado por el LLM basado en evidencia registrada.

## Interoperabilidad

- **Inyección mínima**: `inject = ['skills', 'tools']`; los opcionales `ctx.web`, `ctx.researchReport`, `ctx.jobs` y `ctx.officeKit` se resuelven con `ctx.get(...)`, y `ctx.commands` mediante `ctx.inject` opcional.
- **Cero listeners compartidos**: No registra listeners en cascada (`agent/pre-step`, `tools/*`), evitando interferencias en la cadena.
- **Proveedor de skills aislado**: Se monta como `industry-research` con `includeDefaultRoots: false` sin sobrescribir las raíces globales de skills.
- **Programación y preset**: Las actualizaciones periódicas usan el planificador del host (ver [docs/scheduling.md](docs/scheduling.md)); el preset independiente opcional está en `presets/industry-research.patch.yml`.

## Compatibilidad

| Dimensión | Estado |
|---|---|
| Harness | DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (última verificación `dsh-v0.4.0-rc.1`, 2026-12-24) |
| Node | `^24.22.3 \|\| >=26.13.1` (ESM) |
| Plataforma | Multiplataforma (host TypeScript + tarjetas Web lazy-CJS opcionales) |
| Servicios opcionales | `ctx.web`, `ctx.researchReport`, `ctx.jobs`, `ctx.officeKit`, `ctx.commands` |

## Desarrollo y ecosistema

```sh
pnpm install
pnpm run typecheck && pnpm run typecheck:ci
pnpm test
pnpm run build
pnpm run verify:self-contained && pnpm run verify:artifacts
pnpm run verify:readme-sync && pnpm run verify:skills
pnpm run pack:check
```

- Espejos y distribución: [Espejo Gitee](https://gitee.com/perrylink/dsh-industry-research) · [Página dshfind](https://dshfind.com/plugins/PerryLink/dsh-industry-research) · [DSH Market](https://dsh.market/) · `dsh1024` ([deepseek1024.com](https://deepseek1024.com))
- Calidad y guía: [OpenSSF Scorecard](https://securityscorecards.dev/viewer/?uri=github.com/PerryLink/dsh-industry-research) · [dsh-plugin-doctor](https://github.com/PerryLink/dsh-plugin-doctor#verified-徽章) · [Guía de campo del ecosistema](https://perrylink.github.io/dsh-plugin-guide/)

## Familia y créditos

Parte de la familia de plugins DeepSeek Harness de [PerryLink](https://github.com/PerryLink) — consulta [docs/family.md](docs/family.md) para el catálogo completo. Si este plugin ayuda a tu flujo de trabajo, considera dar una estrella al repositorio; issues y pull requests son bienvenidos.

Licenciado bajo [Apache License 2.0](LICENSE).
