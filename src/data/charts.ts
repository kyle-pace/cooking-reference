// The kitchen charts (Kyle, 2026-12-12: roasting times "easy to find", then braising and steaming,
// then conversions, doneness, swaps and pan sizes). The first version put every table on one long
// page and Kyle found it "way too much info... chaotic and difficult to read", so now there are
// five short pages, each with a few plain tables of the rows people reach for most.
//
// Every number comes from the source listed at the foot of its page: FoodSafety.gov and the USDA
// for meat, poultry and safe temperatures, Utah State University Extension for roasting
// vegetables, the beef checkoff's site for beef braises, Rouxbe for steaming, King Arthur Baking
// for bread and cup weights, NIST for measures, NMSU and Illinois Extension for swaps, Wikipedia
// for doneness, sugar stages and gas marks. Never loosen a safe temperature without a source, and
// add a row only with a source that gives its number. °C is worked out from the °F (toC()).

export interface ChartSource {
  title: string;
  by: string;
  url: string;
}

export interface ChartRow {
  /** The first cell: what's cooked or measured. */
  what: string;
  /** A quieter line under it: the size, or how to cut it. */
  size?: string;
  /** The other cells, in column order. */
  cells: string[];
}

export interface Chart {
  id: string;
  name: string;
  /** The name on its own, in search and on guide pages ("Roasting meat"). Defaults to name. */
  long?: string;
  /** One short line under the heading, only when the table needs it. */
  lead?: string;
  /** Other words someone might search for. */
  also: string[];
  /** Every column heading, the first one included. */
  columns: string[];
  rows: ChartRow[];
}

export interface ChartPage {
  slug: string;
  name: string;
  /** One line on the index and under the page title. */
  lead: string;
  charts: Chart[];
  sources: ChartSource[];
}

// ---------- Units ----------

/** °F to °C, rounded: 325 → 163. */
export const toC = (f: number) => Math.round(((f - 32) * 5) / 9);
/** "325 °F (163 °C)", or "425 to 450 °F (218 to 232 °C)". The page shows the °C quieter. */
export const f = (a: number, b?: number) => (b ? `${a} to ${b} °F (${toC(a)} to ${toC(b)} °C)` : `${a} °F (${toC(a)} °C)`);
const frac = (x: number) => String(x).replace(/\.5$/, '½').replace(/\.25$/, '¼').replace(/\.75$/, '¾').replace(/^0(?=[½¼¾])/, '');
/** "4 to 6 lb". */
const lb = (a: number, b?: number) => (b ? `${frac(a)} to ${frac(b)} lb` : `${frac(a)} lb`);
/** "23 to 25 min per lb". */
const perLb = (a: number, b?: number) => (b ? `${a} to ${b} min per lb` : `${a} min per lb`);
const row = (what: string, size: string | undefined, ...cells: string[]): ChartRow => ({ what, ...(size ? { size } : {}), cells });

// ---------- Sources ----------

const FOODSAFETY = 'FoodSafety.gov';
const FSIS = 'USDA Food Safety and Inspection Service';
const BEEF = 'Beef. It’s What’s For Dinner';
const SRC = {
  safe: { title: 'Safe Minimum Internal Temperatures', by: FOODSAFETY, url: 'https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures' },
  roast: { title: 'Meat and Poultry Charts', by: FOODSAFETY, url: 'https://www.foodsafety.gov/food-safety-charts/meat-poultry-charts' },
  lamb: { title: 'Lamb From Farm to Table', by: FSIS, url: 'https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/meat/lamb-farm-table' },
  pork: { title: 'Fresh Pork From Farm to Table', by: FSIS, url: 'https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/meat/fresh-pork-farm-table' },
  chicken: { title: 'Chicken From Farm to Table', by: FSIS, url: 'https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/poultry/chicken-farm-table' },
  holiday: { title: 'Roasting Those “Other” Holiday Meats', by: FSIS, url: 'https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/meat/roasting-those-other-holiday-meats' },
  veg: { title: 'Roasting Vegetables', by: 'Utah State University Extension', url: 'https://extension.usu.edu/fscreate/files/handout_roasting_vegetables.pdf' },
  braise: { title: 'Braising Time Guidelines', by: BEEF, url: 'https://www.beefitswhatsfordinner.com/cooking/braising-basics/braising-time-guidelines' },
  steam: { title: 'Estimated Steaming Times for Vegetables', by: 'Rouxbe', url: 'https://rouxbe.com/tips-techniques/451-estimated-steaming-times-for-vegetables' },
  doneness: { title: 'Doneness', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Doneness' },
  beefDone: { title: 'Determining Doneness', by: BEEF, url: 'https://www.beefitswhatsfordinner.com/cooking/determining-doneness' },
  bread: { title: 'Using a thermometer with yeast bread', by: 'King Arthur Baking', url: 'https://www.kingarthurbaking.com/blog/2017/04/07/using-a-thermometer-with-yeast-bread' },
  candy: { title: 'Candy making', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Candy_making' },
  gas: { title: 'Gas mark', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Gas_mark' },
  nist: { title: 'Metric Kitchen: Cooking Measurement Equivalencies', by: 'NIST', url: 'https://www.nist.gov/pml/owm/metric-si/metric-kitchen/metric-kitchen-cooking-measurement-equivalencies' },
  weights: { title: 'Ingredient Weight Chart', by: 'King Arthur Baking', url: 'https://www.kingarthurbaking.com/learn/ingredient-weight-chart' },
  swaps: { title: 'In a Pinch Ingredient Substitution', by: 'New Mexico State University Extension', url: 'https://pubs.nmsu.edu/_e/E131/index.html' },
  eggs: { title: 'Egg substitutes when baking', by: 'University of Illinois Extension', url: 'https://extension.illinois.edu/blogs/live-well-eat-well/2023-02-10-egg-substitutes-when-baking' },
} satisfies Record<string, ChartSource>;

// ---------- Roasting ----------

const meat: Chart = {
  id: 'meat',
  long: 'Roasting meat',
  name: 'Meat',
  lead: `Cook to ${f(145)} in the center, then rest 3 minutes. Or take beef and lamb to the doneness you like.`,
  also: ['roasting times', 'roasting meat', 'roast beef', 'prime rib', 'rib roast', 'leg of lamb', 'pork loin', 'pork shoulder', 'tenderloin', 'how long to roast', 'minutes per pound'],
  columns: ['Cut', 'Oven', 'Time'],
  rows: [
    row('Beef rib roast, bone-in', lb(4, 6), f(325), perLb(23, 25)),
    row('Beef rib roast, boneless', lb(4, 6), f(325), perLb(28, 33)),
    row('Beef tenderloin, whole', lb(4, 6), f(425), '45 to 60 min'),
    row('Pork loin', lb(2, 5), f(350), perLb(20)),
    row('Pork tenderloin', lb(0.5, 1.5), f(425, 450), '20 to 27 min'),
    row('Pork shoulder', lb(3, 6), f(350), perLb(45)),
    row('Leg of lamb, bone-in', lb(5, 7), f(325), perLb(20, 25)),
    row('Leg of lamb, boneless', lb(4, 7), f(325), perLb(25, 30)),
  ],
};

const poultry: Chart = {
  id: 'poultry',
  long: 'Roasting chicken and turkey',
  name: 'Chicken and turkey',
  lead: `Unstuffed, to ${f(165)} in the thickest part of the thigh and breast.`,
  also: ['roast chicken', 'how long to roast a chicken', 'roasting poultry', 'turkey', 'how long to cook a turkey', 'thanksgiving', 'chicken thighs', 'chicken breast', 'chicken wings', 'duck'],
  columns: ['Bird', 'Oven', 'Time'],
  rows: [
    row('Whole chicken', lb(3, 4), f(350), '1¼ to 1½ hours'),
    row('Whole chicken', lb(5, 7), f(350), '2 to 2¼ hours'),
    row('Chicken breasts, bone-in', '6 to 8 oz each', f(350), '30 to 40 min'),
    row('Chicken thighs or legs', '4 to 8 oz each', f(350), '40 to 50 min'),
    row('Chicken wings', undefined, f(350), '30 to 40 min'),
    row('Turkey', lb(8, 12), f(325), '2¾ to 3 hours'),
    row('Turkey', lb(12, 14), f(325), '3 to 3¾ hours'),
    row('Turkey', lb(14, 18), f(325), '3¾ to 4¼ hours'),
    row('Turkey', lb(18, 24), f(325), '4¼ to 5 hours'),
    row('Whole duck', lb(4, 6), f(350), perLb(30, 35)),
  ],
};

const vegetables: Chart = {
  id: 'vegetables',
  long: 'Roasting vegetables',
  name: 'Vegetables',
  lead: `All at ${f(425)}, tossed in oil and salt, in one layer. Turn once halfway.`,
  also: ['roasted vegetables', 'roasting vegetables', 'roast potatoes', 'roasted broccoli', 'roasted brussels sprouts', 'roasted carrots', 'sheet pan vegetables', 'roasted cauliflower', 'roasted squash'],
  columns: ['Vegetable', 'Cut', 'Time'],
  rows: [
    row('Asparagus', undefined, 'Woody ends snapped off', '10 to 13 min'),
    row('Broccoli', undefined, '2 inch florets', '11 to 16 min'),
    row('Brussels sprouts', undefined, 'Halved', 'About 15 min'),
    row('Butternut squash', undefined, '1 inch pieces', '25 to 30 min'),
    row('Carrots', undefined, '1 inch lengths', '17 to 25 min'),
    row('Cauliflower', undefined, '1 inch florets', '20 to 25 min'),
    row('Green beans', undefined, 'Ends trimmed', 'About 15 min'),
    row('Mushrooms', undefined, 'Stems trimmed', '25 to 35 min'),
    row('Potatoes', undefined, '1 inch pieces', '20 to 30 min'),
    row('Sweet potatoes', undefined, '1 inch pieces', '20 to 30 min'),
  ],
};

// ---------- Braising and steaming ----------

const braising: Chart = {
  id: 'braising',
  long: 'Braising times',
  name: 'Braising',
  lead: 'Covered, at a gentle simmer. It’s done when a fork slides in and twists out easily.',
  also: ['braising times', 'how long to braise', 'pot roast', 'chuck roast', 'brisket', 'lamb shanks', 'pulled pork', 'stew', 'simmered chicken'],
  columns: ['Cut', 'Time'],
  rows: [
    row('Beef chuck roast, boneless', lb(2.5, 3.5), '2¼ to 3¼ hours'),
    row('Beef short ribs, bone-in', lb(2.5, 2.75), '1¾ to 2½ hours'),
    row('Beef brisket', lb(2.5, 3.5), '2½ to 3 hours'),
    row('Pork shoulder, boneless', lb(3, 6), '2 to 2½ hours'),
    row('Pork ribs', lb(2, 4), '1½ to 2 hours'),
    row('Pork stew cubes', '1 inch', '45 to 60 min'),
    row('Lamb shanks', '¾ to 1 lb each', '1½ to 2 hours'),
    row('Lamb stew meat', '1 to 1½ inch pieces', '1½ to 2 hours'),
    row('Whole chicken, simmered', lb(3, 4), '60 to 75 min'),
    row('Chicken thighs, simmered', '4 to 8 oz each', '40 to 50 min'),
  ],
};

const steaming: Chart = {
  id: 'steaming',
  name: 'Steaming vegetables',
  lead: 'In a covered basket over boiling water, timed once the steam is going.',
  also: ['steaming times', 'steamed vegetables', 'how long to steam broccoli', 'steamed broccoli', 'steamed carrots', 'steamed green beans'],
  columns: ['Vegetable', 'Time'],
  rows: [
    row('Asparagus', 'Spears', '3 to 6 min'),
    row('Broccoli', 'Florets', '3 to 4 min'),
    row('Brussels sprouts', 'Whole', '10 to 12 min'),
    row('Carrots', '¼ inch slices', '5 to 7 min'),
    row('Cauliflower', 'Florets', '4 to 5 min'),
    row('Corn', 'On the cob', '10 to 15 min'),
    row('Green beans', 'Trimmed', '3 to 7 min'),
    row('Kale or chard', undefined, '5 to 10 min'),
    row('Spinach', undefined, '3 to 5 min'),
    row('Potatoes', 'Small, whole', '10 to 15 min'),
    row('Sweet potatoes', '1 inch pieces', '12 to 15 min'),
    row('Zucchini', '¼ inch slices', '5 to 7 min'),
  ],
};

// ---------- Temperatures ----------

const safe: Chart = {
  id: 'safe',
  long: 'Safe temperatures',
  name: 'Safe to eat',
  lead: 'The lowest the center has to reach. Measure in the thickest part, away from bone.',
  also: ['safe temperatures', 'internal temperature', 'food safety', 'meat thermometer', 'chicken temperature', 'pork temperature', 'USDA temperatures'],
  columns: ['Food', 'Cook to'],
  rows: [
    row('Beef, pork, lamb and veal', 'Steaks, chops and roasts, then rest 3 min', f(145)),
    row('Ground meat', undefined, f(160)),
    row('Chicken and turkey', 'Whole, pieces or ground', f(165)),
    row('Fish', undefined, f(145)),
    row('Egg dishes', undefined, f(160)),
    row('Leftovers', undefined, f(165)),
  ],
};

const doneness: Chart = {
  id: 'doneness',
  name: 'Steak and roast doneness',
  lead: 'A roast keeps rising 5 to 15 °F as it rests, so take it out a little early.',
  also: ['doneness', 'steak temperature', 'medium rare', 'rare', 'well done', 'prime rib temperature', 'roast beef temperature'],
  columns: ['Doneness', 'Center reads'],
  rows: [
    row('Rare', 'Red, cool to warm', '125 to 130 °F (52 to 55 °C)'),
    row('Medium rare', 'Warm, red to deep pink', '130 to 140 °F (55 to 60 °C)'),
    row('Medium', 'Pink', '140 to 150 °F (60 to 65 °C)'),
    row('Medium well', 'A trace of pink', '150 to 155 °F (65 to 69 °C)'),
    row('Well done', 'No pink', '160 °F (71 °C) and up'),
  ],
};

const bread: Chart = {
  id: 'bread',
  long: 'When bread is done',
  name: 'Bread',
  lead: 'A thermometer in the middle of the loaf. Crusty lean loaves are done by a deep brown crust.',
  also: ['bread internal temperature', 'is my bread done', 'bread done temperature'],
  columns: ['Bread', 'Center reads'],
  rows: [
    row('Sandwich loaves and rolls', 'And breads with milk, butter or eggs', f(190)),
    row('Rye', undefined, f(205, 210)),
    row('Gluten-free', undefined, f(205)),
  ],
};

const sugar: Chart = {
  id: 'sugar',
  name: 'Sugar stages',
  lead: 'For candy. Check your thermometer reads 212 °F (100 °C) in boiling water first.',
  also: ['sugar stages', 'candy temperatures', 'soft ball', 'hard crack', 'soft crack', 'firm ball', 'caramel temperature', 'fudge temperature', 'toffee temperature'],
  columns: ['Stage', 'Temperature'],
  rows: [
    row('Soft ball', 'Fudge, fondant', '234 to 241 °F (112 to 116 °C)'),
    row('Firm ball', 'Soft caramels', '244 to 248 °F (118 to 120 °C)'),
    row('Hard ball', 'Nougat, marshmallows', '250 to 266 °F (121 to 130 °C)'),
    row('Soft crack', 'Taffy, butterscotch', '270 to 289 °F (132 to 143 °C)'),
    row('Hard crack', 'Toffee, brittle', '295 to 309 °F (146 to 154 °C)'),
    row('Caramel', 'Caramel sauce', '338 °F (170 °C) and up'),
  ],
};

// ---------- Conversions ----------

const GAS: [number, string][] = [[250, '½'], [275, '1'], [300, '2'], [325, '3'], [350, '4'], [375, '5'], [400, '6'], [425, '7'], [450, '8'], [475, '9']];
const oven: Chart = {
  id: 'oven',
  name: 'Oven temperatures',
  also: ['oven temperatures', 'fahrenheit to celsius', 'celsius to fahrenheit', 'gas mark', 'temperature conversion', '350 in celsius'],
  columns: ['Fahrenheit', 'Celsius', 'Gas mark'],
  rows: GAS.map(([F, gas]) => row(`${F} °F`, undefined, `${toC(F)} °C`, gas)),
};

const spoons: Chart = {
  id: 'spoons',
  name: 'Spoons and cups',
  also: ['cups to ml', 'tablespoons to ml', 'teaspoons in a tablespoon', 'tablespoons in a cup', 'measurement conversion', 'volume'],
  columns: ['Measure', 'Same as', 'Millilitres'],
  rows: [
    row('1 teaspoon', undefined, '', '5 ml'),
    row('1 tablespoon', undefined, '3 teaspoons', '15 ml'),
    row('¼ cup', undefined, '4 tablespoons', '60 ml'),
    row('⅓ cup', undefined, '5 tablespoons + 1 teaspoon', '80 ml'),
    row('½ cup', undefined, '8 tablespoons', '120 ml'),
    row('1 cup', undefined, '16 tablespoons', '240 ml'),
  ],
};

const weight: Chart = {
  id: 'weight',
  name: 'Ounces and grams',
  also: ['ounces to grams', 'grams to ounces', 'pounds to kg', 'weight conversion'],
  columns: ['US', 'Metric'],
  rows: [
    row('1 oz', undefined, '28 g'),
    row('4 oz', undefined, '113 g'),
    row('8 oz', undefined, '227 g'),
    row('1 lb', undefined, '454 g'),
    row('2.2 lb', undefined, '1 kg'),
  ],
};

const cupWeights: Chart = {
  id: 'cup-weights',
  name: 'What a cup weighs',
  lead: 'Flour spooned into the cup and leveled.',
  also: ['cups to grams', 'grams in a cup', 'flour cup grams', 'sugar cup grams', 'butter stick', 'how much does a cup of flour weigh', 'baking by weight'],
  columns: ['1 cup of', 'Weighs'],
  rows: [
    row('All-purpose flour', undefined, '120 g'),
    row('Granulated sugar', undefined, '198 g'),
    row('Brown sugar', 'Packed', '213 g'),
    row('Butter', '2 US sticks', '227 g'),
    row('Water or milk', undefined, '227 g'),
    row('Rolled oats', undefined, '113 g'),
  ],
};

/** A baking pan and its area, so a recipe can move from one to another. */
export interface Pan {
  id: string;
  name: string;
  metric: string;
  /** Square inches of bottom. */
  area: number;
}
const round = (d: number) => Math.round(Math.PI * (d / 2) ** 2);
export const PANS: Pan[] = [
  { id: 'round-8', name: '8 inch round', metric: '20 cm', area: round(8) },
  { id: 'round-9', name: '9 inch round', metric: '23 cm', area: round(9) },
  { id: 'square-8', name: '8 inch square', metric: '20 cm', area: 64 },
  { id: 'square-9', name: '9 inch square', metric: '23 cm', area: 81 },
  { id: 'rect-13x9', name: '13 × 9 inch', metric: '33 × 23 cm', area: 117 },
  { id: 'loaf-9', name: '9 × 5 inch loaf', metric: '23 × 13 cm', area: 45 },
  { id: 'sheet-half', name: 'Half sheet, 18 × 13 inch', metric: '46 × 33 cm', area: 234 },
];

const pans: Chart = {
  id: 'pans',
  name: 'Pan sizes',
  lead: 'Two 9 inch rounds hold about what one 13 × 9 does.',
  also: ['pan sizes', 'pan size conversion', 'cake pan', '9x13', 'loaf pan', 'sheet pan', 'baking pan size'],
  columns: ['Pan', 'Metric', 'Area'],
  rows: PANS.map((p) => row(p.name, undefined, p.metric, `${p.area} sq in`)),
};

// ---------- Swaps ----------

const swaps: Chart = {
  id: 'swaps',
  name: 'Ingredient swaps',
  also: ['substitute', 'substitution', 'buttermilk substitute', 'egg substitute', 'flax egg', 'baking powder substitute', 'cake flour substitute', 'self-rising flour', 'sour cream substitute', 'heavy cream substitute', 'cornstarch substitute', 'dried herbs for fresh'],
  columns: ['Out of', 'Use instead'],
  rows: [
    row('Buttermilk', '1 cup', '1 tablespoon lemon juice or vinegar, topped up to 1 cup with milk. Wait 5 minutes.'),
    row('Baking powder', '1 teaspoon', '⅓ teaspoon baking soda plus ½ teaspoon cream of tartar'),
    row('Cake flour', '1 cup', '1 cup all-purpose flour minus 2 tablespoons'),
    row('Self-rising flour', '1 cup', '1 cup all-purpose flour minus 2 teaspoons, plus 1½ teaspoons baking powder and ½ teaspoon salt'),
    row('Brown sugar', '1 cup', '1 cup white sugar'),
    row('Sour cream', '1 cup', '1 cup plain yogurt'),
    row('Heavy cream, for cooking', '1 cup', '¾ cup milk plus ⅓ cup melted butter. It won’t whip.'),
    row('Egg, in baking', '1 egg', '1 tablespoon ground flax in 3 tablespoons water. Wait 5 minutes.'),
    row('Cornstarch, to thicken', '1 tablespoon', '2 tablespoons all-purpose flour'),
    row('Fresh herbs', '1 tablespoon', '1 teaspoon dried'),
  ],
};

// ---------- Pages ----------

export const CHART_PAGES: ChartPage[] = [
  { slug: 'roasting', name: 'Roasting', lead: 'Oven temperatures and times for meat, chicken, turkey and vegetables.', charts: [meat, poultry, vegetables], sources: [SRC.roast, SRC.lamb, SRC.pork, SRC.chicken, SRC.holiday, SRC.veg] },
  { slug: 'braising-and-steaming', name: 'Braising and steaming', lead: 'How long tough cuts take to go tender, and vegetables in the steamer.', charts: [braising, steaming], sources: [SRC.braise, SRC.pork, SRC.lamb, SRC.chicken, SRC.steam] },
  { slug: 'temperatures', name: 'Temperatures', lead: 'Safe to eat, steak doneness, when bread is done and sugar stages.', charts: [safe, doneness, bread, sugar], sources: [SRC.safe, SRC.doneness, SRC.beefDone, SRC.bread, SRC.candy] },
  { slug: 'conversions', name: 'Conversions', lead: 'Oven temperatures, cups and spoons, ounces and grams, and pan sizes.', charts: [oven, spoons, weight, cupWeights, pans], sources: [SRC.gas, SRC.nist, SRC.weights] },
  { slug: 'swaps', name: 'Swaps', lead: 'What to use when you’re out of buttermilk, eggs, cake flour and more.', charts: [swaps], sources: [SRC.swaps, SRC.eggs] },
];

export const chartPageHref = (slug: string) => `/charts/${slug}/`;
const pageOf = new Map(CHART_PAGES.flatMap((p) => p.charts.map((c) => [c.id, p] as const)));
export const charts: (Chart & { long: string; page: ChartPage })[] = CHART_PAGES.flatMap((p) => p.charts.map((c) => ({ ...c, long: c.long ?? c.name, page: p })));
/** A chart's address: its page, plus #id when the page has more than one. */
export const chartHref = (id: string) => {
  const p = pageOf.get(id);
  if (!p) throw new Error(`charts.ts: no chart ${id}`);
  return p.charts.length > 1 ? `${chartPageHref(p.slug)}#${id}` : chartPageHref(p.slug);
};

/** The charts a guide page lists under "How long, how hot", by guide slug. Checked when the site builds. */
export const CHARTS_FOR_GUIDE: Record<string, string[]> = {
  roasting: ['meat', 'poultry', 'vegetables'],
  braising: ['braising'],
  stewing: ['braising'],
  poaching: ['safe'],
  steaming: ['steaming'],
  searing: ['doneness', 'safe'],
  'grilling-and-broiling': ['doneness', 'safe'],
  'resting-meat': ['doneness'],
  'pan-frying': ['safe'],
  'sous-vide': ['doneness', 'safe'],
};

for (const list of Object.values(CHARTS_FOR_GUIDE)) list.forEach(chartHref);
const seen = new Set<string>();
for (const c of charts) {
  if (seen.has(c.id)) throw new Error(`charts.ts: two charts are called ${c.id}`);
  seen.add(c.id);
  for (const r of c.rows) if (r.cells.length !== c.columns.length - 1) throw new Error(`charts.ts: a row in ${c.id} (${r.what}) has ${r.cells.length} cells for ${c.columns.length - 1} columns`);
}
