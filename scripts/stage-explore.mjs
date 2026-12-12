#!/usr/bin/env node
// Copies the world cuisine explorer (vendor/explore/, a word-for-word copy of
// kyle-pace/world-cuisines kept fresh by scripts/sync-explore.mjs) into public/globe/app/
// before every build and dev run, so the Worker serves the globe and the page browser at
// cookreference.com/globe/app/. The staged copy is generated and not committed. The explorer's
// Dish drop prototype (drop.html) is left out: the game is the reference's own now, at
// /play/dish-drop/ (src/scripts/dish-drop.ts), reading the same dish pool (data/drop.json).
//
// On the way, every address that pointed at the explorer's old home is pointed here, and
// two things are changed so the site talks to no outside host it hasn't approved (RULES):
// cookbook covers come from Recipe Aha's own copies (recipeaha.com/covers/, a content-image
// host already in .agents/allowed-hosts.txt), and the live Wikipedia intro the explorer asks
// for when a cuisine has no saved one is switched off (it shows the saved intros only).
// If the source stops containing one of these strings, staging fails: a rule that matches
// nothing means the explorer changed and the rule needs a look.
//
// No dependencies; Node 18+.
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// [what the explorer says, what the reference says, which file kind it has to be found in]
// Order matters: the specific rules run before the general /world-cuisine/ one.
export const RULES = [
  ['<span aria-hidden="true">‹</span> Back to World cuisine', '<span aria-hidden="true">‹</span> Back to Cooking Reference', 'html'],
  // "See it on the globe" opens the globe full screen (2026-12-11, Kyle: the links "don't work
  // well and the embed is weird"), so Back goes back to the page you came from, when it's ours.
  ['<a class="exit" href="/world-cuisine/">', '<a class="exit" href="/world-cuisine/" onclick="if(document.referrer.indexOf(location.origin+\'/\')===0&&history.length>1){history.back();return false}">', 'html'],
  ['https://kylepace.dev/world-cuisine/', 'https://cookreference.com/globe/', 'html'],
  ['/world-cuisine/', '/globe/', 'html'],
  ['hostname.endsWith("kylepace.dev")', 'hostname.endsWith("cookreference.com")', 'html'],
  // No live calls to Wikipedia from this site: a cuisine without a saved intro shows none.
  ['fetch("https://en.wikipedia.org/w/api.php?" + q)', 'Promise.reject(q)', 'html'],
  // Covers from Recipe Aha's self-hosted copies (npm run covers there), never from Open Library
  // while someone is looking. A book with no copy shows its title on a plain cover.
  ['https://covers.openlibrary.org/b/isbn/${attr(b.isbn)}-M.jpg?default=false', 'https://recipeaha.com/covers/${attr(b.isbn)}.webp', 'html'],
  ['https://covers.openlibrary.org/b/isbn/${esc(m.isbn)}-M.jpg?default=false', 'https://recipeaha.com/covers/${esc(m.isbn)}.webp', 'js'],
];

/** One file's text with every old address changed; `seen` counts what each rule matched. */
export function rewrite(text, seen = new Map()) {
  for (const [from, to] of RULES) {
    const parts = text.split(from);
    if (parts.length > 1) seen.set(from, (seen.get(from) ?? 0) + parts.length - 1);
    text = parts.join(to);
  }
  return text;
}

const TEXT = /\.(html|js|json)$/;
/** Explorer pages the reference doesn't serve: Dish drop lives at /play/dish-drop/. */
export const LEFT_OUT = ['drop.html'];

export function stage(src, dest) {
  const seen = new Map();
  rmSync(dest, { recursive: true, force: true });
  const walk = (from, to, lib = false) => {
    mkdirSync(to, { recursive: true });
    for (const name of readdirSync(from)) {
      if (name === 'SOURCE.json' || (from === src && LEFT_OUT.includes(name))) continue;
      const a = join(from, name);
      const b = join(to, name);
      // The libraries (globe.gl, force-graph) and fonts in vendor/ are copied as they are
      if (statSync(a).isDirectory()) walk(a, b, lib || (from === src && name === 'vendor'));
      else if (TEXT.test(name) && !lib) writeFileSync(b, rewrite(readFileSync(a, 'utf8'), seen));
      else cpSync(a, b);
    }
  };
  walk(src, dest);
  const unused = RULES.filter(([from]) => !seen.get(from)).map(([from]) => from);
  if (unused.length) throw new Error(`The explorer no longer contains: ${unused.join(' | ')}. Check RULES in scripts/stage-explore.mjs.`);
  return seen;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = fileURLToPath(new URL('../', import.meta.url));
  const seen = stage(join(root, 'vendor/explore'), join(root, 'public/globe/app'));
  const total = [...seen.values()].reduce((a, b) => a + b, 0);
  console.log(`Staged the globe in public/globe/app/ (${total} addresses changed).`);
}
