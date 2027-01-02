# dsh-industry-research

**산업 및 기업 리서치를 검증 가능한 증거 체인으로 만듭니다 — 모든 수치에는 출처와 날짜가 붙고, 모든 데이터 공백은 명시적으로 선언됩니다.**

DeepSeek Harness용 산업·기업 리서치 도메인 팩: 5개 워크스페이스 도구, 2개 이중 언어(중/영) 방법론 스킬, 추가 전용 버전 원장 `versions.jsonl`을 제공합니다. 값이 있는 모든 지표는 등록된 `sourceRef`를 필수로 요구하며, 누락된 항목은 명시적 공백으로 유지합니다.

> 호환성: DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · 라이선스 `Apache-2.0`

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

```sh
dsh plugin --profile web add dsh-industry-research
```

![dsh-industry-research Web UI 도구 결과 카드 (industry_map 입력 및 실제 출력)](docs/assets/dsh-industry-research-tool-card-2026-12-13.png)

## 개요

`dsh-industry-research`는 산업 리서치를 재현 가능한 파이프라인으로 구조화합니다. 출처를 등록하고 가치사슬 그래프를 구축한 뒤, 공개 정책·뉴스를 타임라인으로 추적하고, 기업 문서를 스캔해 요약 카드를 만들고, 검증 가능한 보고서로 조립합니다. `dsh-research-report`가 마운트되어 있으면 봉인 엔진으로 출력하고, 없으면 `builtin-fallback`으로 정직하게 표기합니다.

![dsh-industry-research 아키텍처 다이어그램](docs/assets/dsh-industry-research-flow-v5-light.svg)

## 빠른 시작

1. **설치** (설치 후 프로파일 재시작):

   ```sh
   dsh plugin --profile web add dsh-industry-research
   # git 채널: dsh plugin --profile web add github:PerryLink/dsh-industry-research
   ```

2. **최소 설정** (기본값으로 즉시 사용 가능):

   ```yaml
   - insert:
       - id: dsh-industry-research
         name: dsh-industry-research
         config:
           industryRoot: industry-research
           offline: false
   ```

3. **확인 및 제거**:

   ```sh
   dsh --profile web --dump-config | grep dsh-industry-research
   # 제거: dsh plugin --profile web remove dsh-industry-research
   ```

## 핵심 기능

- **`industry_source`**: 공개 URL(`ctx.web` 경유) 또는 워크스페이스 파일을 SHA-256 해시가 포함된 `S<n>` 출처로 `sources.json`에 등록.
- **`industry_map`**: 상·중·하류 산업 체인 그래프(`chain.json`) 구축, 값 있는 지표에 `sourceRef` 강제, `renderSvg: true` 시 `chain.svg` 생성.
- **`industry_track`**: `ctx.web`으로 주제 검색·URL·RSS/Atom을 추적해 `timeline.jsonl`에 버전화 병합(`background: true` 지원).
- **`company_scan`**: 워크스페이스 텍스트/표 파일(`ctx.officeKit` 마운트 시 Office 형식 포함)을 스캔해 `card.json` + `card.md` 생성.
- **`industry_report`**: `versions.jsonl` 해시, 전달 계약 및 bull/bear 검증 후 봉인 또는 `builtin-fallback` 보고서 생성.
- **이중 언어 스킬 및 인터페이스**: `industry-research-method`, `company-research-method`, `ctx.industryResearch`, `/industry-research`, Web 도구 카드 제공.

## 설정

주요 10개 설정 키입니다. 전체 **17개 키**는 [docs/configuration.md](docs/configuration.md)를 참조하세요.

| 키 | 기본값 | 의미 |
|---|---|---|
| `enabled` | `true` | 마스터 스위치 (`false` 시 마운트 안 함) |
| `industryRoot` | `industry-research` | 산출물 루트 디렉터리 |
| `fetchTimeoutMs` | `20000` | `ctx.web` 단일 요청 타임아웃(ms) |
| `timelineMaxEntries` | `500` | 산업별 `timeline.jsonl` 최대 보관 건수 |
| `sourceAllowlist` | `[]` | 허용 출처 호스트 목록 (비어 있으면 모두 허용) |
| `sourceBlocklist` | `[]` | 차단 출처 호스트 목록 (allowlist보다 우선) |
| `offline` | `false` | 오프라인 모드 (로컬 워크스페이스 데이터만 사용) |
| `skillsDir` | *(미설정)* | 스킬 디렉터리 명시적 재정의 |
| `skillsLocale` | `zh` | 내장 방법론 스킬 언어: `zh` 또는 `en` |
| `reportLocale` | `zh` | 보고서 고정 문구 언어: `zh` 또는 `en` |

## FAQ

- **데이터는 어디에 저장되나요?** 모든 산출물은 `<workspace>/<industryRoot>/`에 저장되며 자격 증명을 저장하지 않습니다. 네트워크는 `ctx.web`만 사용하며 `offline: true` 시 완전 오프라인입니다.
- **`ctx.web`이나 `ctx.researchReport`가 없으면 조용히 실패하나요?** 아니요. 누락 능력을 명시해 실패하거나 `builtin-fallback`(`unverified` 표기)으로 전환합니다.
- **PDF를 직접 읽을 수 있나요?** 아니요. 먼저 텍스트나 CSV로 변환해 주세요.

## 보안 경계

- **워크스페이스 격리**: 산업·기업명은 단일 경로 세그먼트로 검증하며 양방향 `path.resolve`로 경로 이탈을 차단합니다.
- **구조적 출처 검증**: 모든 출처에 SHA-256 해시를 기록하고 출처 없는 수치는 검증 오류를 발생시킵니다.
- **연구 전용 규정 준수**: 도구 설명, 카드, 보고서에 투자 조언이 아님을 명시합니다.

## 권한 및 데이터

- **선언 권한**: `fs:workspace-write`, `network:ctx-web-only`, `session:read`, `native-code:none`.
- **텔레메트리**: 없음 ([PRIVACY.md](PRIVACY.md) 참조).

## 알려진 제한

- Cordis 이벤트는 세션 로그에 기록되지 않으며 영구 상태는 워크스페이스 산출물과 `versions.jsonl`에 보관됩니다.
- PDF 직접 파싱 미지원; 자동 초안은 기계적 조립이므로 최종 서술은 등록된 증거를 바탕으로 작성합니다.

## 상호운용성

- 최소 주입 `inject = ['skills', 'tools']`만 사용하며 waterfall 리스너나 HTTP 라우트를 등록하지 않습니다.
- 정기 갱신은 호스트 스케줄러에 위임합니다 ([docs/scheduling.md](docs/scheduling.md)).

## 호환성

| 항목 | 상태 |
|---|---|
| Harness | DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (자세한 내용: [docs/compatibility.md](docs/compatibility.md)) |
| Node | `^24.22.3 \|\| >=26.13.1` (ESM) |
| 플랫폼 | 크로스 플랫폼 (TypeScript 호스트 + 선택적 Web 도구 카드) |
| 선택 서비스 | `ctx.web`, `ctx.researchReport`, `ctx.jobs`, `ctx.officeKit`, `ctx.commands` |

## 개발 및 생태계

```sh
pnpm install
pnpm run typecheck && pnpm run typecheck:ci
pnpm test && pnpm run build
pnpm run verify:self-contained && pnpm run verify:artifacts
pnpm run verify:readme-sync && pnpm run verify:skills
```

## 패밀리 및 크레딧

PerryLink DeepSeek Harness 플러그인 패밀리 구성원입니다. 전체 목록은 [docs/family.md](docs/family.md)를 참조하세요. [Apache License 2.0](LICENSE)으로 배포됩니다.
