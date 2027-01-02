# dsh-industry-research

**Превратите отраслевое и корпоративное исследование в проверяемую цепочку доказательств: каждая цифра снабжена источником и датой, а каждый пробел указан явно.**

Отраслевой пакет для DeepSeek Harness: 5 инструментов рабочей области, 2 двуязычных методологических навыка и журнал версий артефактов `versions.jsonl` (только добавление). Любая числовая метрика требует зарегистрированной ссылки `sourceRef`, а отсутствующие значения остаются явными пробелами.

> Совместимость: DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · Лицензия `Apache-2.0`

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

```sh
dsh plugin --profile web add dsh-industry-research
```

![Карточка инструмента dsh-industry-research в Web UI DSH с выводом industry_map](docs/assets/dsh-industry-research-tool-card-2026-12-13.png)

## Обзор

`dsh-industry-research` организует исследование в воспроизводимый конвейер: регистрация источников и построение цепочки создания стоимости, отслеживание публичных новостей и регуляторики в версионированной ленте, сканирование файлов компаний в карточки и сборка проверяемого отчёта. При наличии `dsh-research-report` отчёты запечатываются через `ctx.researchReport`, иначе используется встроенный режим `engine: 'builtin-fallback'`.

![Архитектурная схема dsh-industry-research](docs/assets/dsh-industry-research-flow-v5-light.svg)

## Быстрый старт

1. **Установка** (перезапустите профиль после установки):

   ```sh
   dsh plugin --profile web add dsh-industry-research
   # канал git: dsh plugin --profile web add github:PerryLink/dsh-industry-research
   ```

2. **Минимальная конфигурация** (работает из коробки):

   ```yaml
   - insert:
       - id: dsh-industry-research
         name: dsh-industry-research
         config:
           industryRoot: industry-research
           offline: false
   ```

3. **Проверка и удаление**:

   ```sh
   dsh --profile web --dump-config | grep dsh-industry-research
   # Удаление: dsh plugin --profile web remove dsh-industry-research
   ```

## Основные возможности

- **`industry_source`**: регистрирует публичный URL (через `ctx.web`) или файл рабочей области как `S<n>` с SHA-256 в `sources.json`.
- **`industry_map`**: строит граф цепочки поставок (`chain.json`) с обязательным `sourceRef` для числовых метрик и генерацией `chain.svg` (`renderSvg: true`).
- **`industry_track`**: отслеживает темы, явные URL и RSS/Atom через `ctx.web` с записью в `timeline.jsonl` (поддержка `background: true`).
- **`company_scan`**: сканирует текстовые/табличные файлы (и Office при наличии `ctx.officeKit`) в `card.json` + `card.md`.
- **`industry_report`**: проверяет хеши `versions.jsonl`, контракт доставки и проверки bull/bear, затем запечатывает или выпускает отчёт `builtin-fallback`.
- **Двуязычные навыки и интерфейсы**: включает `industry-research-method`, `company-research-method`, `ctx.industryResearch`, `/industry-research` и Web-карточки.

## Конфигурация

Ниже приведены 10 основных ключей; все **17 ключей** описаны в [docs/configuration.md](docs/configuration.md).

| Ключ | По умолчанию | Значение |
|---|---|---|
| `enabled` | `true` | Главный переключатель (`false` отключает монтирование) |
| `industryRoot` | `industry-research` | Корневой каталог артефактов |
| `fetchTimeoutMs` | `20000` | Таймаут одного запроса `ctx.web` (мс) |
| `timelineMaxEntries` | `500` | Максимум записей на отрасль в `timeline.jsonl` |
| `sourceAllowlist` | `[]` | Белый список хостов (пустой = разрешить все) |
| `sourceBlocklist` | `[]` | Чёрный список хостов (приоритет выше белого списка) |
| `offline` | `false` | Офлайн-режим (только локальные данные рабочей области) |
| `skillsDir` | *(не задано)* | Явное переопределение каталога навыков |
| `skillsLocale` | `zh` | Язык методологических навыков: `zh` или `en` |
| `reportLocale` | `zh` | Язык шаблонных разделов отчёта: `zh` или `en` |

## FAQ

- **Где хранятся данные?** В `<workspace>/<industryRoot>/`. Учётные данные не сохраняются; сеть используется только через `ctx.web`, при `offline: true` — полностью офлайн.
- **Что будет без `ctx.web` или `ctx.researchReport`?** Никаких скрытых сбоев: явная ошибка или переход на `builtin-fallback` с пометкой `unverified`.
- **Можно ли напрямую читать PDF?** Нет, сначала преобразуйте PDF в текст или CSV.

## Границы безопасности

- **Изоляция рабочей области**: проверка имён как одного сегмента пути и двусторонняя проверка `path.resolve`.
- **Происхождение по конструкции**: SHA-256 для каждого источника; числа без `sourceRef` отклоняются валидацией.
- **Только для исследований**: инструменты, карточки и отчёты содержат оговорку об отсутствии инвестиционных рекомендаций.

## Права и данные

- **Заявленные права**: `fs:workspace-write`, `network:ctx-web-only`, `session:read`, `native-code:none`.
- **Телеметрия**: отсутствует (см. [PRIVACY.md](PRIVACY.md)).

## Известные ограничения

- События Cordis не пишутся в журнал сессии; постоянное состояние хранится в артефактах и `versions.jsonl`.
- Нет прямого парсера PDF; авточерновик собирается механически.

## Совместимость с другими плагинами

- Минимальное внедрение `inject = ['skills', 'tools']`; без waterfall-слушателей и HTTP-маршрутов.
- Периодическое обновление выполняется планировщиком хоста (см. [docs/scheduling.md](docs/scheduling.md)).

## Совместимость

| Параметр | Статус |
|---|---|
| Harness | DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (см. [docs/compatibility.md](docs/compatibility.md)) |
| Node | `^24.22.3 \|\| >=26.13.1` (ESM) |
| Платформа | Кроссплатформенный (TypeScript-хост + опциональные Web-карточки) |
| Опциональные сервисы | `ctx.web`, `ctx.researchReport`, `ctx.jobs`, `ctx.officeKit`, `ctx.commands` |

## Разработка и экосистема

```sh
pnpm install
pnpm run typecheck && pnpm run typecheck:ci
pnpm test && pnpm run build
pnpm run verify:self-contained && pnpm run verify:artifacts
pnpm run verify:readme-sync && pnpm run verify:skills
```

## Семейство и благодарности

Часть семейства плагинов PerryLink для DeepSeek Harness — полный каталог в [docs/family.md](docs/family.md). Лицензия [Apache License 2.0](LICENSE).
