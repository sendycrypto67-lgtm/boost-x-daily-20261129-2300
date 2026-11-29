// Entry program for make.fun bounty boost-x-daily-20261129-2300 (Node 22, standard library only).
//
// The entry is the X posts themselves: up to 4 quote posts of our own on X, each quoting
// (or replying directly to) a different one of make.fun's newest posts on @makefunai, all
// from one public account, each carrying make.fun or @makefunai and our play code in its
// own words. This program does the one mechanical job the bounty asks of it: it carries
// POSTS.json, the list of those posts' addresses, from the repository root to /output,
// where the house reads it and then reads every post from X itself. Nothing this program
// writes about the posts is scored: the posts' reposts, quotes and likes are.
//
// It reads POSTS.json as bytes and writes the same bytes out, so the two runs of an entry
// always produce identical output. It checks the file parses as JSON with a "posts" list
// of 1 to 4 string addresses and exits 1 with a clear message when it does not, so a bad
// list is caught locally instead of at the gate.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for
// /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const POSTS_FILE = 'POSTS.json';

function fail(message: string): never {
  console.error(`POSTS.json: ${message}`);
  process.exit(1);
}

const sourcePath = join(BOT_DIR, POSTS_FILE);
let raw: Buffer;
try {
  raw = readFileSync(sourcePath);
} catch (err) {
  fail(`could not be read from ${sourcePath}: ${(err as Error).message}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw.toString('utf8'));
} catch (err) {
  fail(`is not valid JSON: ${(err as Error).message}`);
}

if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
  fail('must be a JSON object of the form {"posts": ["https://x.com/<handle>/status/<id>", ...]}');
}
const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  fail('"posts" must be a list of 1 to 4 post addresses');
}
for (const item of posts) {
  if (typeof item !== 'string' || !/^https?:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/.+\/status\/\d+$/.test(item)) {
    fail(`not an X post address: ${String(item)}`);
  }
}

// The bounty reads every post from one public account, so all of them must
// share one handle; a mixed list would fail the site's entry_link check.
const handles = posts.map((item) => {
  const m = /^(?:https?:\/\/)(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/([^/]+)\/status\/\d+$/.exec(item as string);
  return m ? m[1] : '';
});
if (new Set(handles).size > 1) {
  fail(`all posts must come from one X account, got: ${[...new Set(handles)].join(', ')}`);
}

// A post named twice is read once by the house, so a repeated address wastes
// one of the 4 slots; refuse it here so the author notices before submitting.
const seen = new Set<string>();
for (const item of posts as string[]) {
  const key = item.replace(/^https?:\/\/(www\.|mobile\.)?/, '').replace(/\/$/, '');
  if (seen.has(key)) {
    fail(`post named twice, it counts once: ${item}`);
  }
  seen.add(key);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, POSTS_FILE), raw);
