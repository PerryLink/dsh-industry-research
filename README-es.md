<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-industry-research/main/docs/assets/dsh-industry-research-tool-card-2026-12-13.png" width="100%" alt="Tarjeta real del resultado de dsh-industry-research: la llamada industry_map expandida en la interfaz web de DeepSeek Harness, con sus argumentos de entrada y la salida real">

<sub>Tarjeta real del resultado de la herramienta: `industry_map` construye un mapa de cadena de 4 nodos / 3 aristas con los fixtures 白酒 del propio repositorio, declara las brechas 高粱亩产 y 经销渠道占比 y marca un cuello de botella de tipo embudo; en el mismo turno también se hicieron llamadas reales a `company_scan` (tarjeta de 样例酒业, 6 líneas con cifras candidatas) e `industry_report` (builtin-fallback, todos los claims unverified). Solo investigación, no es asesoramiento de inversión.</sub>

# dsh-industry-research

Versión actual `0.3.39`.

**Convierte una investigación sectorial en una cadena de evidencia verificable: cada cifra lleva fuente y fecha, cada hueco se declara.**

Un paquete de dominio de investigación sectorial y empresarial para DeepSeek Harness: cinco herramientas ligadas al workspace, skills metodológicos en dos idiomas, tarjetas Web opcionales y solo fuentes públicas; solo apoyo a la investigación.

Última verificación: DeepSeek Harness `dsh-v0.3.0-rc.4` (2026-12-18).

[Instalación](#instalación-en-tres-pasos) · [Configuración](#configuración) · [FAQ](#faq) · [简体中文](README.md) · [English](README-en.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE)
[![DSH](https://img.shields.io/badge/DSH-%E2%89%A50.2.2--0%20%3C0.4.0--0-4B67B4?style=flat-square&labelColor=2B3245)](#compatibilidad)
[![npm](https://img.shields.io/npm/v/dsh-industry-research?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-industry-research)
[![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-industry-research/ci.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-industry-research/actions/workflows/ci.yml)
[![Node](https://img.shields.io/badge/node-%5E24.22.3%20%7C%7C%20%3E%3D26.13.1-339933?style=flat-square&labelColor=2B3245)](#compatibilidad)

[![Stars](https://img.shields.io/github/stars/PerryLink/dsh-industry-research?style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-industry-research/stargazers)
[![npm downloads](https://img.shields.io/npm/dm/dsh-industry-research?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-industry-research)
[![dshfind](https://dshfind.com/api/badge/PerryLink/dsh-industry-research?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-industry-research?ref=badge)
[![OpenSSF Scorecard](https://api.securityscorecards.dev/projects/github.com/PerryLink/dsh-industry-research/badge)](https://securityscorecards.dev/viewer/?uri=github.com/PerryLink/dsh-industry-research)
[![DSH Market](https://img.shields.io/badge/DSH_Market-listed-4B67B4?style=flat-square&labelColor=2B3245)](https://dsh.market/)
[![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-industry-research)

```sh
dsh plugin --profile <name> add dsh-industry-research
```

</div>

<sub>Plugin de la comunidad, no afiliado a DeepSeek. Repositorio único: <https://github.com/PerryLink/dsh-industry-research> (Gitee es un espejo).</sub>

## Qué es

`dsh-industry-research` divide la investigación sectorial en una tubería reproducible: construir el mapa de la cadena industrial, seguir políticas y noticias de fuentes públicas, escanear empresas en fichas y, por último, ensamblar un informe auditable. Toda métrica con valor debe llevar un `sourceRef`; todo hueco es una ranura explícita y no una cifra inventada; el informe se entrega al motor de sellado o toma la ruta de respaldo integrada y lo declara con honestidad. Solo apoyo a la investigación: sin trading, sin predicción de precios y sin fuentes de pago o con muro de acceso.

**Flujo de investigación e inversión.** El analista puede trabajar en lenguaje natural: preguntar por el tamaño, crecimiento y concentración de un sector, dejar que el modelo mapee la cadena y escanee fuentes públicas, y luego revisar los huecos declarados y el informe con fuentes. Las mismas evidencias pueden entregarse a `dsh-research-report` como informe sellado que cualquiera puede volver a comprobar. Las fuentes de pago o con login siguen fuera de alcance; nada aquí opera ni predice precios.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-industry-research/main/docs/assets/dsh-industry-research-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-industry-research/main/docs/assets/dsh-industry-research-flow-v5-light.svg" width="100%" alt="Estructura de dsh-industry-research: tres productores convergen — industry_map (chain.json + sources.json, chain.svg opcional), industry_track (timeline.jsonl) y company_scan (card.json + card.md) — en un registro de evidencia (E-chain / E-timeline / E-company-&lt;slug&gt;, cada uno con sha256); la compuerta de contrato de industry_report comprueba bloques y párrafos, requisitos de fuente y asOf, residuos de placeholder y claims→evidenceIds, además de una revisión adversarial determinista y, opcionalmente, revisión roja y notas bull/bear vía ctx.jobs; dos salidas: ctx.researchReport sellado (sealHash + veredictos por claim) o builtin-fallback (reports/&lt;ts&gt;/report.md + manifest.json, claims unverified); la cinta versions.jsonl registra cada escritura de map/scan/report y verifica el hash al leer, fallando en voz alta si no coincide; las líneas discontinuas marcan capacidades opcionales como ctx.web y ctx.jobs">
</picture>

El hero del README es ahora una **captura real de la tarjeta de resultado de la herramienta**, `docs/assets/dsh-industry-research-tool-card-2026-12-13.png`: la salida real de la herramienta se convirtió con `make-session.mjs` en una sesión fixture v4 validada por el host, la renderizó la interfaz web de DSH v0.3.0-rc.1 en un `DSH_HOME` aislado y se capturó con Playwright (2026-12-13; este repositorio no incluye `samples/quickstart`, así que la entrada es la entrada legal mínima construida a partir del esquema de la herramienta y el README, marcada `input_constructed: true` en el spec; tubería de captura: [`00-live/fleet-2026-12-13/assets/toolview-capture/README.md`](https://github.com/PerryLink/deepseek-community-hub/blob/main/00-live/fleet-2026-12-13/assets/toolview-capture/README.md)). Los banners hero antiguos generados, el diagrama de flujo y las imágenes de demostración permanecen en `docs/assets/` para enlaces externos.

![dsh-industry-research: mockup ilustrativo (salida real renderizada) de terminal](https://raw.githubusercontent.com/PerryLink/dsh-industry-research/main/docs/assets/dsh-industry-research-demo.gif)

*Mockup ilustrativo: fotogramas animados renderizados a partir de la salida real del comando en este repositorio (no es una captura de pantalla).*

## Instalación en tres pasos

1. **Instalar** (elige una vía; ambas montan la fila del bundle en la pila `dsh.profile.bundles` del perfil y surten efecto al reiniciar):

   ```sh
   # vía git (fija el commit; el primer add escribe una entrada allowBuilds en el pnpm-workspace.yaml del perfil)
   dsh plugin --profile demo add "github:PerryLink/dsh-industry-research#<sha>"
   # vía npm
   dsh plugin --profile demo add dsh-industry-research
   ```

2. **Configuración mínima** (los valores por defecto ya sirven; solo hay que sobrescribir si cambias la raíz de artefactos o el modo offline):

   ```yaml
   - insert:
       - id: dsh-industry-research
         name: dsh-industry-research
         config:
           industryRoot: industry-research
           offline: false
   ```

3. **Verificar que quedó montado**:

   ```sh
   dsh --profile demo --dump-config | grep dsh-industry-research
   ```

   Después, en una sesión, llama las herramientas en orden:

   ```
   Carga el skill industry-research-method y luego investiga la industria del baijiu:
   construye la cadena con industry_map, sigue la política con industry_track y termina con industry_report.
   ```

**Desinstalar**: `dsh plugin --profile demo remove dsh-industry-research` (o borra la fila del patch del perfil).

<details>
<summary>Instalar desde el mercado de DSH Desktop</summary>

Todos los plugins de PerryLink se pueden explorar en el mercado integrado de DSH Desktop: **Market → Sources → Add source → pega** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ selecciónalo**. La instalación sigue pasando por la verificación de identidad npm del mercado y tu confirmación.

</details>

## Capacidades clave

- **`industry_map`** — construye o actualiza el mapa de la cadena industrial (`chain.json`): nodos upstream/midstream/downstream, aristas y ranuras de métricas. Una métrica con `value` debe llevar `sourceRef`; una ranura sin valor es un hueco explícito. Las afirmaciones de `status` de un nodo llevan `statusAsOf`, y un `taxonomyCode` opcional debe coincidir con la tabla integrada de clasificación nacional de industrias. Con `renderSvg: true` escribe además un `chain.svg` determinista, por capas, con resaltado de cuellos de botella tipo embudo/hub. El argumento `depth` escala la ayuda web. Las notas/archivos semilla y un resumen opcional de `ctx.web` se registran como fuentes citables (`S1`, `S2`, …).
- **`industry_track`** — seguimiento de políticas y noticias de fuentes públicas por la costura oficial `ctx.web`: búsqueda por tema, listas blancas/negras de hosts, filtro `since`, capturas acotadas con hash de procedencia SHA-256 y anexado con deduplicación en `timeline.jsonl` (con tope de retención). Las entradas pueden llevar un `evidenceCategory` validado; `depth` escala el número de fuentes. También acepta `urls` y `feeds`, guarda instantáneas acotadas y versiona cambios de contenido por URL; falla en voz alta cuando la capacidad web no está disponible.
- **`company_scan`** — fichas de empresa (`card.json` + `card.md`) a partir de archivos de datos del workspace (hash SHA-256, esquemas Markdown y líneas candidatas a cifra para que cada número cite archivo y línea), más un complemento opcional de citas de `ctx.web`. Las fichas llevan `status` de cotización (con `statusAsOf`), `ticker` validado por formato y `metrics` con fuente y `asOf`. El modo lote (`companies`) aísla una empresa defectuosa sin abortar el lote; `depth` escala el complemento web. Con `ctx.officeKit`, Word/Excel se convierten antes a texto/CSV; PDF no se parsea.
- **`industry_report`** — un informe auditable a partir del mapa + línea de tiempo + fichas. Antes de producir, un contrato de entrega determinista revisa bloques, afirmaciones de estado/precio y restos de plantilla (falla en voz alta, nunca un informe a medio armar). Las entradas de la línea de tiempo se agrupan por `evidenceCategory`. Una síntesis determinista bull/bear enumera los valores con fuente y fecha frente a los huecos declarados y hallazgos de calidad de datos, se incrusta como sección multiperspectiva del informe y se bifurca como job de subagente que escribe `perspectives-note.md` en el libro de versiones. Con un motor `ctx.researchReport` montado, la evidencia/secciones/claims se sellan con su `assemble` y vuelven los veredictos por claim; sin él, la ruta de respaldo integrada escribe `reports/<YYYYMMDD-HHmmss>/report.md` + `manifest.json` versionados con tabla de trazabilidad SHA-256 y etiqueta honestamente `engine: 'builtin-fallback'`.
- **Libro de versiones de artefactos** — `industry_map` / `company_scan` / `industry_report` añaden una entrada a `versions.jsonl` (ruta relativa a la raíz + SHA-256 + marca de tiempo + tipo de cambio) en cada escritura; las lecturas verifican el hash y fallan en voz alta si no coincide.
- **`industry_source`, tarjetas Web y servicio** — `industry_source` registra una URL o archivo como fuente `S<n>` con instantánea acotada; el cliente Web renderiza tarjetas propias; `ctx.industryResearch` y `/industry-research` exponen una superficie de solo lectura. Las skills se empaquetan en `skills/` (zh) y `skills-en/` (en).
- **Dos skills de metodología** — `industry-research-method` (descomposición de la cadena, marco de oferta/demanda, disciplina de fuentes y de declaración de huecos) y `company-research-method` (marco de empresa, lista de fuentes públicas, redacción de cumplimiento).
- **Eventos Cordis tipados** — `industry-research/map`, `industry-research/track` e `industry-research/report` se emiten tras cada artefacto confirmado.

Ambos skills de metodología se cargan bajo demanda con la herramienta estándar `skill` (`carga el skill industry-research-method`).

### Superficies de las herramientas

#### `industry_map({ industry, seed?, seedFiles?, web?, chain?, renderSvg?, depth? })`

Llamada con `chain`: valida (aristas colgantes, valores sin fuente, tiers ilegales, ids duplicados, status/statusAsOf, `taxonomyCode` desconocido — falla en voz alta con la lista completa de problemas) y persiste `chain.json`, luego enumera las ranuras de hueco explícitas y los nodos cuello de botella. Sin `chain`: devuelve el mapa actual, las fuentes registradas y un resumen opcional de estructura de cadena vía `ctx.web` para que el modelo itere. Con `renderSvg: true` escribe además un `chain.svg` determinista. `depth` (quick/standard/comprehensive) escala la ayuda web. Devuelve un resumen `delta` frente al `research-state.json` anterior. Emite `industry-research/map`.

#### `industry_track({ industry, topics?, urls?, feeds?, since?, depth?, evidenceCategory?, background? })`

Busca cada tema por `ctx.web`, filtra por listas blancas/negras y `since`, captura instantáneas de página (SHA-256) dentro del presupuesto de la llamada y las fusiona en `timeline.jsonl` (deduplicación por URL normalizada, con tope). `depth` escala el presupuesto de fuentes/capturas; `evidenceCategory` etiqueta cada entrada añadida y se valida contra el enum de seis categorías. Las fuentes cuya captura falló se conservan como entradas de solo cita con el motivo en `note`. Devuelve un resumen `delta` frente al `research-state.json` anterior. Falla en voz alta nombrando la capacidad faltante cuando `ctx.web` no está montado u `offline: true`. Con `background: true` (requiere `ctx.jobs` y un controller) devuelve un job id; el mismo camino se ejecuta en el job y se lee con `job_output`. Emite `industry-research/track`.

#### `industry_source({ industry, url? | file?, title? })`

Registra exactamente una URL o un archivo del workspace en `sources.json` y devuelve una referencia `S<n>` más SHA-256/bytes. Una URL se obtiene con `ctx.web` y se guarda como instantánea acotada (`fetched-page`); un archivo queda como `workspace-file`. Los cuerpos truncados o por encima del límite se registran honestamente. Falla en voz alta si falta `ctx.web` o si está offline para una URL. Emite `industry-research/source`.

#### `company_scan({ name | companies, dataFiles?, web?, status?, statusAsOf?, ticker?, industries?, metrics?, depth?, parallel? })`

Lee los archivos de datos del workspace (`.md/.txt/.csv/.tsv/.json`; con `ctx.officeKit` también Word/Excel; PDF no se parsea), los hashea, extrae esquemas Markdown y líneas candidatas a cifra, adjunta opcionalmente citas de `ctx.web` y persiste la ficha. Un `status` exige un `statusAsOf` no futuro; un `ticker` debe coincidir con un formato integrado salvo `scan.strictTicker: false`; cada valor de `metrics` debe llevar `source` + `asOf`. `companies` (lote) aísla una empresa defectuosa sin abortar el lote; `parallel: true` reparte cada empresa en un job independiente cuando `ctx.jobs` está montado (si no, cae a secuencial y lo informa en `mode`). Los archivos rechazados vuelven con motivo; todo lo que la ficha no puede establecer es un hueco explícito.

#### `industry_report({ industry, sections?, companies?, draft? })`

Ensambla la evidencia (`E-chain`, `E-timeline`, `E-company-<slug>`), verifica los artefactos leídos contra `versions.jsonl` (hash distinto falla en voz alta) y valida tu `draft` (secciones + claims; los `evidenceIds` de cada claim deben referenciar evidencia registrada) o construye el borrador automático mecánico (métricas con fuente y entradas recientes de la línea de tiempo se vuelven claims, agrupadas por `evidenceCategory`). Antes de producir corre un contrato de entrega determinista que falla en voz alta ante cualquier bloque faltante, plantilla residual o afirmación sin fuente o sin fecha. La comprobación adversaria determinista siempre corre, y se lanza un job de revisión red-team (`red-review-note.md`) cuando `ctx.jobs` está montado (si no, `review: skipped(jobs unavailable)`). Una síntesis determinista bull/bear incrusta una sección multiperspectiva y bifurca un job de debate (`perspectives-note.md`) cuando `ctx.jobs` está montado. Ruta con motor: directorio sellado + `sealHash` + veredictos por claim. Ruta de respaldo: Markdown versionado + manifest, con los claims marcados honestamente como `unverified`. Emite `industry-research/report`.

### Ejemplos

Estos son los puntos de entrada reales del plugin; instala una vez y llama uno.

**Ejemplo detallado** — comando `industry_map`, entrada:

~~~sh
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
~~~

Salida:

~~~text
行业「示例」产业链图：已校验并写入 /tmp/dsh-industry-research-test-Pxf1l8/industry-research/示例/chain.json
节点 2 / 边 1；缺口 2 项。
与上次相比：新增源 0，移除源 0，未变化证据 0。
缺口清单：节点「下游渠道」(down) 的指标「占比」待补（无来源数值）；产业链缺少 midstream 层节点
web 辅助未执行：调用方指定 web: false
~~~

*Observed from `README.md:151-153; test/map.spec.ts:44-51; src/tools/map.ts:157-163; src/chain.ts:177-194`*

**Rama de fallo** — entrada:

~~~text
{"industry":"白酒","web":false,"chain":{"industry":"白酒","nodes":[{"id":"upstream-1","name":"高粱种植","tier":"upstream","metrics":[{"key":"市场规模","value":120,"unit":"亿元"}]}],"edges":[]}}
~~~

Salida:

~~~text
isError=true; error.message=chain 校验失败（1 项）：node "upstream-1" metric "市场规模" carries a value without a sourceRef — register the source or mark the slot 待补 (omit value)
~~~

*Observed from `plugins/dsh-industry-research/src/chain.ts:158-159 (rule); plugins/dsh-industry-research/src/tools/map.ts:232-234 (throw); plugins/dsh-industry-research/README.md:179 (unsourced values fail loud); exercised through plugins/dsh-industry-research/test/harness.ts`*

**Ejemplos breves**: `industry_track` · `company_scan` · `industry_report`

### Disposición de datos

```
<workspace>/<industryRoot>/versions.jsonl              libro de versiones de artefactos (SHA-256 + marca de tiempo + cambio)
<workspace>/<industryRoot>/<industria>/research-state.json  memoria de estado de investigación
<workspace>/<industryRoot>/<industria>/chain.json      industry_map
<workspace>/<industryRoot>/<industria>/chain.svg       industry_map (renderSvg: true)
<workspace>/<industryRoot>/<industria>/timeline.jsonl  industry_track
<workspace>/<industryRoot>/<industria>/sources.json    registro de fuentes citables (S1, S2, …)
<workspace>/<industryRoot>/<industria>/notes/          notas semilla
<workspace>/<industryRoot>/<industria>/red-review-note.md  industry_report (revisión red-team, jobs)
<workspace>/<industryRoot>/<industria>/perspectives-note.md  industry_report (debate bull/bear, jobs)
<workspace>/<industryRoot>/<industria>/reports/<ts>/   industry_report (report.md + manifest.json)
<workspace>/<industryRoot>/companies/<empresa>/card.*  company_scan
```

## Configuración

Todas las opciones son campos `Config` de Schemastery (sobrescribibles desde cordis.yml); un valor inválido hace fallar la carga del perfil en voz alta. Sobrescribir por id reemplaza la fila completa: vuelve a declarar todas las claves que necesites. `cordis.patch.yml` documenta cada clave en línea.

Claves más usadas:

| Clave | Valor por defecto | Descripción |
|---|---|---|
| `enabled` | `true` | Interruptor maestro; `false` no monta nada. |
| `industryRoot` | `industry-research` | Raíz de artefactos, relativa al workspace de la sesión (o absoluta). |
| `fetchTimeoutMs` | `20000` | Timeout por petición (ms) para búsqueda/captura de `ctx.web`. |
| `timelineMaxEntries` | `500` | Entradas retenidas por `timeline.jsonl` de cada industria (las más viejas se descartan). |
| `sourceAllowlist` | `[]` | Lista blanca de hosts para fuentes seguidas (vacía = todos). |
| `sourceBlocklist` | `[]` | Lista negra de hosts para fuentes seguidas (tiene prioridad sobre la blanca). |
| `offline` | `false` | Modo offline: nunca toca `ctx.web`; solo datos locales del workspace. |
| `skillsDir` | _(sin definir)_ | Raíz explícita de skills; por defecto, el `skills/` empaquetado. |
| `skillsLocale` | `zh` | Idioma de las skills empaquetadas: `zh` o `en`. |
| `reportLocale` | `zh` | Idioma del texto fijo del informe (título, secciones, apéndices, descargo): `zh` o `en`. |

<details>
<summary>Tabla completa de configuración (17 claves)</summary>

| Clave | Valor por defecto | Descripción |
|---|---|---|
| `enabled` | `true` | Interruptor maestro; `false` no monta nada. |
| `industryRoot` | `industry-research` | Raíz de artefactos, relativa al workspace de la sesión (o absoluta). |
| `fetchTimeoutMs` | `20000` | Timeout por petición (ms) para búsqueda/captura de `ctx.web`. |
| `timelineMaxEntries` | `500` | Entradas retenidas por `timeline.jsonl` de cada industria (las más viejas se descartan). |
| `sourceAllowlist` | `[]` | Lista blanca de hosts para fuentes seguidas (vacía = todos). |
| `sourceBlocklist` | `[]` | Lista negra de hosts para fuentes seguidas (tiene prioridad sobre la blanca). |
| `offline` | `false` | Modo offline: nunca toca `ctx.web`; solo datos locales del workspace. |
| `skillsDir` | _(sin definir)_ | Raíz explícita de skills; por defecto, el `skills/` empaquetado. |
| `skillsLocale` | `zh` | Idioma de las skills empaquetadas: `zh` o `en`. |
| `reportLocale` | `zh` | Idioma del texto fijo del informe (título, secciones, apéndices, descargo): `zh` o `en`. |
| `track.maxResultsPerTopic` | `10` | `web_search` maxResults por tema. |
| `track.maxFetchesPerCall` | `10` | Presupuesto de capturas por llamada a `industry_track`. |
| `track.storeSnapshots` | `true` | Guardar el cuerpo de las páginas descargadas como instantáneas acotadas. |
| `track.maxSnapshotBytes` | `1000000` | Máximo de bytes por instantánea; si se supera, solo se conserva el hash. |
| `scan.maxFileBytes` | `1048576` | Tope de lectura por archivo de datos de empresa. |
| `scan.maxFigureCandidates` | `100` | Presupuesto de líneas candidatas a cifra por escaneo de empresa. |
| `scan.strictTicker` | `true` | El ticker de la ficha debe coincidir con un formato integrado (A-share 6 dígitos, EE. UU. 1–5 letras, HK 1–5 dígitos); `false` exime la validación. |

</details>

Ejemplo de sobrescritura en el patch del perfil:

```yaml
- insert:
    - id: dsh-industry-research
      name: dsh-industry-research
      config:
        industryRoot: industry-research
        offline: false
        track:
          maxFetchesPerCall: 5
        scan:
          strictTicker: false
```

## FAQ

<details>
<summary>¿Dónde quedan los datos? ¿Pueden salir fuera?</summary>

Todos los artefactos quedan bajo `<industryRoot>/` en el workspace de la sesión (por defecto `industry-research/`): `chain.json`, `timeline.jsonl`, `sources.json`, `reports/<ts>/`, las fichas de empresa y el libro `versions.jsonl`. El plugin no hace peticiones de red por sí mismo y no guarda credenciales; toda la recuperación pasa por `ctx.web`, con la selección de proveedor y los timeouts a cargo del despliegue y de tu configuración. Las fuentes de pago o con muro de acceso quedan fuera: expórtalas tú y pásalas como `dataFiles`.

</details>

<details>
<summary>¿Qué pasa sin `ctx.web` o `ctx.researchReport`? ¿Falla en silencio?</summary>

Nunca en silencio. Sin `ctx.web`, `industry_track` falla en voz alta nombrando la capacidad faltante; sin `ctx.researchReport`, `industry_report` toma la ruta de respaldo integrada y escribe un `report.md` + `manifest.json` versionados, etiquetados honestamente `engine: 'builtin-fallback'` y con los claims marcados `unverified`. `ctx.jobs` es opcional para las rutas de lote/informe: sin registro o controller, `parallel: true` degrada a secuencial y las notas deterministas quedan `skipped` con el motivo. `industry_track` con `background: true` sí falla en voz alta sin controller; usa el camino en primer plano.

</details>

<details>
<summary>¿Choca con otros plugins?</summary>

No. Solo inyecta `skills` y `tools`; los servicios opcionales (`ctx.web`, `ctx.researchReport`, `ctx.jobs`, `ctx.officeKit`, `ctx.commands`) se leen en el punto de uso (los comandos vía `ctx.inject`), así que la ausencia de un hermano nunca deja el árbol de plugins en PENDING. En el cliente Web registra una vista keyed para sus cinco herramientas y un namespace de locale; no tiene listener waterfall ni ruta `webServer`.

</details>

<details>
<summary>¿Cuánto cuesta en rendimiento?</summary>

Todo es trabajo local determinista: leer y escribir Markdown/JSON, calcular SHA-256 y validar estructuras, sin llamadas al modelo. La red solo se usa en `industry_track` (y en la ayuda web de `industry_map` / `company_scan`) y está acotada por `track.maxFetchesPerCall`, `track.maxResultsPerTopic` y `fetchTimeoutMs`. El modo por defecto es primer plano; `background: true` ejecuta los mismos presupuestos en un job cuando hay controller. `offline: true` la desactiva del todo.

</details>

<details>
<summary>¿Puede leer PDF directamente?</summary>

No. Lee formatos de texto (`.md/.txt/.csv/.tsv/.json`) y, con `ctx.officeKit`, convierte `.doc/.docx/.xls/.xlsx/.odt/.ods` a texto/CSV. PDF no se parsea; conviértelo antes a texto/CSV.

</details>

## Límites de seguridad

- **Contención en el workspace** — los nombres de industria/empresa se validan como segmentos de ruta; los archivos de datos se comprueban contra el cwd de la sesión (ambos lados resueltos).
- **Procedencia por construcción** — las fuentes llevan hash SHA-256; un número sin fuente es un error de validación; las líneas corruptas de la línea de tiempo se omiten con un recuento visible, nunca en silencio.
- **Degradación honesta** — la falta de `ctx.web` / `ctx.researchReport` produce fallos en voz alta o artefactos de respaldo etiquetados honestamente, nunca fabricación silenciosa.
- **Registros reversibles** — todo pasa por `ctx.effect()` / `ctx.on()` / `register()`.
- **Cumplimiento de solo investigación** — descripciones de herramientas, fichas e informes llevan «solo investigación, no es asesoramiento de inversión»; los puntos de datos llevan asOf y fuentes.

## Limitaciones conocidas

- **Eventos Cordis, no eventos del log de sesión** — los eventos `industry-research/*` son eventos de observabilidad Cordis tipados y nunca se anexan al log de la sesión; el registro durable son los artefactos del workspace, y los resultados de herramienta visibles para el modelo viajan en el evento durable `tool/result`.
- **Los informes siguen siendo archivos del workspace** — el almacén de adjuntos 0.3 acepta archivos genéricos, pero la entrega de informes sigue siendo archivos versionados referenciados por ruta; la tarjeta Web puede abrirlos.
- **PDF no se parsea** — Word/Excel necesitan `ctx.officeKit`; PDF debe convertirse antes a texto/CSV.
- **Descripciones de herramientas y render de resultados en chino** — ambas ediciones de skills y las tarjetas Web están localizadas, y el texto fijo del informe sigue `reportLocale`; descripciones, render de resultados, hallazgos adversariales, perspectivas y datos de origen conservan su idioma.
- **Procedencia del motor** — `dsh-research-report` marca la evidencia inline del workspace como `originUnverified` (los bytes son inmutables, pero el origen lo afirma el llamador); el resultado del informe lo indica.
- **El borrador automático es mecánico** — convierte valores con fuente de cadena y tarjetas y entradas recientes de la línea de tiempo en claims; la calidad narrativa viene de los `draft` escritos por el modelo.

## Interoperabilidad con otros plugins DSH

El plugin solo consume costuras públicas y no se apodera de ningún recurso compartido:

- **Solo dos servicios inyectados** — `inject = ['skills', 'tools']`; `ctx.web`, `ctx.researchReport`, `ctx.jobs` y `ctx.officeKit` son búsquedas estructurales `ctx.get(...)` en tiempo de ejecución; `ctx.commands` se adjunta vía `ctx.inject`, así que la ausencia de uno nunca deja el plugin en PENDING.
- **Sin listeners** — no hay ningún listener waterfall ni suscripción a eventos compartidos como `agent/pre-step` o `tools/post-execute`, por lo que no puede cortocircuitar ni ahogar a otro plugin.
- **Sin apropiación de nombres** — registra sus cinco nombres de herramienta, una vista keyed en `tool.call.toolview`, un namespace de locale `industry-research`, un comando opcional `/industry-research` y el servicio de solo lectura `ctx.industryResearch`; no ocupa nombres desnudos ni filas existentes.
- **Skills con provider dedicado** — se monta como `industry-research` con `includeDefaultRoots: false`, usando `skills/` o `skills-en/`; no asume ni reemplaza la raíz global de skills; un `skillsDir` inválido falla en voz alta al cargar.
- **El patch solo se inserta a sí mismo** — el patch del bundle inserta su propia fila y nunca sobrescribe el `config` de una fila integrada.
- **El contrato con `dsh-research-report` es de tipos** — `AssembleReportRequest` y compañía entran como devDependency type-only, borrada en el build; en tiempo de ejecución solo se busca `ctx.get('researchReport')`, y sin él corre el respaldo integrado: los resultados sellados nunca se inventan.
- **Con `dsh-base`** — `ctx.web` lo compone el bundle base; cuando falta, `industry_track` falla en voz alta con instrucciones de montaje.
- **La actualización programada usa el scheduler del host** — el plugin no registra temporizadores; usa la capacidad schedule del host para ejecutar un prompt que llame a `industry_track` con `urls`/`feeds` explícitos. Ver [docs/scheduling.md](docs/scheduling.md).
- **Revisiones continuas** — `.github/workflows/plugin-doctor.yml` ejecuta el doctor de plugins; el veredicto es el que reporte ese workflow.

## Permisos y datos

`dsh-industry-research` solo consume costuras públicas: `ctx.tools`, `ctx.skills` y, con búsqueda opcional, `ctx.web` y `ctx.researchReport`. No realiza ningún acceso de red propio (toda la recuperación pasa por `ctx.web` con la selección de proveedor del despliegue y tus timeouts configurados), no guarda credenciales y solo escribe dentro del workspace de la sesión bajo `industryRoot`. Solo se usan fuentes públicas; las de pago o con muro de acceso quedan fuera: pasa tus propias exportaciones como `dataFiles`.

- **Telemetría**: ninguna. El plugin no añade analítica, no tiene cuenta alojada y no envía datos a PerryLink (véase [PRIVACY.md](PRIVACY.md)).

## Compatibilidad

| Dimensión | Estado |
|---|---|
| Harness | DeepSeek Harness `dsh-v0.3.0-rc.4` (verificado 2026-12-18); `engines.dsh`: `>=0.2.2-0 <0.4.0-0`; los rangos de peers DSH están en `package.json`. |
| Node | `^24.22.3 \|\| >=26.13.1`, solo ESM (`"type": "module"`). |
| Peer dependencies | `@deepseek-ai/cordis ^4.0.5-alpha.1 || ~4.2.0-alpha.3`, `@deepseek-ai/schemastery ^3.18.5-alpha.1 || ~3.20.0-alpha.3` y `@deepseek-ai/dsh-tools`, `@deepseek-ai/dsh-skill`, `@deepseek-ai/dsh-skill-filesystem` (rango peer `>=0.1.2-rc.1 <0.2.0 \|\| >=0.1.5-alpha.1 <0.2.0 \|\| >=0.1.6-0 <0.2.0 \|\| >=0.1.7-0 <0.2.0 \|\| >=0.2.0-0 <0.4.0-0 \|\| >=0.2.1-0 <0.4.0-0 \|\| >=0.2.2-0 <0.4.0-0 \|\| >=0.2.3-0 <0.4.0-0 \|\| >=0.3.0-0 <0.4.0-0`; todos compuestos por el bundle oficial `dsh-base`). |
| Plataforma | Donde corra DSH; el host es TypeScript y la mitad Web opcional es un bundle de tarjetas lazy-CJS. |
| Capacidades opcionales | Se buscan en tiempo de ejecución: `ctx.web`, `ctx.researchReport` (motor de sellado del plugin hermano), `ctx.jobs` (controller para jobs), `ctx.officeKit` (Word/Excel) y `ctx.commands` (adjuntado vía `ctx.inject`). |

## Ecosistema y calidad

- [Espejo en Gitee](https://gitee.com/perrylink/dsh-industry-research) (espejo sincronizado; GitHub es la referencia)
- [Página de dshfind](https://dshfind.com/plugins/PerryLink/dsh-industry-research) (instalaciones y ranking)
- [Informe OpenSSF Scorecard](https://securityscorecards.dev/viewer/?uri=github.com/PerryLink/dsh-industry-research) (impulsado por [.github/workflows/scorecard.yml](.github/workflows/scorecard.yml))
- [Informe de verificación de dsh-plugin-doctor](https://github.com/PerryLink/dsh-plugin-doctor#verified-徽章)
- [DSH Market](https://dsh.market/) (listado)
- **Canal de la tienda 1024**: ejecuta `npm i -g dsh1024` una vez y luego `dsh1024 plugin --profile web add dsh-industry-research` (cuenta para el ranking de instalaciones de [deepseek1024.com](https://deepseek1024.com))
- [Base de conocimiento del ecosistema](https://perrylink.github.io/dsh-plugin-guide/) (datos medidos, no marketing): guía de desarrollo de plugins · datos de selección · criterios de mantenimiento

## Desarrollo

```sh
pnpm install
pnpm run typecheck && pnpm run typecheck:ci     # cara de peers publicados + línea publicada con skipLibCheck desactivado
pnpm test                                       # vitest
pnpm run build                                  # scripts/prepare.mjs → lib/
pnpm run verify:self-contained && pnpm run verify:artifacts
pnpm run verify:readme-sync                     # paridad de estructura y claves de configuración entre los cinco README
pnpm run verify:skills                          # gate de frontmatter de skills
pnpm run pack:check
```

Las imágenes las genera [`scripts/gen-readme-assets.py`](scripts/gen-readme-assets.py) (Python + Pillow) y se pueden regenerar: `python scripts/gen-readme-assets.py`. Los SVG claro y oscuro viven en `docs/assets/`; el texto visible son solo tokens de comandos y artefactos, así que los cinco idiomas los comparten.

| Ruta | Contenido |
|---|---|
| `src/` | Entrada de plugin de función (`index.ts`), `config.ts`, las cinco herramientas y los modelos de datos puros |
| `skills/` | Los dos skills metodológicos en edición china e inglesa (paquetes `SKILL.md`) |
| `cordis.patch.yml` | Declaración de la fila del bundle, con cada clave documentada en línea |
| `test/` | Suite vitest (Context / ToolRuntime / SkillRegistry / WebRuntime reales) |
| `fixtures/` | Fixtures didácticos de baijiu (ficticios, claramente marcados) |
| `scripts/` | Build y gates: `prepare.mjs`, `verify-*`, `check-readme-sync.mjs`, `check-skills.mjs` |
| `docs/assets/` | Imágenes del README (generadas por este script) |
| `.github/workflows/` | CI, compat, plugin-doctor, release, scorecard |

Temas: `dsh`, `dsh-plugin`, `deepseek-harness`, `cordis`, `industry-research`, `company-research`, `research`, `report`

## Familia y agradecimientos

Este proyecto forma parte de la familia de plugins de DeepSeek Harness mantenida por [PerryLink](https://github.com/PerryLink) (todos Apache-2.0). Si te resulta útil, **una estrella ayuda a que la siguiente persona lo encuentre** — no desbloquea nada.

- Diseño e implementación iniciales por la sesión de desarrollo de `dsh-v0.2.2-rc.4`（2026-11-18）；`dsh-industry-research` (DeepSeek Harness).
- Las contribuciones externas son bienvenidas: abre un issue o un pull request.

<details>
<summary>Expandir todos los plugins</summary>

| Plugin | Estado |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 CONGELADO — ver el README del repo |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-drill-script-check](https://github.com/PerryLink/dsh-drill-script-check)** |  |
| **[dsh-eia-guide-check](https://github.com/PerryLink/dsh-eia-guide-check)** |  |
| **[dsh-emergency-plan](https://github.com/PerryLink/dsh-emergency-plan)** |  |
| **[dsh-essay-rubric-check](https://github.com/PerryLink/dsh-essay-rubric-check)** |  |
| **[dsh-evidence-check](https://github.com/PerryLink/dsh-evidence-check)** |  |
| **[dsh-export-ctl-check](https://github.com/PerryLink/dsh-export-ctl-check)** |  |
| **[dsh-fast](https://github.com/PerryLink/dsh-fast)** |  |
| **[dsh-fmea-table-check](https://github.com/PerryLink/dsh-fmea-table-check)** |  |
| **[dsh-forecast-penalty](https://github.com/PerryLink/dsh-forecast-penalty)** |  |
| **[dsh-fund-research](https://github.com/PerryLink/dsh-fund-research)** |  |
| **[dsh-github-bot](https://github.com/PerryLink/dsh-github-bot)** |  |
| **[dsh-gongwen-flow-check](https://github.com/PerryLink/dsh-gongwen-flow-check)** |  |
| **[dsh-gongwen-word-check](https://github.com/PerryLink/dsh-gongwen-word-check)** |  |
| **[dsh-guard-plan-qc](https://github.com/PerryLink/dsh-guard-plan-qc)** |  |
| **[dsh-hazchem-check](https://github.com/PerryLink/dsh-hazchem-check)** |  |
| **[dsh-hazplan-check](https://github.com/PerryLink/dsh-hazplan-check)** |  |
| **[dsh-hidden-risk-map](https://github.com/PerryLink/dsh-hidden-risk-map)** |  |
| **[dsh-hs-classify](https://github.com/PerryLink/dsh-hs-classify)** |  |
| **[dsh-icd-rule-check](https://github.com/PerryLink/dsh-icd-rule-check)** |  |
| **[dsh-industry-research](https://github.com/PerryLink/dsh-industry-research)** |  |
| **[dsh-lawcite-adapter](https://github.com/PerryLink/dsh-lawcite-adapter)** |  |
| **[dsh-laya](https://github.com/PerryLink/dsh-laya)** |  |
| **[dsh-lc-doc-check](https://github.com/PerryLink/dsh-lc-doc-check)** |  |
| **[dsh-learning-gap-check](https://github.com/PerryLink/dsh-learning-gap-check)** |  |
| **[dsh-library](https://github.com/PerryLink/dsh-library)** |  |
| **[dsh-local-ai](https://github.com/PerryLink/dsh-local-ai)** |  |
| **[dsh-lsp-actions](https://github.com/PerryLink/dsh-lsp-actions)** |  |
| **[dsh-mask](https://github.com/PerryLink/dsh-mask)** |  |
| **[dsh-mcp-panel](https://github.com/PerryLink/dsh-mcp-panel)** |  |
| **[dsh-medrec-qc](https://github.com/PerryLink/dsh-medrec-qc)** |  |
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 CONGELADO — ver el README del repo |
| **[dsh-nsfc-form-check](https://github.com/PerryLink/dsh-nsfc-form-check)** |  |
| **[dsh-nurse-record-check](https://github.com/PerryLink/dsh-nurse-record-check)** |  |
| **[dsh-observe](https://github.com/PerryLink/dsh-observe)** |  |
| **[dsh-origin-rvc-check](https://github.com/PerryLink/dsh-origin-rvc-check)** |  |
| **[dsh-ota-review-check](https://github.com/PerryLink/dsh-ota-review-check)** |  |
| **[dsh-output-styles](https://github.com/PerryLink/dsh-output-styles)** |  |
| **[dsh-paper-doc-adapter](https://github.com/PerryLink/dsh-paper-doc-adapter)** |  |
| **[dsh-param-repair](https://github.com/PerryLink/dsh-param-repair)** |  |
| **[dsh-permission-rules](https://github.com/PerryLink/dsh-permission-rules)** |  |
| **[dsh-permit-report-check](https://github.com/PerryLink/dsh-permit-report-check)** |  |
| **[dsh-phocinae](https://github.com/PerryLink/dsh-phocinae)** |  |
| **[dsh-phone-inbox](https://github.com/PerryLink/dsh-phone-inbox)** |  |
| **[dsh-pipeline-check](https://github.com/PerryLink/dsh-pipeline-check)** |  |
| **[dsh-pleading-draft](https://github.com/PerryLink/dsh-pleading-draft)** |  |
| **[dsh-policy-brief-draft](https://github.com/PerryLink/dsh-policy-brief-draft)** |  |
| **[dsh-power-loss-split](https://github.com/PerryLink/dsh-power-loss-split)** |  |
| **[dsh-power-ticket-check](https://github.com/PerryLink/dsh-power-ticket-check)** |  |
| **[dsh-ppap-check](https://github.com/PerryLink/dsh-ppap-check)** |  |
| **[dsh-primer](https://github.com/PerryLink/dsh-primer)** |  |
| **[dsh-protest-deadline](https://github.com/PerryLink/dsh-protest-deadline)** |  |
| **[dsh-railway-window](https://github.com/PerryLink/dsh-railway-window)** |  |
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 CONGELADO — ver el README del repositorio |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 CONGELADO — ver el README del repo |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 RETIRADO — ver el README del repositorio |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>

## Licencia

Apache-2.0 — ver [LICENSE](LICENSE).

<p align="center"><sub>Apache-2.0 · plugin de la comunidad, no afiliado a DeepSeek.</sub></p>
