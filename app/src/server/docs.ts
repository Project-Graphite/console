import { config } from './config.ts';
import { github, repoToken } from './platform.ts';

export interface DocPage {
  path: string;
  title: string;
  markdown: string;
}

const ttl = 5 * 60 * 1000;
let cached: { at: number; pages: DocPage[] } | undefined;

export function order(paths: string[], readme: string) {
  const linked = [...readme.matchAll(/\]\((?:\.\/)?([^)#\s]+\.md)(?:#[^)]*)?\)/g)].map((match) => match[1]);
  const known = new Set(paths);
  return [...new Set(['README.md', ...linked, ...[...paths].sort()])].filter((path) => known.has(path));
}

export function titleOf(path: string, markdown: string) {
  return /^#\s+(.+)$/m.exec(markdown)?.[1].trim() ?? path;
}

async function load() {
  const auth = await repoToken(config.docsRepo, 'read');
  const { tree } = await github<{ tree: { path: string; type: string; sha: string }[] }>(`/repos/${config.docsRepo}/git/trees/main?recursive=1`, auth);
  const blobs = tree.filter((entry) => entry.type === 'blob' && entry.path.endsWith('.md') && !entry.path.startsWith('.github/'));
  const sources = new Map(
    await Promise.all(
      blobs.map(async ({ path, sha }) => {
        const { content } = await github<{ content: string }>(`/repos/${config.docsRepo}/git/blobs/${sha}`, auth);
        return [path, Buffer.from(content, 'base64').toString('utf8')] as const;
      }),
    ),
  );
  return order(
    blobs.map(({ path }) => path),
    sources.get('README.md') ?? '',
  ).map((path) => ({ path, title: titleOf(path, sources.get(path)!), markdown: sources.get(path)! }));
}

export async function docs() {
  if (cached && Date.now() - cached.at < ttl) {
    return cached.pages;
  }
  try {
    cached = { at: Date.now(), pages: await load() };
  } catch (error) {
    if (!cached) {
      throw error;
    }
  }
  return cached.pages;
}
