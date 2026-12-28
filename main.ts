// Entry program for the make.fun boost-posts bounty.
// The scored work is the list of X posts in POSTS.json; this program
// validates that list, removes duplicates, and writes a canonical
// copy into the output directory so the grader can read it.
// Node 22+, standard library only, no network, deterministic output:
// the same POSTS.json always produces byte-identical output.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

let data: unknown;
try {
  data = JSON.parse(readFileSync(join(sourceDir, 'POSTS.json'), 'utf8'));
} catch (err) {
  throw new Error(`POSTS.json is not readable valid JSON: ${(err as Error).message}`);
}

if (typeof data !== 'object' || data === null || !('posts' in data)) {
  throw new Error('POSTS.json must be an object with a "posts" array');
}
const posts = (data as { posts: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error('POSTS.json "posts" must list between 1 and 4 post URLs');
}
const postUrl = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
for (const post of posts) {
  if (typeof post !== 'string' || !postUrl.test(post)) {
    throw new Error(`invalid X post URL in POSTS.json: ${String(post)}`);
  }
}

// Deduplicate while keeping the original order, so the output is
// deterministic and never lists the same post twice.
const uniquePosts = [...new Set(posts as string[])];

mkdirSync(outputDir, { recursive: true });
writeFileSync(
  join(outputDir, 'POSTS.json'),
  JSON.stringify({ posts: uniquePosts }) + '\n',
);
