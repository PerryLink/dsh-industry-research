/**
 * Dependency-free RSS/Atom and HTML metadata readers.
 * @module dsh-industry-research/test/feeds
 */

import { describe, expect, it } from 'vitest'
import { decodeEntities, extractPageMetadata, parseFeed, stripTags } from '../src/feeds.ts'

describe('parseFeed', () => {
  it('parses RSS items, resolves relative links, and decodes entities', () => {
    const xml = `<rss><channel>
      <item><title>政策 &amp; 通知</title><link>/policy/1</link><pubDate>2026-08-01</pubDate><description><![CDATA[<p>摘要</p>]]></description></item>
      <item><title>第二条</title><link>https://a.test/2</link></item>
    </channel></rss>`
    const entries = parseFeed(xml, 'https://a.test/feed.xml')
    expect(entries).toHaveLength(2)
    expect(entries[0]).toMatchObject({ title: '政策 & 通知', url: 'https://a.test/policy/1', date: '2026-08-01', summary: '摘要' })
    expect(entries[1]?.date).toBeNull()
  })

  it('parses Atom entries and ignores malformed/duplicate entries', () => {
    const xml = `<feed>
      <entry><title>Atom one</title><link rel="alternate" href="https://a.test/1"/><updated>2026-08-02</updated><summary>s</summary></entry>
      <entry><title>duplicate</title><link href="https://a.test/1"/></entry>
      <entry><title>no link</title></entry>
    </feed>`
    const entries = parseFeed(xml, 'https://a.test/feed')
    expect(entries).toEqual([{ title: 'Atom one', url: 'https://a.test/1', date: '2026-08-02', summary: 's' }])
    expect(parseFeed('not xml', 'https://a.test')).toEqual([])
  })
})

describe('HTML metadata', () => {
  it('reads title, publication date, and description', () => {
    const html = `<html><head>
      <title>示例页面</title>
      <meta property="article:published_time" content="2026-08-03T10:00:00Z">
      <meta name="description" content="页面摘要">
    </head></html>`
    expect(extractPageMetadata(html, 'https://a.test/page')).toEqual({
      title: '示例页面',
      date: '2026-08-03T10:00:00Z',
      summary: '页面摘要',
    })
  })

  it('falls back to h1/URL and does not invent a date', () => {
    expect(extractPageMetadata('<h1>标题</h1>', 'https://a.test/x')).toEqual({ title: '标题', date: null, summary: null })
    expect(extractPageMetadata('', 'https://a.test/x')).toEqual({ title: 'https://a.test/x', date: null, summary: null })
  })
})

describe('text helpers', () => {
  it('decodes entities and strips tags', () => {
    expect(decodeEntities('a &amp; b &#x4e2d;')).toBe('a & b 中')
    expect(stripTags('<p>Hello <b>world</b></p>')).toBe('Hello world')
  })
})
