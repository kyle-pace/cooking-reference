// Core recipes: a dish worth knowing by heart, taught as a ratio (Kyle, 2026-12-23: a place to find
// core recipes, vary them and see how they change around the world; "id still lean on ratios").
// The ratio is the backbone. The simple recipe is that ratio filled in once, each part can be
// swapped, and a version from another cuisine is one pick for every part. The ratio shown is
// always worked out from the amounts (src/lib/core.ts), so the two can't disagree.
//
// A version names its cuisine, so the cuisine's own page shows it too (coreOf). Amounts are for
// `serves`, compared with several published recipes for each version, in our own words.
import { fits, partsOf, sum } from '../lib/core';
import { curry } from './core-curry';
import { friedRice } from './core-fried-rice';
import { grainBowl } from './core-grain-bowl';
import { quiche } from './core-quiche';
import { soup } from './core-soup';
import { stew } from './core-stew';
import { stirFry } from './core-stir-fry';
import type { CoreRecipe, CoreVersion } from './core-types';

export type { CoreRecipe, CoreVersion, CorePart, CoreOption } from './core-types';

export const coreRecipes: CoreRecipe[] = [soup, stew, curry, stirFry, friedRice, grainBowl, quiche];
export const CORE = '/core/';
/** A core recipe's page, opened on one of its versions when one is named. */
export const coreHref = (r: Pick<CoreRecipe, 'slug'>, v?: Pick<CoreVersion, 'id'>) => `${CORE}${r.slug}/${v ? `?as=${v.id}` : ''}`;

const optionOf = (r: CoreRecipe, v: CoreVersion, key: string) => r.parts.find((p) => p.key === key)!.options.find((o) => o.id === v.picks[key])!;
/** Every step the page can show, in cooking order, each with the pick it belongs to. */
export const stepsOf = (r: CoreRecipe) => {
  const inOrder = r.order.map((key) => r.parts.find((p) => p.key === key)!);
  const of = (which: 'early' | 'step') => inOrder.flatMap((part) => part.options.flatMap((option) => (option[which] ? [{ part, option, step: option[which]! }] : [])));
  return [...of('early'), ...of('step')];
};
/** What a version picks, part by part. */
export const picksOf = (r: CoreRecipe, v: CoreVersion) => r.parts.map((part) => ({ part, option: optionOf(r, v, part.key) }));
/** The parts that count toward the ratio, and a version's figures for them. */
export const ratioParts = (r: CoreRecipe) => r.parts.filter((p) => p.ratioName);
export const persOf = (r: CoreRecipe, v: CoreVersion) => {
  const liquid = sum(optionOf(r, v, r.against).items);
  return ratioParts(r).map((p) => partsOf(sum(optionOf(r, v, p.key).items), liquid, r.whole));
};
/** The core recipes with a version from this cuisine, for its page. */
export const coreOf = (cuisine: string) => coreRecipes.flatMap((recipe) => recipe.versions.filter((v) => v.cuisines.includes(cuisine)).map((version) => ({ recipe, version })));

// ---------- Checks, run whenever the site builds ----------
for (const r of coreRecipes) {
  const say = (what: string) => { throw new Error(`core recipe ${r.slug}: ${what}`); };
  if ([...r.order].sort().join() !== r.parts.map((p) => p.key).sort().join()) say('order has to name every part once');
  if (!r.sizes.includes(r.serves)) say('sizes has to include the size it is written for');
  for (const p of r.parts) if (new Set(p.options.map((o) => o.id)).size !== p.options.length) say(`${p.key} has two options with the same id`);
  for (const v of r.versions) for (const p of r.parts) if (!p.options.some((o) => o.id === v.picks[p.key])) say(`${v.id} picks a ${p.key} that doesn't exist (${v.picks[p.key]})`);
  const real = (key: string, id: string) => r.parts.find((p) => p.key === key)?.options.some((o) => o.id === id);
  for (const k of r.goes.kinds) for (const p of r.parts) if (!k[p.key]?.length) say(`a kind of ${r.slug} says nothing about ${p.key}`);
  for (const [key, id] of [...r.goes.kinds.flatMap((k) => Object.entries(k).flatMap(([key, ids]) => ids.map((id) => [key, id]))), ...r.goes.not.flatMap((n) => Object.entries(n))]) if (!real(key, id)) say(`goes names a ${key} that doesn't exist (${id})`);
  for (const p of r.parts) for (const o of p.options) if (!r.goes.kinds.some((k) => k[p.key].includes(o.id))) say(`${o.id} (${p.key}) goes with nothing`);
  for (const v of r.versions) if (!fits(r.goes, v.picks)) say(`${v.id} is a mix that goes doesn't allow`);
  for (const o of r.parts.find((p) => p.key === r.against)!.options) if (!sum(o.items)) say(`${o.id} needs a weight: the ratio is counted against it`);
}
