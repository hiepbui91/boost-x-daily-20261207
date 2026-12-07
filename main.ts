// Entry for make.fun bounty boost-x-daily-20261207-2000 (Node 22, stdlib only).
//
// The entry is the X posts themselves: up to 4 of our own posts, each quoting
// or replying directly to a different recent post of @makefunai, each carrying
// "make.fun" or "@makefunai" plus one of our play codes in its own words.
// This program only hands the list over: it reads POSTS.json from the bot
// directory, refuses an empty or malformed list loudly (exit 1), and copies
// the list to $MAKEFUN_OUTPUT_DIR/POSTS.json.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const postsPath = join(botDir, 'POSTS.json');

function fail(message) {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

let raw;
try {
  raw = readFileSync(postsPath, 'utf8');
} catch (err) {
  fail(`could not read POSTS.json from ${botDir}: ${err.message}`);
}

let doc;
try {
  doc = JSON.parse(raw);
} catch (err) {
  fail(`POSTS.json is not valid JSON: ${err.message}`);
}

const posts = doc?.posts;
if (!Array.isArray(posts) || posts.length === 0) {
  fail('POSTS.json lists no posts: refusing to submit an empty entry.');
}
if (posts.length > 4) {
  fail(`POSTS.json lists ${posts.length} posts; the bounty takes at most 4.`);
}
if (new Set(posts).size !== posts.length) {
  fail('POSTS.json lists a post address more than once; each post may appear only once.');
}
const bad = posts.find((p) => typeof p !== 'string' || !p.startsWith('https://'));
if (bad !== undefined) {
  fail(`POSTS.json must hold only https:// post URLs; found: ${String(bad).slice(0, 80)}`);
}

mkdirSync(outputDir, { recursive: true });
try {
  copyFileSync(postsPath, join(outputDir, 'POSTS.json'));
} catch (err) {
  fail(`could not write ${outputDir}/POSTS.json: ${err.message}`);
}
console.log(`Handed in ${posts.length} post(s) to ${outputDir}/POSTS.json.`);
