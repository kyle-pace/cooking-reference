// Which photo each technique, ratio, blend, meal and piece of equipment shows, by hand
// (2026-12-24; Kyle: the site is "lacking visuals like images"). The photos are the ones the
// globe already credits and keeps (dish and ingredient pages show the same files), so nothing new
// is fetched: each entry names a globe page by its ref ("dish/coq-au-vin").
//
// Rules for adding one:
// - The dish has to be made with the technique, ratio or blend the page teaches (coq au vin on
//   Braising), or be the thing itself. The caption names what's pictured, so it's never passed
//   off as a step of the method.
// - No match, no photo. Holding a knife or resting meat can't be shown by a dish, so those pages
//   have none until there's a real picture of it.
// A key that isn't a page, or a ref with no photo, fails the build (the check at the
// bottom).
import data from './explorer-pages.json';
import { foundations, guides, meals, guideHref, mealHref, ratioHref, type Source } from './foundations';
import { equipment, gearHref } from './equipment';
import { photoFor, type Photo } from './images';

/** Page address to the globe page whose photo it borrows, with a caption when the dish's name doesn't say it. */
const PICKS: Record<string, string | [ref: string, of: string]> = {
  // Techniques: prep and heat
  '/techniques/julienne-and-brunoise/': 'ingredient/mirepoix',
  '/techniques/clarified-butter-and-ghee/': 'ingredient/ghee',
  '/techniques/rendering-fat/': 'ingredient/lard',
  '/techniques/boiling-and-simmering/': ['ingredient/bone-broth', 'stock on the stove, for pho'],
  '/techniques/poaching/': 'dish/poached-egg',
  '/techniques/steaming/': 'dish/har-gow',
  '/techniques/braising/': 'dish/coq-au-vin',
  '/techniques/red-cooking/': 'dish/red-braised-pork-belly',
  '/techniques/stewing/': 'dish/flemish-stew',
  '/techniques/clay-pot-cooking/': 'dish/tagine',
  '/techniques/dum-pukht/': 'dish/biryani',
  '/techniques/hot-pot/': 'dish/hot-pot',
  '/techniques/nabemono/': 'dish/oden',
  '/techniques/white-cut-chicken/': 'dish/hainanese-chicken-rice',
  '/techniques/cooking-dried-beans/': 'dish/frijoles-negros',
  '/techniques/cooking-pasta/': 'dish/cacio-e-pepe',
  '/techniques/roasting/': 'ingredient/roast-chicken',
  '/techniques/grilling-and-broiling/': 'dish/satay',
  '/techniques/barbecue/': 'dish/pulled-pork',
  '/techniques/smoking/': 'ingredient/smoked-meat',
  '/techniques/tandoor/': 'dish/tandoori-chicken',
  '/techniques/searing/': 'ingredient/steak',
  '/techniques/pan-frying/': 'dish/wiener-schnitzel',
  '/techniques/deep-frying/': 'ingredient/fried-chicken',
  '/techniques/tempura/': 'dish/tempura',
  '/techniques/jeon/': 'ingredient/jeon',
  '/techniques/stir-frying/': 'dish/kung-pao-chicken',
  '/techniques/velveting/': 'dish/beef-and-broccoli',
  '/techniques/bhuna/': 'ingredient/rogan-josh',
  '/techniques/tempering-spices/': 'dish/dal',
  '/techniques/caramelizing/': 'dish/french-onion-soup',
  '/techniques/flambe/': 'dish/crepes-suzette',
  '/techniques/emulsifying/': 'ingredient/hollandaise-sauce',
  '/techniques/making-a-roux/': 'ingredient/roux',
  '/techniques/deglazing/': 'ingredient/gravy',
  '/techniques/pickling/': 'ingredient/pickling',
  '/techniques/curing/': ['ingredient/curing-food-preservation', 'prosciutto curing in sea salt'],
  '/techniques/nut-butter/': 'ingredient/tahini',
  // Eggs
  '/techniques/boiling-eggs/': 'dish/tea-egg',
  '/techniques/scrambling-eggs/': 'ingredient/scrambled-egg',
  '/techniques/frying-eggs/': 'ingredient/fried-egg',
  // Dough and baking
  '/techniques/kneading/': 'ingredient/baguette',
  '/techniques/proofing/': 'dish/brioche',
  '/techniques/laminating/': 'dish/croissant',
  '/techniques/creaming-butter-and-sugar/': 'ingredient/sponge-cake',
  '/techniques/whipping-cream/': 'dish/pavlova',
  '/techniques/whipping-egg-whites/': 'ingredient/meringue',
  // Fermentation and coffee
  '/fermentation/sauerkraut/': 'dish/sauerkraut',
  '/fermentation/fermenting-vegetables/': 'dish/kimchi',
  '/coffee/steaming-milk/': ['ingredient/coffee', 'a latte beside a black coffee'],
  // Ratios
  '/ratios/bread-dough/': 'dish/ciabatta',
  '/ratios/crepes/': 'ingredient/crepe',
  '/ratios/fresh-pasta/': 'dish/lasagna',
  '/ratios/pancakes/': ['ingredient/batter-cooking', 'pancake batter'],
  '/ratios/pie-dough/': 'dish/pumpkin-pie',
  '/ratios/shortbread/': 'ingredient/shortbread',
  '/ratios/rice/': 'ingredient/steamed-rice',
  '/ratios/sushi-rice/': 'dish/rainbow-roll',
  '/ratios/congee/': 'ingredient/congee',
  '/ratios/stock/': ['ingredient/bone-broth', 'stock on the stove, for pho'],
  '/ratios/dashi/': 'dish/miso-soup',
  '/ratios/meatballs/': 'dish/spaghetti-and-meatballs',
  '/ratios/gravlax-cure/': 'dish/lox',
  '/ratios/salt-for-meat/': 'ingredient/beefsteak',
  '/ratios/wet-brine/': 'ingredient/roast-chicken',
  '/ratios/quick-pickle/': 'ingredient/pickling',
  '/ratios/bechamel/': 'dish/moussaka',
  '/ratios/cornstarch-slurry/': 'ingredient/cornstarch',
  '/ratios/mayonnaise/': 'ingredient/mayonnaise',
  '/ratios/nuoc-cham/': 'dish/nuoc-cham',
  '/ratios/pan-sauce/': 'ingredient/gravy',
  '/ratios/vinaigrette/': 'dish/greek-salad',
  '/ratios/creme-anglaise/': 'dish/creme-anglaise',
  '/ratios/custard/': 'dish/custard',
  '/ratios/ganache/': 'ingredient/chocolate-cake',
  '/ratios/polenta/': ['dish/sarmale', 'sarmale with polenta'],
  // Blends and sauces
  '/blends/chaat-masala/': 'dish/chaat-masala',
  '/blends/curry-powder/': 'ingredient/curry-powder',
  '/blends/five-spice/': 'ingredient/five-spice-powder',
  '/blends/garam-masala/': 'ingredient/garam-masala',
  '/blends/green-curry-paste/': 'dish/green-curry',
  '/blends/sambar-powder/': ['dish/idli', 'idli with sambar'],
  '/blends/furikake/': 'dish/onigiri',
  '/blends/ponzu/': 'dish/sashimi',
  '/blends/shichimi-togarashi/': 'dish/udon',
  '/blends/sambal-oelek/': 'dish/sambal',
  '/blends/chili-oil/': 'dish/mapo-tofu',
  '/blends/harissa/': 'ingredient/harissa',
  '/blends/ras-el-hanout/': 'ingredient/ras-el-hanout',
  '/blends/suya-spice/': 'dish/suya',
  '/blends/khmeli-suneli/': 'dish/kharcho',
  '/blends/baharat/': 'dish/shawarma',
  '/blends/chimichurri/': 'dish/asado',
  '/blends/gremolata/': 'dish/gremolata',
  '/blends/chili-powder/': 'dish/chili-con-carne',
  '/blends/taco-seasoning/': 'dish/taco',
  '/blends/cajun-seasoning/': 'dish/gumbo',
  '/blends/seafood-seasoning/': 'dish/crab-cake',
  '/blends/pumpkin-pie-spice/': 'dish/pumpkin-pie',
  '/blends/herbes-de-provence/': 'dish/ratatouille',
  // Meals
  '/meals/japanese/': 'dish/miso-soup',
  '/meals/thali/': 'dish/thali',
  '/meals/korean/': 'dish/bibimbap',
  '/meals/ethiopian/': 'dish/injera',
  '/meals/thai/': 'dish/tom-yum',
  '/meals/vietnamese/': 'dish/pho',
  '/meals/chinese/': 'dish/mapo-tofu',
  '/meals/filipino/': 'dish/adobo-filipino-dish',
  '/meals/italian/': 'dish/risotto',
  '/meals/french/': 'dish/blanquette-de-veau',
  '/meals/mezze/': 'dish/hummus',
  // Equipment: something it cooks
  '/equipment/wok/': 'dish/kung-pao-chicken',
  '/equipment/cast-iron-skillet/': 'dish/dutch-baby-pancake',
  '/equipment/dutch-oven/': 'dish/coq-au-vin',
  '/equipment/sheet-pan/': 'ingredient/meringue',
  '/equipment/cutting-board/': 'ingredient/mirepoix',
};

interface Item { kind: string; slug: string; name: string; photo?: Photo }
const all = data as unknown as { dishes: Item[]; ingredients: Item[] };
const items = new Map([...all.dishes, ...all.ingredients].map((p) => [`${p.kind}/${p.slug}`, p]));

const photos = new Map<string, Photo>();
const problems: string[] = [];
const pages = new Map<string, Source[] | undefined>([
  ...foundations.map((f) => [f.kind === 'ratio' ? ratioHref(f) : `/blends/${f.slug}/`, f.sources] as const),
  ...guides.map((g) => [guideHref(g), g.sources] as const),
  ...meals.map((m) => [mealHref(m), m.sources] as const),
  ...equipment.map((g) => [gearHref(g), g.sources] as const),
]);
for (const [href, pick] of Object.entries(PICKS)) {
  const [ref, of] = typeof pick === 'string' ? [pick] : pick;
  const item = items.get(ref);
  if (!pages.has(href)) problems.push(`${href} isn't a page`);
  else if (!item?.photo) problems.push(`${href}: ${ref} has no photo`);
  else photos.set(href, { ...item.photo, of: of ?? item.photo.of ?? item.name.replace(/\s*\([^)]*\)$/, '') });
}
if (problems.length) throw new Error('page-photos.ts:\n  ' + problems.join('\n  '));

/** The photo for a page: the hand pick, else the one for the exact thing its first source is about. */
export const pagePhoto = (href: string): Photo | undefined => photos.get(href) ?? photoFor(pages.get(href));
