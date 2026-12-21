/**
 * Built-in industry taxonomy anchor table: a curated subset of the 国民经济行业
 * 分类 (GB/T 4754-2017) 大类 (major classes), each carrying its two-digit code,
 * standard name, and anchor keywords. Chain nodes may declare a `taxonomyCode`;
 * validation requires it to hit this table and fails loud otherwise.
 * @module dsh-industry-research/taxonomy
 */
/** One taxonomy anchor entry. */
export interface TaxonomyEntry {
    /** Two-digit 大类 code (e.g. `15`). */
    code: string;
    /** Standard Chinese name of the major class. */
    name: string;
    /** Anchor keywords for fuzzy mapping and validation guidance. */
    keywords: readonly string[];
}
/** The built-in anchor table (curated 大类 subset, not the full 97-class roster). */
export declare const INDUSTRY_TAXONOMY: readonly TaxonomyEntry[];
/**
 * Look up a taxonomy entry by its two-digit code.
 * @param code - the candidate code.
 * @returns the entry, or undefined when the code is unknown.
 */
export declare function taxonomyEntry(code: string): TaxonomyEntry | undefined;
//# sourceMappingURL=taxonomy.d.ts.map