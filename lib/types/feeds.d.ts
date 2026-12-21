/**
 * Small, dependency-free RSS/Atom and HTML metadata readers for explicit
 * URL/RSS tracking. They are deliberately conservative: a malformed feed
 * yields no entries instead of invented ones, and a missing date stays null.
 * @module dsh-industry-research/feeds
 */
/** One entry parsed from an RSS/Atom feed. */
export interface FeedEntry {
    title: string;
    url: string;
    date: string | null;
    summary: string | null;
}
/** Basic XML/HTML entity decoding for titles and summaries. */
export declare function decodeEntities(text: string): string;
/** Strip tags and collapse whitespace. */
export declare function stripTags(text: string): string;
/**
 * Parse an RSS 2.0 or Atom feed into entries. Unknown item shapes are skipped;
 * a malformed document returns an empty list.
 * @param xml - the feed body.
 * @param baseUrl - the feed URL, used to resolve relative links.
 * @returns entries in document order, de-duplicated by URL.
 */
export declare function parseFeed(xml: string, baseUrl: string): FeedEntry[];
/** Extract title/description/date metadata from an HTML page. */
export declare function extractPageMetadata(html: string, url: string): {
    title: string;
    date: string | null;
    summary: string | null;
};
//# sourceMappingURL=feeds.d.ts.map