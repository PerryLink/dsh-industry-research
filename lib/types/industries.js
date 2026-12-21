/**
 * Read-only industry roster for the optional command and service. It reports
 * artifact presence and declared gaps without loading attestations.
 * @module dsh-industry-research/industries
 */
import { existsSync } from 'node:fs';
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { resolveIndustryRoot } from "./paths.js";
/** Count immediate subdirectories, tolerating a missing directory. */
async function countDirectories(path) {
    try {
        return (await readdir(path, { withFileTypes: true })).filter(entry => entry.isDirectory()).length;
    }
    catch {
        return 0;
    }
}
/**
 * List industries under the configured root.
 * @param config - resolved config.
 * @param cwd - session workspace root.
 * @param filter - optional substring filter.
 * @returns summaries sorted by name.
 */
export async function listIndustries(config, cwd, filter = '') {
    const root = resolveIndustryRoot(cwd, config.industryRoot);
    let entries;
    try {
        entries = await readdir(root, { withFileTypes: true });
    }
    catch (error) {
        if (error.code === 'ENOENT')
            return [];
        throw error;
    }
    const names = entries
        .filter(entry => entry.isDirectory() && entry.name !== 'companies' && entry.name !== 'converted')
        .map(entry => entry.name)
        .filter(name => filter.length === 0 || name.includes(filter))
        .sort();
    const summaries = [];
    for (const name of names) {
        const dir = join(root, name);
        let gaps = 0;
        try {
            const state = JSON.parse(await readFile(join(dir, 'research-state.json'), 'utf8'));
            if (Array.isArray(state.gaps))
                gaps = state.gaps.length;
        }
        catch {
            // No state file yet; the artifact flags still answer the question.
        }
        summaries.push({
            name,
            hasChain: existsSync(join(dir, 'chain.json')),
            hasTimeline: existsSync(join(dir, 'timeline.jsonl')),
            reports: await countDirectories(join(dir, 'reports')),
            gaps,
        });
    }
    return summaries;
}
//# sourceMappingURL=industries.js.map