/**
 * The industry-research artifact version ledger (`versions.jsonl` at the
 * industry root). Every artifact write by `industry_map` / `company_scan` /
 * `industry_report` appends one record — root-relative artifact path, SHA-256
 * of the written bytes, an injected capture timestamp, and a change type — and
 * artifact reads verify against the latest record, failing loud on a hash
 * mismatch. Artifacts with no ledger entry are skipped (nothing recorded →
 * nothing to verify).
 * @module dsh-industry-research/versions
 */
/** The change kinds a version record can carry. */
export declare const ARTIFACT_CHANGES: readonly ["created", "updated"];
/** One change kind. */
export type ArtifactChange = (typeof ARTIFACT_CHANGES)[number];
/** One ledger record: a root-relative artifact path and its content hash. */
export interface VersionRecord {
    /** Root-relative artifact path (e.g. `白酒/chain.json`). */
    artifact: string;
    /** SHA-256 of the written bytes. */
    sha256: string;
    /** ISO-8601 capture time injected by the writer. */
    capturedAt: string;
    /** Whether this write created or updated the artifact. */
    change: ArtifactChange;
}
/** Express a full path relative to the industry root, with forward slashes. */
export declare function rootRelative(root: string, fullPath: string): string;
/** Collapse a ledger into the latest hash per artifact path. */
export declare function latestHashes(records: readonly VersionRecord[]): Record<string, string>;
/**
 * Read the ledger, tolerating a missing file. Corrupt lines fail loud — a torn
 * integrity ledger cannot be trusted to verify anything.
 * @param path - absolute path of `versions.jsonl`.
 * @returns the records in append order.
 */
export declare function readVersions(path: string): Promise<VersionRecord[]>;
export declare function recordVersion(path: string, artifact: string, content: string, capturedAt: string): Promise<ArtifactChange>;
/**
 * Verify an artifact's content against its latest ledger record. A missing
 * record is a no-op (unrecorded artifacts are not checked); a hash mismatch
 * fails loud.
 * @param path - absolute path of `versions.jsonl`.
 * @param artifact - root-relative artifact path.
 * @param content - the read-back bytes to verify.
 */
export declare function verifyVersion(path: string, artifact: string, content: string): Promise<void>;
//# sourceMappingURL=versions.d.ts.map