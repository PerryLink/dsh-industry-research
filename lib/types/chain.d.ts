/**
 * The industry-chain structure model (`ChainMap`) and its validation. This is
 * a pure data module: no I/O; the non-future `statusAsOf` check takes an
 * injected `now` (defaulting to the call time). A metric is either a sourced
 * value (`value` + `sourceRef`, optionally `unit`/`asOf`) or an explicit gap
 * slot (no `value`), so an unsourced number is a validation error by
 * construction and a missing number is an honest, listable gap.
 * @module dsh-industry-research/chain
 */
import type { SourceEntry } from './sources.js';
/** Chain tiers, upstream → downstream. */
export declare const CHAIN_TIERS: readonly ["upstream", "midstream", "downstream"];
/** One chain tier. */
export type ChainTier = (typeof CHAIN_TIERS)[number];
/** Company listing status, shared by company cards and chain-node company references. */
export declare const COMPANY_STATUSES: readonly ["public", "private", "acquired", "IPO"];
/** One legal listing status. */
export type CompanyStatus = (typeof COMPANY_STATUSES)[number];
/** Whether a value parses as a real ISO-8601 date. */
export declare function isIsoDate(value: string): boolean;
/** One metric slot on a chain node. */
export type ChainMetric = {
    /** Metric name (e.g. `市场规模`, `毛利率`). */
    key: string;
    /** The numeric value; absent means the slot is an explicit gap (待补). */
    value?: number;
    /** Unit of the value (e.g. `亿元`, `%`). */
    unit?: string;
    /** ISO-8601 date the value is current as of. */
    asOf?: string;
    /** Source reference: a sources.json ref (`S1`), a URL, or a workspace path. Required whenever `value` is present. */
    sourceRef?: string;
};
/** One node in the industry chain. */
export type ChainNode = {
    /** Stable node id referenced by edges (unique within the map). */
    id: string;
    /** Display name (e.g. `高粱种植`, `白酒酿造`). */
    name: string;
    tier: ChainTier;
    /** Metric slots; each is a sourced value or an explicit gap. */
    metrics: ChainMetric[];
    /** Listing status when this node references a listed company. */
    status?: CompanyStatus;
    /** ISO-8601 date the status is current as of; required whenever `status` is present. */
    statusAsOf?: string;
    /** 国民经济行业分类 大类 code (e.g. `15`); must hit the built-in taxonomy table. */
    taxonomyCode?: string;
};
/** One directed relation between two nodes. */
export type ChainEdge = {
    /** Source node id. */
    from: string;
    /** Target node id. */
    to: string;
    /** Optional relation note (e.g. `原料供应`). */
    note?: string;
};
/** The industry-chain map persisted as `<industryRoot>/<industry>/chain.json`. */
export type ChainMap = {
    /** Industry display name. */
    industry: string;
    nodes: ChainNode[];
    edges: ChainEdge[];
};
/**
 * Validate a `status`/`statusAsOf` pair (shared by chain nodes and company
 * cards). A present status must be one of {@link COMPANY_STATUSES} and carry a
 * `statusAsOf` that is a valid, non-future ISO-8601 date; a `statusAsOf`
 * without a status is also rejected. `now` is injected so this stays a pure
 * function of its inputs.
 * @param status - the asserted listing status (optional).
 * @param statusAsOf - the as-of date (optional).
 * @param subject - human label of the carrier (for error messages).
 * @param now - the validation instant.
 * @returns human-readable validation problems, in encounter order.
 */
export declare function validateStatus(status: unknown, statusAsOf: unknown, subject: string, now: Date): string[];
/**
 * Validate a chain map. Pure: returns the list of problems (empty when the
 * map is well-formed). Rules: unique node ids, legal tiers, edges reference
 * existing nodes, every metric carrying a `value` also carries a `sourceRef`
 * (gap slots without a value are always legal), a node `status` carries a
 * valid, non-future `statusAsOf`, and a node `taxonomyCode` hits the built-in
 * taxonomy table. When `sources` is supplied, every `sourceRef` must resolve
 * to a registered entry (a ref or a registered origin) and a `model-note`
 * entry may never back a value — this is the provenance check `industry_map`
 * runs before persisting.
 * @param map - the candidate chain map.
 * @param now - the validation instant for the non-future status check (defaults to the call time).
 * @param sources - the industry's registered sources; omit only for structural-only validation.
 * @returns human-readable validation problems, in encounter order.
 */
export declare function validateChainMap(map: ChainMap, now?: Date, sources?: readonly SourceEntry[]): string[];
/**
 * List the explicit gaps of a well-formed chain map: metric slots without a
 * value, nodes without any metric slot, and tiers with no node at all.
 * @param map - the chain map (already validated).
 * @returns human-readable gap lines, in encounter order.
 */
export declare function chainGaps(map: ChainMap): string[];
//# sourceMappingURL=chain.d.ts.map