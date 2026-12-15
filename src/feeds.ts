/**
 * Small, dependency-free RSS/Atom and HTML metadata readers for explicit
 * URL/RSS tracking. They are deliberately conservative: a malformed feed
 * yields no entries instead of invented ones, and a missing date stays null.
 * @module dsh-industry-research/feeds
 */

/** One entry parsed from an RSS/Atom feed. */
export interface FeedEntry {
  title: string
  url: string
  date: string | null
  summary: string | null
}

/** Basic XML/HTML entity decoding for titles and summaries. */
export function decodeEntities(text: string): string {
  return text
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/gu, '$1')
    .replace(/&#x([0-9a-f]+);/giu, (_, hex: string) => String.fromCodePoint(Number.parseInt(hex, 16)))
    .replace(/&#(\d+);/gu, (_, decimal: string) => String.fromCodePoint(Number.parseInt(decimal, 10)))
    .replace(/&nbsp;/giu, ' ')
    .replace(/&amp;/giu, '&')
    .replace(/&lt;/giu, '<')
    .replace(/&gt;/giu, '>')
    .replace(/&quot;/giu, '"')
    .replace(/&#39;|&apos;/giu, "'")
}

/** Strip tags and collapse whitespace. */
export function stripTags(text: string): string {
  const withoutCdata = text.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/gu, '$1')
  return decodeEntities(withoutCdata.replace(/<[^>]*>/gu, ' ')).replace(/\s+/gu, ' ').trim()
}

/** Read one tag's inner text, if present. */
function tag(block: string, name: string): string | null {
  const match = new RegExp(`<${name}\\b[^>]*>([\\s\\S]*?)<\\/${name}>`, 'iu').exec(block)
  if (match?.[1] === undefined) return null
  const value = stripTags(match[1])
  return value.length === 0 ? null : value
}

/** Resolve a feed link against the feed URL; invalid links are dropped. */
function absoluteUrl(link: string, baseUrl: string): string | null {
  try {
    return new URL(link.trim(), baseUrl).href
  } catch {
    return null
  }
}

/**
 * Parse an RSS 2.0 or Atom feed into entries. Unknown item shapes are skipped;
 * a malformed document returns an empty list.
 * @param xml - the feed body.
 * @param baseUrl - the feed URL, used to resolve relative links.
 * @returns entries in document order, de-duplicated by URL.
 */
export function parseFeed(xml: string, baseUrl: string): FeedEntry[] {
  const entries: FeedEntry[] = []
  const seen = new Set<string>()
  const items = [...xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/giu)].map(match => ({ kind: 'rss' as const, block: match[1] ?? '' }))
  const atoms = [...xml.matchAll(/<entry\b[^>]*>([\s\S]*?)<\/entry>/giu)].map(match => ({ kind: 'atom' as const, block: match[1] ?? '' }))
  for (const { kind, block } of [...items, ...atoms]) {
    const title = tag(block, 'title') ?? ''
    let link: string | null = null
    if (kind === 'rss') {
      link = tag(block, 'link')
    } else {
      const href = /<link\b[^>]*href\s*=\s*["']([^"']+)["'][^>]*>/iu.exec(block)?.[1] ?? null
      link = href
    }
    if (link === null) continue
    const url = absoluteUrl(link, baseUrl)
    if (url === null || seen.has(url)) continue
    const date = tag(block, 'pubDate') ?? tag(block, 'published') ?? tag(block, 'updated')
    const summary = tag(block, 'description') ?? tag(block, 'summary') ?? tag(block, 'content')
    seen.add(url)
    entries.push({
      title: title.length > 0 ? title : url,
      url,
      date,
      summary,
    })
  }
  return entries
}

/** Read a meta tag's content by property/name, tolerating either attribute order. */
function metaContent(html: string, key: string): string | null {
  const pattern = new RegExp(`<meta\\b[^>]*(?:property|name)\\s*=\\s*["']${key}["'][^>]*>`, 'iu')
  const tagText = pattern.exec(html)?.[0]
  if (tagText === undefined) return null
  const content = /content\s*=\s*["']([^"']*)["']/iu.exec(tagText)?.[1]
  if (content === undefined) return null
  const value = decodeEntities(content).trim()
  return value.length === 0 ? null : value
}

/** Extract title/description/date metadata from an HTML page. */
export function extractPageMetadata(html: string, url: string): { title: string; date: string | null; summary: string | null } {
  const titleTag = /<title\b[^>]*>([\s\S]*?)<\/title>/iu.exec(html)?.[1]
  const h1 = /<h1\b[^>]*>([\s\S]*?)<\/h1>/iu.exec(html)?.[1]
  const title = stripTags(titleTag ?? h1 ?? '') || metaContent(html, 'og:title') || url
  const date = metaContent(html, 'article:published_time')
    ?? metaContent(html, 'og:updated_time')
    ?? metaContent(html, 'date')
    ?? /<time\b[^>]*datetime\\s*=\\s*["']([^"']+)["'][^>]*>/iu.exec(html)?.[1]
    ?? null
  const summary = metaContent(html, 'description') ?? metaContent(html, 'og:description')
  return { title, date: date === null ? null : decodeEntities(date), summary }
}
