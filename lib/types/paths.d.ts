/**
 * Workspace path resolution and containment for `dsh-industry-research`. All
 * artifacts live under `<cwd>/<industryRoot>/`; every name crossing a tool
 * argument boundary (industry, company, data file) is validated so a crafted
 * value cannot escape the workspace. Both sides of every containment check
 * are resolved before comparison (`path.resolve` returns backslashes on
 * Windows, and comparing against a forward-slash input would always fail).
 * @module dsh-industry-research/paths
 */
/**
 * Validate one path segment (an industry or company directory name). CJK and
 * other Unicode letters are fine; separators, traversal, control characters,
 * leading/trailing dots/spaces, and Windows device names are rejected.
 * @param label - what the segment names (for the error message).
 * @param value - the raw user/model-supplied name.
 * @returns the trimmed, validated segment.
 */
export declare function safeSegment(label: string, value: string): string;
/**
 * Resolve `root` against the workspace cwd and return the absolute root.
 * A relative `industryRoot` is workspace-relative; an absolute one is used
 * as-is (deployment choice).
 * @param cwd - absolute session workspace root.
 * @param industryRoot - configured root (relative or absolute).
 * @returns the absolute industry root.
 */
export declare function resolveIndustryRoot(cwd: string, industryRoot: string): string;
/**
 * Resolve a user-supplied workspace-relative file path and verify containment
 * inside the workspace. Absolute paths are accepted only when already inside
 * the workspace; everything escaping the cwd is rejected.
 * @param cwd - absolute session workspace root.
 * @param file - the raw path from a tool argument.
 * @returns the absolute, containment-verified path.
 */
export declare function resolveWorkspaceFile(cwd: string, file: string): string;
/**
 * Resolve one named directory below a root and verify containment (defense in
 * depth after {@link safeSegment}).
 * @param root - absolute parent root.
 * @param segment - an already validated segment.
 * @returns the absolute, containment-verified directory path.
 */
export declare function resolveContained(root: string, segment: string): string;
//# sourceMappingURL=paths.d.ts.map