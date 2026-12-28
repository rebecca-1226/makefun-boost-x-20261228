// Entry program for the make.fun boost-posts bounty.
// The scored work is the list of X posts in POSTS.json; this program only
// copies that file into the output directory so the grader can read it.
// Node 22+, standard library only, no network, deterministic output.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(sourceDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
