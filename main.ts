// Boost-X day four entry for make.fun, Node 22, standard library only.
// The entry is four public quote posts on X from @skuymzed, each answering a
// different recent @makefunai post, with every answered post liked from the
// same account. This program hands the house those post addresses: it copies
// POSTS.json from the repository root into the output directory and exits 0.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Posts and likes stay public until the results are out, per the bounty rules.
// Nothing else is written: the house reads the posts themselves from X.
mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
console.log('POSTS.json handed in: four quote boosts for make.fun');
