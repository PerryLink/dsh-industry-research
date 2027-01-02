# dsh-industry-research

[![npm version](https://img.shields.io/npm/v/dsh-industry-research?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-industry-research)
[![CI status](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-industry-research/ci.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-industry-research/actions/workflows/ci.yml)
[![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE)
[![npm downloads](https://img.shields.io/npm/dm/dsh-industry-research?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-industry-research)
[![dshfind downloads](https://dshfind.com/api/badge/PerryLink/dsh-industry-research?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-industry-research?ref=badge)

**Transforme a pesquisa setorial em uma cadeia de evidências verificável — cada número traz fonte e data, e cada lacuna é declarada explicitamente.**

Um pacote de domínio do DeepSeek Harness para pesquisa setorial e de empresas: 5 ferramentas de workspace, 2 skills metodológicas bilíngues e um livro-razão de artefatos `versions.jsonl` somente anexação. Toda métrica numérica exige uma `sourceRef` registrada, valores ausentes permanecem como lacunas explícitas e buscas externas rodam apenas em fontes públicas via `ctx.web` para apoio à pesquisa.

<!-- automd:compat -->
> Compatibilidade: DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · Licença `Apache-2.0` · Última verificação `dsh-v0.4.0-rc.1` (2026-12-24)
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Downloads acumulados no npm: **21,983** (2026-08-19 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-08-19:2026-12-21/dsh-industry-research); contagem bruta do npm incl. CI/espelhos/bots)
<!-- /automd:npm-downloads -->

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

```sh
dsh plugin --profile web add dsh-industry-research
```

![Real tool card screenshot of dsh-industry-research in DeepSeek Harness Web UI showing expanded industry_map input and real output](docs/assets/dsh-industry-research-tool-card-2026-12-13.png)

*Captura real (2026-12-13, DSH `dsh-v0.3.0-rc.1` Web UI): cartões reais de `industry_map`, `company_scan` e `industry_report` rodando nos fixtures de baijiu do repositório. Apenas para pesquisa, não constitui recomendação de investimento.*

*Plugin comunitário, sem afiliação com a DeepSeek. Repositório canônico: <https://github.com/PerryLink/dsh-industry-research> ([espelho no Gitee](https://gitee.com/perrylink/dsh-industry-research)).*

## O que é

`dsh-industry-research` estrutura a pesquisa setorial em um pipeline reproduzível: registra fontes e constrói um grafo de cadeia de valor, acompanha políticas públicas e notícias em uma linha do tempo versionada, analisa arquivos de empresas em fichas rápidas estruturadas e monta um relatório verificável. Toda métrica com valor deve referenciar uma `sourceRef` registrada, e dados ausentes ficam como lacunas explícitas. Quando `dsh-research-report` está montado, os relatórios são selados via `ctx.researchReport`; caso contrário, o fallback embutido grava artefatos versionados marcados honestamente como `engine: 'builtin-fallback'`.

![dsh-industry-research architecture diagram showing industry_map, industry_track, and company_scan feeding the SHA-256 evidence registry, industry_report contract gate, dual output paths, and versions.jsonl ledger](docs/assets/dsh-industry-research-flow-v5-light.svg)

*Arquitetura: três fontes (`industry_map` / `industry_track` / `company_scan`) → registro de evidências SHA-256 → portão de contrato `industry_report` → saída dupla (selagem `ctx.researchReport` ou `builtin-fallback`), respaldado por `versions.jsonl` verificado por hash.*

## Início rápido

1. **Instalar** (npm recomendado; reinicie o perfil para ativar):

   ```sh
   # Canal npm (recomendado)
   dsh plugin --profile web add dsh-industry-research
   # Canal git (commit fixado ou último main)
   dsh plugin --profile web add github:PerryLink/dsh-industry-research
   ```

2. **Configuração mínima** (funciona de imediato; sobrescreva apenas para mudar o diretório raiz ou ativar o modo offline):

   ```yaml
   - insert:
       - id: dsh-industry-research
         name: dsh-industry-research
         config:
           industryRoot: industry-research
           offline: false
   ```

3. **Verificar e desinstalar**:

   ```sh
   dsh --profile web --dump-config | grep dsh-industry-research
   # Windows PowerShell
   dsh --profile web --dump-config | Select-String dsh-industry-research
   # Na sessão: carregue industry-research-method, execute industry_map → industry_track → industry_report
   # Desinstalar: dsh plugin --profile web remove dsh-industry-research
   ```

### Sobrecarga em execução e resumo de permissões

| Dimensão | Detalhes |
|---|---|
| Superfícies montadas | 5 ferramentas (`industry_map`, `industry_track`, `industry_source`, `company_scan`, `industry_report`), 2 skills bilíngues, serviço somente leitura `ctx.industryResearch`, comando opcional `/industry-research` e cartões Web |
| Permissões declaradas | `fs:workspace-write`, `network:ctx-web-only`, `session:read`, `native-code:none`; E/S restrita ao workspace sem binários nativos |
| Rede e telemetria | Fontes públicas e RSS/Atom apenas via `ctx.web`; totalmente offline com `offline: true`; zero telemetria — veja [PRIVACY.md](PRIVACY.md) |
| Desempenho e custo | E/S local determinística e checagens SHA-256 sem chamadas extras de modelo; orçamento de busca limitado por `track.*` e `fetchTimeoutMs` |

### Instalar pelo DSH Desktop Market

Navegue por todos os plugins PerryLink no DSH Desktop Market: **Market → Sources → Add Source → cole** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ Select**. A instalação continua passando pela verificação de identidade npm e pela sua confirmação.

## Recursos principais

- **`industry_source`**: Registra uma URL pública (obtida via `ctx.web` com snapshot limitado) ou arquivo do workspace em `sources.json`, retornando referências estáveis `S<n>` para `sourceRef`.
- **`industry_map`**: Cria ou atualiza grafos de cadeia upstream/midstream/downstream (`chain.json`) com `sourceRef` obrigatório em métricas com valor, `statusAsOf` em asserções de status, validação opcional de `taxonomyCode` e renderização determinística de `chain.svg` (`renderSvg: true`).
- **`industry_track`**: Rastreia políticas públicas e notícias via busca temática em `ctx.web`, `urls` explícitas, feeds RSS/Atom (`feeds`) e listas de hosts permitidos/bloqueados em `timeline.jsonl` versionado; suporta `background: true` via `ctx.jobs`.
- **`company_scan`**: Lê arquivos de texto/tabulares do workspace (além de formatos Office quando `ctx.officeKit` está montado; PDF excluído), extrai esboços e linhas candidatas numéricas em `card.json` + `card.md`, com lote `companies` e `parallel: true` opcional.
- **`industry_report`**: Verifica hashes de `versions.jsonl`, aplica o contrato de entrega e checagens deterministas bull/bear, e sela via `ctx.researchReport` ou emite um relatório versionado `builtin-fallback` + manifesto.
- **Skills bilíngues e superfícies**: Inclui `industry-research-method` e `company-research-method` (`skills/` e `skills-en/`), emite eventos Cordis tipados `industry-research/*`, e oferece cartões Web, `presets/industry-research.patch.yml` opcional, `ctx.industryResearch` e `/industry-research`.

### Ferramentas e superfícies

| Superfície | Tipo | Descrição |
|---|---|---|
| `industry_source` | Ferramenta | Registra URLs públicas ou arquivos do workspace como `S<n>` com SHA-256 |
| `industry_map` | Ferramenta | Valida e persiste `chain.json` / `chain.svg`, listando lacunas e gargalos |
| `industry_track` | Ferramenta | Busca e captura feeds/URLs públicas em `timeline.jsonl` versionado |
| `company_scan` | Ferramenta | Escaneia arquivos de empresas em `card.json` + `card.md` (único ou em lote) |
| `industry_report` | Ferramenta | Verifica hashes e contrato, depois sela ou emite relatórios versionados de fallback |
| `ctx.industryResearch` | Serviço | `listIndustries` e `readArtifacts` somente leitura |
| `/industry-research` | Comando | Lista artefatos setoriais e lacunas explícitas (requer `ctx.commands`) |

### Exemplos

Sucesso observado (grafo offline de `industry_map` com detecção explícita de lacunas):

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

Ramo de falha observado (métrica com valor sem `sourceRef` falha explicitamente):

```text
isError=true; error.message=chain 校验失败（1 项）：node "upstream-1" metric "市场规模" carries a value without a sourceRef — register the source or mark the slot 待补 (omit value)
```

### Estrutura de dados

```text
<workspace>/<industryRoot>/
  versions.jsonl                 # Livro-razão de versões de artefatos (SHA-256 + timestamp + tipo de mudança)
  <industry>/chain.json          # industry_map (chain.svg opcional)
  <industry>/timeline.jsonl      # industry_track
  <industry>/sources.json        # Referências de fontes registradas (S1, S2...)
  <industry>/reports/<ts>/       # industry_report (report.md + manifest.json)
  companies/<company>/card.*     # company_scan
```

## Configuração

A configuração estática fica no `cordis.patch.yml` do seu perfil como campos `Config` do Schemastery; valores inválidos falham explicitamente ao carregar. Sobrescrever por `id` substitui toda a linha, portanto declare novamente todas as chaves necessárias.

Chaves mais usadas:

| Chave | Padrão | Significado |
|---|---|---|
| `enabled` | `true` | Chave geral; `false` não monta nenhuma capacidade |
| `industryRoot` | `industry-research` | Diretório raiz dos artefatos (relativo ao workspace da sessão ou absoluto) |
| `fetchTimeoutMs` | `20000` | Tempo limite por requisição (ms) para busca/coleta em `ctx.web` |
| `timelineMaxEntries` | `500` | Máximo de entradas retidas por setor em `timeline.jsonl` |
| `sourceAllowlist` | `[]` | Hostnames de fontes permitidos (vazio = permitir todos) |
| `sourceBlocklist` | `[]` | Hostnames de fontes bloqueados (tem precedência sobre allowlist) |
| `offline` | `false` | Modo offline usando apenas dados locais do workspace |
| `skillsDir` | *(não definido)* | Substituição explícita do diretório de skills; padrão usa `skills/` ou `skills-en/` embutidos |
| `skillsLocale` | `zh` | Idioma das skills metodológicas embutidas: `zh` ou `en` |
| `reportLocale` | `zh` | Idioma do texto padrão do relatório: `zh` ou `en` |

Veja [docs/configuration.md](docs/configuration.md) para todas as **17 chaves de configuração** (incluindo `track.*` e `scan.*`) e exemplos de patch de perfil.

## Perguntas frequentes (FAQ)

### Onde os dados ficam armazenados e algo é enviado externamente?

Todos os artefatos ficam sob `<workspace>/<industryRoot>/`. O plugin não armazena credenciais nem faz chamadas de rede diretas; buscas web passam exclusivamente pelo `ctx.web` do host, e `offline: true` desativa o acesso à rede totalmente. Exporte fontes pagas manualmente e passe-as via `dataFiles`.

### O que acontece se `ctx.web` ou `ctx.researchReport` não estiverem montados?

Nada falha silenciosamente. A falta de `ctx.web` faz `industry_track` falhar explicitamente indicando a capacidade ausente; a falta de `ctx.researchReport` direciona `industry_report` para `builtin-fallback` com afirmações marcadas como `unverified`. Sem `ctx.jobs`, `parallel: true` degrada para execução sequencial, enquanto `background: true` falha explicitamente.

### Haverá conflito com outros plugins?

Não. Ele injeta apenas `skills` e `tools`, resolve serviços opcionais via `ctx.get(...)` no momento da chamada e não registra listeners em cascata nem rotas HTTP.

### Qual é a sobrecarga de desempenho?

As operações centrais são E/S local determinística e hashing SHA-256 sem chamadas de modelo. A atividade de rede ocorre apenas em caminhos explícitos de rastreamento/busca limitados por `track.maxFetchesPerCall` e `fetchTimeoutMs`.

### Ele consegue ler PDFs diretamente?

Não. Ele lê `.md/.txt/.csv/.tsv/.json` (mais formatos Office quando `ctx.officeKit` está montado). Converta PDFs para texto ou CSV primeiro.

## Limites de segurança

- **Isolamento do workspace**: Nomes de setores e empresas são validados como segmentos únicos de caminho; arquivos de dados passam por verificações bilaterais de contenção com `path.resolve`.
- **Proveniência por construção**: Fontes registradas carregam hashes SHA-256, números sem fonte falham na validação e linhas corrompidas na timeline são ignoradas e contabilizadas explicitamente.
- **Degradação honesta**: Serviços opcionais ausentes falham explicitamente ou geram artefatos de fallback claramente rotulados.
- **Registro reversível**: Todas as contribuições usam `ctx.effect()` / `register()` para descarregamento limpo.
- **Conformidade apenas para pesquisa**: Descrições de ferramentas, fichas e relatórios trazem avisos de uso exclusivo para pesquisa e atribuições datadas de fontes.

## Permissões e dados

- **Permissões declaradas**: `fs:workspace-write`, `network:ctx-web-only`, `session:read`, `native-code:none`.
- **Armazenamento**: Grava somente sob `<workspace>/<industryRoot>/`; não armazena credenciais.
- **Telemetria**: Nenhuma. Sem analytics, contas ou envio de dados à PerryLink — veja [PRIVACY.md](PRIVACY.md).

## Limitações conhecidas

- **Eventos Cordis ficam fora dos logs de sessão**: `industry-research/*` são eventos de observabilidade; o estado durável fica nos artefatos do workspace e em `versions.jsonl`.
- **Relatórios permanecem como arquivos no workspace**: Relatórios versionados ficam no diretório do workspace e abrem por ações de abertura de arquivo do host nos cartões Web.
- **Sem parser de PDF**: Converta PDFs para texto/CSV antes; a conversão de Office requer `ctx.officeKit` opcional.
- **Texto das ferramentas centrado em chinês**: Skills e textos padrão de relatório seguem `skillsLocale`/`reportLocale`, enquanto descrições de ferramentas e saídas brutas permanecem no idioma original.
- **Tag de procedência do motor**: `dsh-research-report` marca evidências inline do workspace como `originUnverified` e exibe essa nota nos resultados.
- **Rascunho automático mecânico**: A qualidade narrativa vem de um `draft` redigido por LLM ancorado em evidências registradas.

## Interoperabilidade

- **Injeção mínima**: `inject = ['skills', 'tools']`; os opcionais `ctx.web`, `ctx.researchReport`, `ctx.jobs` e `ctx.officeKit` são resolvidos via `ctx.get(...)`, e `ctx.commands` via `ctx.inject` opcional.
- **Zero listeners compartilhados**: Não registra listeners em cascata (`agent/pre-step`, `tools/*`), evitando interferência na cadeia.
- **Provedor de skills isolado**: Monta como `industry-research` com `includeDefaultRoots: false`, sem sobrescrever raízes globais de skills.
- **Agendamento e preset**: Atualizações recorrentes usam o agendamento do host (veja [docs/scheduling.md](docs/scheduling.md)); o preset autônomo opcional fica em `presets/industry-research.patch.yml`.

## Compatibilidade

| Dimensão | Status |
|---|---|
| Harness | DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (última verificação `dsh-v0.4.0-rc.1`, 2026-12-24) |
| Node | `^24.22.3 \|\| >=26.13.1` (ESM) |
| Plataforma | Multiplataforma (host TypeScript + cartões Web lazy-CJS opcionais) |
| Serviços opcionais | `ctx.web`, `ctx.researchReport`, `ctx.jobs`, `ctx.officeKit`, `ctx.commands` |

## Desenvolvimento e ecossistema

```sh
pnpm install
pnpm run typecheck && pnpm run typecheck:ci
pnpm test
pnpm run build
pnpm run verify:self-contained && pnpm run verify:artifacts
pnpm run verify:readme-sync && pnpm run verify:skills
pnpm run pack:check
```

- Espelhos e distribuição: [Espelho Gitee](https://gitee.com/perrylink/dsh-industry-research) · [Página dshfind](https://dshfind.com/plugins/PerryLink/dsh-industry-research) · [DSH Market](https://dsh.market/) · `dsh1024` ([deepseek1024.com](https://deepseek1024.com))
- Qualidade e guia: [OpenSSF Scorecard](https://securityscorecards.dev/viewer/?uri=github.com/PerryLink/dsh-industry-research) · [dsh-plugin-doctor](https://github.com/PerryLink/dsh-plugin-doctor#verified-徽章) · [Guia de campo do ecossistema](https://perrylink.github.io/dsh-plugin-guide/)

## Família e créditos

Parte da família de plugins DeepSeek Harness da [PerryLink](https://github.com/PerryLink) — veja [docs/family.md](docs/family.md) para o catálogo completo. Se este plugin ajudar seu fluxo de trabalho, considere dar uma estrela ao repositório; issues e pull requests são bem-vindos.

Licenciado sob [Apache License 2.0](LICENSE).
