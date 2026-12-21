/**
 * Bounded, content-addressed page snapshots. `industry_track` and
 * `industry_source` store the exact fetched body (or the provider-capped
 * prefix, marked by the caller) under the industry directory so a report can
 * be re-checked offline instead of only comparing a hash to a URL that may
 * have changed since.
 * @module dsh-industry-research/snapshots
 */
/** The decoded body kind returned by `ctx.web.fetch`. */
export type SnapshotBodyKind = 'html' | 'text';
/** The result of attempting to persist one fetched body. */
export interface StoredSnapshot {
    /** SHA-256 of the complete body handed to this function (after any provider cap). */
    sha256: string;
    /** UTF-8 byte length of the body. */
    bytes: number;
    /** Decoded body kind (chooses the stored extension). */
    kind: SnapshotBodyKind;
    /** True when the provider capped the body before returning it. */
    truncated: boolean;
    /** True when this call wrote the snapshot; false when it already existed or was too large. */
    stored: boolean;
    /** Industry-root-relative path of the stored body; absent when it was not stored. */
    contentPath?: string;
    /** Human-readable reason the body was not stored. */
    note?: string;
}
/** Directory holding one industry's page snapshots. */
export declare function snapshotsDirOf(industryDir: string): string;
/**
 * Relative path (from the industry directory) for one content-addressed body.
 * @param sha256 - the body hash.
 * @param kind - the body kind.
 * @returns `snapshots/<sha256>.<html|txt>`.
 */
export declare function snapshotRelativePath(sha256: string, kind: SnapshotBodyKind): string;
/**
 * Store a fetched body when it fits the configured cap. The body is written
 * verbatim; the hash always describes exactly the bytes that were hashed, so
 * a provider-truncated body is still internally consistent (and marked).
 * @param industryDir - the industry artifact directory.
 * @param content - the body returned by `ctx.web.fetch`.
 * @param options - body kind, provider truncation flag, and size cap.
 * @returns the stored (or deliberately omitted) snapshot.
 */
export declare function storeSnapshot(industryDir: string, content: string, options: {
    kind: SnapshotBodyKind;
    truncated: boolean;
    maxBytes: number;
}): Promise<StoredSnapshot>;
/**
 * Verify one stored snapshot's bytes against its recorded hash.
 * @param industryDir - the industry directory.
 * @param contentPath - industry-root-relative path.
 * @param sha256 - expected hash.
 * @throws when the file is missing, unreadable, or tampered.
 */
export declare function verifySnapshotFile(industryDir: string, contentPath: string, sha256: string): Promise<void>;
/**
 * Whether a path exists as a regular file outside the integrity check path.
 * @param path - absolute path.
 * @returns true when the path is a regular file.
 */
export declare function isRegularFile(path: string): Promise<boolean>;
//# sourceMappingURL=snapshots.d.ts.map