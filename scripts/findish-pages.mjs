// Writes src/data/findish-ingredients.json: the ingredient ids that have a page on finDish
// (recipeaha.com/with/<id>/, where "Goes well with" lives since pairings moved there on
// 2026-11-29). Ratio and blend pages link an ingredient there only when it's on this list,
// so no link leads to a missing page.
//
//   npm run findish-pages        (expects a clone of kyle-pace/recipe-search beside this repo,
//                                 built with npm run build, so dist/client/with/ exists)
import { readdirSync, existsSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const dir = join(process.argv[2] || '../recipe-search', 'dist/client/with');
if (!existsSync(dir)) {
  console.error(`No built finDish ingredient pages at ${dir}. In recipe-search, run: npm run build`);
  process.exit(1);
}
const ids = readdirSync(dir, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort();
if (ids.length < 100) {
  console.error(`Only ${ids.length} ingredient pages: the build looks broken. Not writing.`);
  process.exit(1);
}
writeFileSync('src/data/findish-ingredients.json', JSON.stringify(ids, null, 0) + '\n');
console.log(`${ids.length} finDish ingredient pages`);
