/**
 * Deterministic, zero-dependency SVG renderer for a validated {@link ChainMap}.
 * Nodes are laid out in three tier columns (upstream → midstream →
 * downstream); directed edges are drawn as arrows; bottleneck nodes are
 * detected by two rules — funnel (in-degree ≥ 2 and out-degree ≤ 1) and hub
 * (in-degree ≥ 2 and out-degree ≥ 2) — and highlighted with distinct fills.
 * Every user-supplied string is XML-escaped, and the emitted bytes are a pure
 * function of the input map (same input → same bytes).
 * @module dsh-industry-research/chain-svg
 */
import type { ChainMap } from './chain.js';
/** A bottleneck node with its computed degrees and the rule that flagged it. */
export type ChainBottleneck = {
    /** Stable node id. */
    id: string;
    /** Display name. */
    name: string;
    /** `funnel` (in ≥ 2, out ≤ 1) or `hub` (in ≥ 2, out ≥ 2). */
    kind: 'funnel' | 'hub';
    /** Number of edges pointing into this node. */
    inDegree: number;
    /** Number of edges leaving this node. */
    outDegree: number;
};
/** Escape every XML-significant character so user text cannot break the markup. */
export declare function xmlEscape(text: string): string;
/**
 * Compute the bottleneck nodes of a chain map by the two rules: a funnel has
 * in-degree ≥ 2 and out-degree ≤ 1; a hub has in-degree ≥ 2 and out-degree ≥ 2.
 * The two rules are mutually exclusive, so every bottleneck has exactly one kind.
 * @param map - the chain map (already validated, so edges reference real nodes).
 * @returns bottleneck nodes in node-encounter order.
 */
export declare function analyzeBottlenecks(map: ChainMap): ChainBottleneck[];
/**
 * Render a chain map as a deterministic SVG document. Node layout is tier
 * columns (sorted by id within each tier) with directed arrow edges and
 * highlighted bottleneck nodes; a one-line legend explains the highlight
 * colors. All user text (industry, node names, node ids) is XML-escaped.
 * @param map - the chain map to render.
 * @returns the SVG source text (no trailing newline).
 */
export declare function renderChainSvg(map: ChainMap): string;
//# sourceMappingURL=chain-svg.d.ts.map