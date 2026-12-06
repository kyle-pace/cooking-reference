#!/usr/bin/env node
// Writes src/data/explorer-pages.json (generated, not committed) from the explorer's items in
// vendor/explore/data/web/items/: the dish and ingredient pages under /dishes/ and /ingredients/
// (see explorer-pages-lib.mjs). Run by `npm run build` and `npm run dev`, after staging the globe.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { collectPages } from './explorer-pages-lib.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const dir = join(root, 'vendor/explore/data/web/items');
const items = {};
for (const f of readdirSync(dir)) if (f.endsWith('.json')) Object.assign(items, JSON.parse(readFileSync(join(dir, f), 'utf8')));
let skipped = 0;
const pages = collectPages(items, { log: () => skipped++ });
writeFileSync(join(root, 'src/data/explorer-pages.json'), JSON.stringify(pages));
console.log(`explorer pages: ${pages.dishes.length} dishes, ${pages.ingredients.length} ingredients${skipped ? `, ${skipped} skipped` : ''}`);
