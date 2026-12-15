/**
 * The `industry_track` tool: loud failure without the web capability (and in
 * offline mode), the full happy path over the REAL web seam with scripted
 * providers (dedupe across calls, allow/block lists, fetch-failure notes,
 * snapshot hashes), and the track event.
 * @module dsh-industry-research/test/track.spec
 */

import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { afterEach, describe, expect, it } from 'vitest'
import { mountBase, mountJobs, mountPlugin, mountWeb, callTool, stubFetch, stubSearch, unmountBase, type BaseHarness } from './harness.ts'
import type { IndustryTrackValue } from '../src/tools/track.ts'
import type { TrackEventPayload } from '../src/events.ts'

const cleanups: Array<() => Promise<void>> = []
afterEach(async () => {
  await Promise.all(cleanups.splice(0).map(cleanup => cleanup()))
})

/** Mount a base + plugin and register their teardown. */
async function setup(config: Record<string, unknown> = {}): Promise<BaseHarness> {
  const base = await mountBase(`track-${cleanups.length}`)
  const fiber = await mountPlugin(base, config)
  cleanups.push(async () => { await fiber.dispose(); await unmountBase(base) })
  return base
}

describe('industry_track capability gates', () => {
  it('fails loud naming ctx.web when no web seam is mounted', async () => {
    const base = await setup()
    const result = await callTool(base, 'industry_track', { industry: '示例' })
    expect(result.isError).toBe(true)
    expect(result.error?.message).toContain('ctx.web')
    expect(result.error?.message).toContain('dsh-web')
  })

  it('fails loud naming offline when offline: true', async () => {
    const base = await setup({ offline: true })
    const result = await callTool(base, 'industry_track', { industry: '示例' })
    expect(result.isError).toBe(true)
    expect(result.error?.message).toContain('offline')
  })

  it('fails closed when the search provider throws (no silent empty timeline)', async () => {
    const base = await setup()
    await mountWeb(base, {
      id: 'stub-search-fail',
      available: () => true,
      search: () => Promise.reject(Object.assign(new Error('search exploded'), { code: 'WEB_SEARCH_FAILED' })),
    })
    const result = await callTool(base, 'industry_track', { industry: '示例' })
    expect(result.isError).toBe(true)
    expect(result.error?.message).toContain('search exploded')
  })
})

describe('industry_track over the real web seam', () => {
  it('merges entries with snapshot hashes, dedupes across calls, and emits the event', async () => {
    const base = await setup()
    await mountWeb(base, stubSearch([
      { url: 'https://gov.test/policy-1', title: '产业政策一', snippet: '摘要一', publishedAt: '2026-08-01' },
      { url: 'https://news.test/item-2', title: '要闻二', publishedAt: '2026-08-05' },
    ]), stubFetch({ 'https://gov.test/policy-1': '政策一全文' }))
    const events: TrackEventPayload[] = []
    base.ctx.on('industry-research/track', payload => { events.push(payload) })

    const first = await callTool(base, 'industry_track', { industry: '示例' })
    expect(first.isError).toBe(false)
    const firstValue = first.value as unknown as IndustryTrackValue
    expect(firstValue.added).toHaveLength(2)
    expect(firstValue.total).toBe(2)
    const policy = firstValue.added.find(entry => entry.url === 'https://gov.test/policy-1')
    expect(policy?.snapshotHash).toMatch(/^[0-9a-f]{64}$/u)
    const news = firstValue.added.find(entry => entry.url === 'https://news.test/item-2')
    expect(news?.snapshotHash).toMatch(/^[0-9a-f]{64}$/u)
    expect(events).toHaveLength(1)
    expect(events[0]?.added).toBe(2)

    const second = await callTool(base, 'industry_track', { industry: '示例' })
    const secondValue = second.value as unknown as IndustryTrackValue
    expect(secondValue.added).toHaveLength(0)
    expect(secondValue.duplicates).toBe(2)
    expect(secondValue.total).toBe(2)

    const persisted = (await readFile(join(base.workspace, 'industry-research', '示例', 'timeline.jsonl'), 'utf8')).trim().split('\n')
    expect(persisted).toHaveLength(2)
  })

  it('applies the blocklist, the since filter, and records fetch failures honestly', async () => {
    const base = await setup({ sourceBlocklist: ['blocked.test'] })
    await mountWeb(base, stubSearch([
      { url: 'https://blocked.test/x', title: '被拦截', publishedAt: '2026-08-01' },
      { url: 'https://ok.test/old', title: '过早', publishedAt: '2020-01-01' },
      { url: 'https://ok.test/new', title: '新政策', publishedAt: '2026-08-10' },
      { url: 'https://fail.test/y', title: '抓取失败', publishedAt: '2026-08-11' },
    ]), stubFetch({}, new Set(['https://fail.test/y'])))
    const result = await callTool(base, 'industry_track', { industry: '示例', since: '2026-01-01' })
    const value = result.value as unknown as IndustryTrackValue
    expect(value.blocked).toBe(1)
    expect(value.tooOld).toBe(1)
    expect(value.added.map(entry => entry.url).sort()).toEqual(['https://fail.test/y', 'https://ok.test/new'])
    const failed = value.added.find(entry => entry.url === 'https://fail.test/y')
    expect(failed?.snapshotHash).toBeNull()
    expect(failed?.note).toContain('快照抓取失败')
    expect(value.fetchFailed).toHaveLength(1)
  })

  it('honors the fetch budget: sources beyond it stay citation-only', async () => {
    const base = await setup({ track: { maxFetchesPerCall: 1 } })
    await mountWeb(base, stubSearch([
      { url: 'https://a.test/1', title: '一', publishedAt: '2026-08-01' },
      { url: 'https://a.test/2', title: '二', publishedAt: '2026-08-02' },
    ]), stubFetch({}))
    const result = await callTool(base, 'industry_track', { industry: '示例' })
    const value = result.value as unknown as IndustryTrackValue
    expect(value.added).toHaveLength(2)
    const withHash = value.added.filter(entry => entry.snapshotHash !== null)
    expect(withHash).toHaveLength(1)
    const beyond = value.added.find(entry => entry.snapshotHash === null)
    expect(beyond?.note).toContain('超出本次抓取预算')
  })

  it('does not hash an HTTP error page as a source snapshot', async () => {
    const base = await setup()
    await mountWeb(base, stubSearch([
      { url: 'https://bad.test/404', title: '错误页', publishedAt: '2026-08-01' },
    ]), {
      id: 'stub-http-404',
      available: () => true,
      fetch: async (request: { url: string }) => ({
        url: request.url,
        statusCode: 404,
        body: { kind: 'text' as const, content: 'not found' },
        truncated: false,
      }),
    })
    const result = await callTool(base, 'industry_track', { industry: '示例' })
    const value = result.value as unknown as IndustryTrackValue
    expect(value.added).toHaveLength(1)
    expect(value.added[0]?.snapshotHash).toBeNull()
    expect(value.added[0]?.note).toContain('HTTP 404')
  })

  it('stores fetched bodies, registers fetched-page sources, and keeps final URLs/truncation honest', async () => {
    const base = await setup()
    await mountWeb(base, stubSearch([
      { url: 'https://gov.test/policy-1', title: '政策一', publishedAt: '2026-08-01' },
    ]), {
      id: 'stub-final',
      available: () => true,
      fetch: async () => ({
        url: 'https://gov.test/policy-1/final',
        statusCode: 200,
        body: { kind: 'html' as const, content: '<html><body>政策一全文</body></html>' },
        truncated: true,
      }),
    })
    const result = await callTool(base, 'industry_track', { industry: '示例' })
    expect(result.isError).toBe(false)
    const value = result.value as unknown as IndustryTrackValue
    const entry = value.added[0]!
    expect(entry.sourceRef).toBe('S1')
    expect(entry.finalUrl).toBe('https://gov.test/policy-1/final')
    expect(entry.snapshotTruncated).toBe(true)
    expect(entry.snapshotPath).toMatch(/^snapshots\/[0-9a-f]{64}\.html$/u)
    expect(entry.note).toContain('截断')
    const industryDir = join(base.workspace, 'industry-research', '示例')
    const sources = JSON.parse(await readFile(join(industryDir, 'sources.json'), 'utf8')) as { items: Array<{ ref: string; kind: string; contentPath?: string; truncated?: boolean }> }
    expect(sources.items[0]).toMatchObject({ ref: 'S1', kind: 'fetched-page', contentPath: entry.snapshotPath, truncated: true })
    expect(await readFile(join(industryDir, entry.snapshotPath!), 'utf8')).toContain('政策一全文')
    const versions = await readFile(join(base.workspace, 'industry-research', 'versions.jsonl'), 'utf8')
    expect(versions).toContain(`示例/${entry.snapshotPath}`)
    expect(versions).toContain('timeline.jsonl')
    expect(versions).toContain('sources.json')
  })

  it('registers a snippet-only source for a failed fetch and surfaces truncated searches', async () => {
    const base = await setup()
    await mountWeb(base, {
      id: 'stub-truncated-search',
      available: () => true,
      search: async () => ({
        sources: [{ url: 'https://fail.test/x', title: '抓不到', snippet: '只有摘要', publishedAt: '2026-08-01' }],
        truncated: true,
      }),
    }, stubFetch({}, new Set(['https://fail.test/x'])))
    const result = await callTool(base, 'industry_track', { industry: '示例', topics: ['示例 政策'] })
    expect(result.isError).toBe(false)
    const value = result.value as unknown as IndustryTrackValue
    expect(value.searchTruncated).toHaveLength(1)
    const entry = value.added[0]!
    expect(entry.sourceRef).toBe('S1')
    expect(entry.snapshotHash).toBeNull()
    const sources = JSON.parse(await readFile(join(base.workspace, 'industry-research', '示例', 'sources.json'), 'utf8')) as { items: Array<{ kind: string; contentKind?: string }> }
    expect(sources.items[0]).toMatchObject({ kind: 'search-snippet', contentKind: 'snippet' })
  })

  it('tracks an explicit URL without a search and extracts its page metadata', async () => {
    const base = await setup()
    await mountWeb(base, undefined, {
      id: 'stub-direct-page',
      available: () => true,
      fetch: async (request: { url: string }) => ({
        url: request.url,
        statusCode: 200,
        body: { kind: 'html' as const, content: '<title>直接页面</title><meta property="article:published_time" content="2026-08-09"><p>正文</p>' },
        truncated: false,
      }),
    })
    const result = await callTool(base, 'industry_track', { industry: '示例', topics: [], urls: ['https://a.test/direct'] })
    expect(result.isError).toBe(false)
    const value = result.value as unknown as IndustryTrackValue
    expect(value.added).toHaveLength(1)
    const entry = value.added[0]!
    expect(entry.title).toBe('直接页面')
    expect(entry.date).toBe('2026-08-09')
    expect(entry.sourceRef).toBe('S1')
    expect(entry.snapshotHash).toMatch(/^[0-9a-f]{64}$/u)
  })

  it('tracks RSS entries through the same snapshot and source pipeline', async () => {
    const base = await setup()
    const xml = `<rss><channel>
      <item><title>政策一</title><link>https://articles.test/1</link><pubDate>2026-08-01</pubDate></item>
      <item><title>政策二</title><link>https://articles.test/2</link><pubDate>2026-08-02</pubDate></item>
    </channel></rss>`
    await mountWeb(base, undefined, {
      id: 'stub-feed',
      available: () => true,
      fetch: async (request: { url: string }) => ({
        url: request.url,
        statusCode: 200,
        body: { kind: 'text' as const, content: request.url === 'https://feed.test/rss' ? xml : `body of ${request.url}` },
        truncated: false,
      }),
    })
    const result = await callTool(base, 'industry_track', { industry: '示例', topics: [], feeds: ['https://feed.test/rss'] })
    expect(result.isError).toBe(false)
    const value = result.value as unknown as IndustryTrackValue
    expect(value.added.map(entry => entry.title).sort()).toEqual(['政策一', '政策二'])
    expect(value.added.every(entry => entry.snapshotHash !== null)).toBe(true)
    expect(value.added.every(entry => entry.sourceRef !== undefined)).toBe(true)
  })

  it('stamps every appended entry with the requested evidence category', async () => {
    const base = await setup()
    await mountWeb(base, stubSearch([
      { url: 'https://a.test/1', title: '一', publishedAt: '2026-08-01' },
      { url: 'https://a.test/2', title: '二', publishedAt: '2026-08-02' },
    ]), stubFetch({}))
    const result = await callTool(base, 'industry_track', { industry: '示例', evidenceCategory: 'forum-buzz' })
    const value = result.value as unknown as IndustryTrackValue
    expect(value.added).toHaveLength(2)
    expect(value.added.every(entry => entry.evidenceCategory === 'forum-buzz')).toBe(true)
  })

  it('starts a background job when background: true and returns its reference', async () => {
    const base = await setup()
    const { started } = await mountJobs(base)
    await mountWeb(base, stubSearch([]), stubFetch({ 'https://background.test/a': '后台页面正文' }))
    const result = await callTool(base, 'industry_track', {
      industry: '示例',
      background: true,
      topics: [],
      urls: ['https://background.test/a'],
    })
    expect(result.isError).toBe(false)
    const value = result.value as unknown as IndustryTrackValue
    expect(value.background).toEqual({ jobId: 'subagent-1', note: '使用 job_output 读取结果' })
    expect(value.added).toHaveLength(0)
    expect(started).toHaveLength(1)
    expect(started[0]?.kind).toBe('industry-research')
    expect(started[0]?.label).toContain('industry_track')
    const outcome = await started[0]!.hooks.done
    expect(outcome.status).toBe('completed')
    expect(outcome.output).toContain('新增 1 条')
    const timeline = await readFile(join(base.workspace, 'industry-research', '示例', 'timeline.jsonl'), 'utf8')
    expect(timeline).toContain('https://background.test/a')
  })

  it('quick depth deterministically reduces the per-topic source count', async () => {
    const base = await setup()
    await mountWeb(base, stubSearch([
      { url: 'https://a.test/1', title: '一', publishedAt: '2026-08-01' },
      { url: 'https://a.test/2', title: '二', publishedAt: '2026-08-02' },
      { url: 'https://a.test/3', title: '三', publishedAt: '2026-08-03' },
      { url: 'https://a.test/4', title: '四', publishedAt: '2026-08-04' },
    ]), stubFetch({}))
    const quick = await callTool(base, 'industry_track', { industry: '示例', depth: 'quick' })
    const quickValue = quick.value as unknown as IndustryTrackValue
    expect(quickValue.added).toHaveLength(3)

    const standardBase = await setup()
    await mountWeb(standardBase, stubSearch([
      { url: 'https://a.test/1', title: '一', publishedAt: '2026-08-01' },
      { url: 'https://a.test/2', title: '二', publishedAt: '2026-08-02' },
      { url: 'https://a.test/3', title: '三', publishedAt: '2026-08-03' },
      { url: 'https://a.test/4', title: '四', publishedAt: '2026-08-04' },
    ]), stubFetch({}))
    const standard = await callTool(standardBase, 'industry_track', { industry: '示例' })
    const standardValue = standard.value as unknown as IndustryTrackValue
    expect(standardValue.added).toHaveLength(4)
  })
})
