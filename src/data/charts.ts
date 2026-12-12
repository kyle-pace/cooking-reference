// The kitchen charts on /charts/ (Kyle, 2026-12-12: "a detailed roasting chart with times and
// temps for vegetables and meats... easy to find", then braising and steaming on the same page,
// then temperature and measurement conversions). Every number here comes from the source named
// on its table: the USDA's food safety pages for meat, poultry and safe temperatures, a state
// extension service for roasting vegetables, Rouxbe for steaming, the beef producers' own site
// for beef braises, Wikipedia for doneness and gas marks, NIST for kitchen measures and King
// Arthur Baking for what a cup weighs. Times and temperatures are facts, written out in our own
// layout and words. Never loosen a safe temperature without a source.
//
// Each source gives °F, pounds and inches; the metric figures beside them are worked out here
// (f(), lb(), oz(), inch()), so the two always agree.

export interface ChartSource {
  title: string;
  by: string;
  url: string;
}

export interface ChartRow {
  /** What's cooked: the row's heading. */
  what: string;
  /** A short second line under the name: the size, or how to cut it. */
  size?: string;
  /** The rest of the row's cells, in the table's column order. */
  cells: string[];
}

export interface ChartGroup {
  /** A heading row inside the table ("Beef"), with an optional line ("Cook to 145 °F..."). */
  name?: string;
  note?: string;
  rows: ChartRow[];
}

export interface Chart {
  id: string;
  /** The section heading, and the name in the jump list and in search. */
  name: string;
  /** One line under the heading. */
  lead: string;
  /** Other words someone might search for. */
  also: string[];
  /** Column headings after the first ("What"). */
  first: string;
  columns: string[];
  groups: ChartGroup[];
  /** Plain notes under the table. */
  notes?: string[];
  sources: ChartSource[];
}

// ---------- Units ----------

/** °F to °C, rounded: 325 → 163. */
export const toC = (f: number) => Math.round(((f - 32) * 5) / 9);
/** °C to °F, rounded. */
export const toF = (c: number) => Math.round((c * 9) / 5 + 32);
/** "325 °F (163 °C)". Two temperatures: "425 to 450 °F (218 to 232 °C)". */
export const f = (a: number, b?: number) => (b ? `${a} to ${b} °F (${toC(a)} to ${toC(b)} °C)` : `${a} °F (${toC(a)} °C)`);

const kg = (x: number) => (x * 0.4536).toFixed(1).replace(/\.0$/, '');
const frac = (x: number) => String(x).replace(/\.5$/, '½').replace(/\.25$/, '¼').replace(/\.75$/, '¾').replace(/^0(?=[½¼¾])/, '');
/** "4 to 6 lb (1.8 to 2.7 kg)". */
export const lb = (a: number, b?: number) => (b ? `${frac(a)} to ${frac(b)} lb (${kg(a)} to ${kg(b)} kg)` : `${frac(a)} lb (${kg(a)} kg)`);
const g = (o: number) => Math.round((o * 28.35) / 5) * 5;
/** "6 to 8 oz (170 to 225 g)". */
export const oz = (a: number, b?: number) => (b ? `${a} to ${b} oz (${g(a)} to ${g(b)} g)` : `${a} oz (${g(a)} g)`);
const cm = (x: number) => (x * 2.54).toFixed(1).replace(/\.0$/, '');
/** "1 inch (2.5 cm)". */
export const inch = (a: number, b?: number) => (b ? `${frac(a)} to ${frac(b)} inch (${cm(a)} to ${cm(b)} cm)` : `${frac(a)} inch (${cm(a)} cm)`);
/** "23 to 25 min per lb (50 to 55 min per kg)": per kilogram rounded to 5 minutes. */
export const perLb = (a: number, b: number) => {
  const k = (x: number) => Math.round((x * 2.2046) / 5) * 5;
  return a === b ? `${a} min per lb (${k(a)} min per kg)` : `${a} to ${b} min per lb (${k(a)} to ${k(b)} min per kg)`;
};

// ---------- Sources ----------

const FOODSAFETY = 'FoodSafety.gov (U.S. Department of Health and Human Services, with the USDA)';
const FSIS = 'USDA Food Safety and Inspection Service';
const SRC = {
  safe: { title: 'Cook to a Safe Minimum Internal Temperature', by: FOODSAFETY, url: 'https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures' },
  roast: { title: 'Meat and Poultry Charts', by: FOODSAFETY, url: 'https://www.foodsafety.gov/food-safety-charts/meat-poultry-charts' },
  holiday: { title: 'Roasting Those “Other” Holiday Meats', by: FSIS, url: 'https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/meat/roasting-those-other-holiday-meats' },
  lamb: { title: 'Lamb From Farm to Table', by: FSIS, url: 'https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/meat/lamb-farm-table' },
  pork: { title: 'Fresh Pork From Farm to Table', by: FSIS, url: 'https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/meat/fresh-pork-farm-table' },
  chicken: { title: 'Chicken From Farm to Table', by: FSIS, url: 'https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/poultry/chicken-farm-table' },
  doneness: { title: 'Doneness', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Doneness' },
  beefDone: { title: 'Determining Doneness', by: 'Beef. It’s What’s For Dinner (the beef checkoff)', url: 'https://www.beefitswhatsfordinner.com/cooking/determining-doneness' },
  veg: { title: 'Roasting Vegetables', by: 'Utah State University Extension (Create Better Health)', url: 'https://extension.usu.edu/fscreate/files/handout_roasting_vegetables.pdf' },
  braise: { title: 'Braising Time Guidelines', by: 'Beef. It’s What’s For Dinner (the beef checkoff)', url: 'https://www.beefitswhatsfordinner.com/cooking/braising-basics/braising-time-guidelines' },
  steam: { title: 'Estimated Steaming Times for Vegetables', by: 'Rouxbe', url: 'https://rouxbe.com/tips-techniques/451-estimated-steaming-times-for-vegetables' },
  gas: { title: 'Gas mark', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Gas_mark' },
  nist: { title: 'Metric Kitchen: Cooking Measurement Equivalencies', by: 'National Institute of Standards and Technology (NIST)', url: 'https://www.nist.gov/pml/owm/metric-si/metric-kitchen/metric-kitchen-cooking-measurement-equivalencies' },
  bread: { title: 'Using a thermometer with yeast bread', by: 'King Arthur Baking', url: 'https://www.kingarthurbaking.com/blog/2017/04/07/using-a-thermometer-with-yeast-bread' },
  candy: { title: 'Candy making', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Candy_making' },
  swaps: { title: 'In a Pinch Ingredient Substitution (Guide E-131)', by: 'New Mexico State University Cooperative Extension', url: 'https://pubs.nmsu.edu/_e/E131/index.html' },
  eggs: { title: 'Egg substitutes when baking', by: 'University of Illinois Extension', url: 'https://extension.illinois.edu/blogs/live-well-eat-well/2023-02-10-egg-substitutes-when-baking' },
  weights: { title: 'Ingredient Weight Chart', by: 'King Arthur Baking', url: 'https://www.kingarthurbaking.com/learn/ingredient-weight-chart' },
} satisfies Record<string, ChartSource>;

const REST = 'then rest 3 minutes';
const row = (what: string, size: string | undefined, ...cells: string[]): ChartRow => ({ what, ...(size ? { size } : {}), cells });

// ---------- Safety and doneness ----------

const safe: Chart = {
  id: 'safe-temperatures',
  name: 'Safe temperatures',
  lead: 'The lowest temperature the center has to reach for food to be safe to eat, from the U.S. government’s food safety chart. Measure in the thickest part, away from bone.',
  also: ['internal temperature', 'food safety', 'meat thermometer', 'how hot', 'USDA temperatures', 'chicken temperature', 'pork temperature'],
  first: 'Food',
  columns: ['Cook to', 'Then'],
  groups: [
    {
      rows: [
        row('Beef, lamb, veal and goat', 'Steaks, chops and roasts', f(145), 'Rest 3 minutes'),
        row('Pork', 'Steaks, chops and roasts', f(145), 'Rest 3 minutes'),
        row('Ham, raw', 'Fresh or smoked', f(145), 'Rest 3 minutes'),
        row('Ground meat', 'Beef, pork, lamb, veal and goat', f(160), ''),
        row('Rabbit and venison', undefined, f(160), ''),
        row('Poultry', 'Whole birds, pieces, ground, and stuffing', f(165), ''),
        row('Fish', undefined, f(145), 'Or until it turns opaque and flakes with a fork'),
        row('Shrimp, lobster, crab and scallops', undefined, 'No temperature', 'Cook until the flesh turns opaque'),
        row('Clams, oysters and mussels', undefined, 'No temperature', 'Cook until the shells open'),
        row('Egg dishes', undefined, f(160), 'Plain eggs: cook until yolk and white are firm'),
        row('Ham, already cooked, to reheat', undefined, f(165), 'The USDA allows 140 °F (60 °C) for a ham packed in an inspected plant'),
        row('Leftovers and casseroles', undefined, f(165), ''),
      ],
    },
  ],
  notes: ['Resting means leaving the meat off the heat for the time shown before you cut it. The heat keeps working on it.'],
  sources: [SRC.safe, SRC.roast],
};

const doneness: Chart = {
  id: 'doneness',
  name: 'Doneness for meat and fish',
  lead: 'What a steak or roast reads in the center at each stage, from rare to well done, and when pork, poultry and fish are ready.',
  also: ['steak temperature', 'medium rare', 'rare', 'well done', 'how do you like your steak', 'prime rib temperature', 'roast beef temperature'],
  first: 'Doneness',
  columns: ['Center reads', 'Looks like'],
  groups: [
    {
      rows: [
        row('Blue', undefined, '115 to 125 °F (46 to 52 °C)', 'Browned outside, cool and red all through'),
        row('Rare', undefined, '125 to 130 °F (52 to 55 °C)', 'Red, cool to warm in the center'),
        row('Medium rare', undefined, '130 to 140 °F (55 to 60 °C)', 'Warm, red to deep pink center'),
        row('Medium', undefined, '140 to 150 °F (60 to 65 °C)', 'Pink center'),
        row('Medium well', undefined, '150 to 155 °F (65 to 69 °C)', 'A trace of pink'),
        row('Well done', undefined, '160 °F (71 °C) and up', 'Gray-brown all through'),
      ],
    },
    {
      name: 'Pork, poultry and fish',
      rows: [
        row('Pork', 'Chops and roasts', f(145), 'Can still be a little pink in the center'),
        row('Chicken and turkey', 'Whole or pieces', f(165), 'In the thickest part, not touching bone. Color isn’t a sure sign'),
        row('Fish', undefined, f(145), 'Opaque, and flakes apart with a fork'),
      ],
    },
  ],
  notes: [
    'A roast keeps rising 5 to 15 °F (3 to 8 °C) after it leaves the oven, so take it out that much before the number you want. A thin steak rises much less.',
    'Anything below 145 °F (63 °C) is under the USDA’s safe minimum for whole cuts. Ground beef always goes to 160 °F (71 °C).',
  ],
  sources: [SRC.doneness, SRC.beefDone, SRC.safe],
};

const bread: Chart = {
  id: 'bread',
  name: 'When bread is done',
  lead: 'Push an instant-read thermometer into the middle of the loaf from the bottom or side. King Arthur Baking’s numbers:',
  also: ['bread internal temperature', 'is my bread done', 'bread done temperature', 'sandwich bread', 'dinner rolls', 'rye bread', 'gluten free bread'],
  first: 'Bread',
  columns: ['Center reads'],
  groups: [
    {
      rows: [
        row('Soft sandwich loaves and enriched breads', 'Milk, butter or eggs in the dough', f(190)),
        row('Soft whole-grain rounds', undefined, f(190)),
        row('Dinner rolls', 'To serve at room temperature or reheat later', f(190)),
        row('Dinner rolls', 'To serve hot from the oven', f(199, 208)),
        row('Rye', undefined, f(205, 210)),
        row('Gluten-free', undefined, f(205)),
        row('Crusty lean breads', 'Baguettes, country loaves', 'Go by the crust: deep brown. They pass 200 °F (93 °C) long before'),
      ],
    },
  ],
  notes: ['At high altitude, aim about 5 °F (3 °C) lower.'],
  sources: [SRC.bread],
};

const sugar: Chart = {
  id: 'sugar-stages',
  name: 'Sugar stages',
  lead: 'As a sugar syrup boils, water leaves and it gets hotter. The temperature tells you how firm it will set once it cools. Use a candy thermometer, or drop a little into cold water and feel it.',
  also: ['candy temperatures', 'soft ball', 'hard crack', 'soft crack', 'firm ball', 'hard ball', 'caramel temperature', 'fudge temperature', 'toffee temperature', 'candy thermometer'],
  first: 'Stage',
  columns: ['Temperature', 'Dropped in cold water', 'Makes'],
  groups: [
    {
      rows: [
        row('Thread', undefined, '230 to 234 °F (110 to 112 °C)', 'Falls in thin threads', 'Syrups'),
        row('Soft ball', undefined, '234 to 241 °F (112 to 116 °C)', 'A soft ball that flattens out of the water', 'Fudge, fondant, pralines'),
        row('Firm ball', undefined, '244 to 248 °F (118 to 120 °C)', 'A firm ball that holds its shape, still squeezable', 'Soft caramels'),
        row('Hard ball', undefined, '250 to 266 °F (121 to 130 °C)', 'A hard ball that gives only a little', 'Nougat, marshmallows, gummies'),
        row('Soft crack', undefined, '270 to 289 °F (132 to 143 °C)', 'Firm threads that bend before they break', 'Taffy, butterscotch'),
        row('Hard crack', undefined, '295 to 309 °F (146 to 154 °C)', 'Brittle threads that snap', 'Toffee, brittle, lollipops'),
        row('Caramel', undefined, '338 °F (170 °C) and up', 'Turns amber, then brown', 'Caramel sauce, praline coating'),
      ],
    },
  ],
  notes: ['Check your thermometer in boiling water first: it should read 212 °F (100 °C) at sea level. If it reads off, shift the targets by the same amount.'],
  sources: [SRC.candy],
};

// ---------- Roasting ----------

const roastMeat: Chart = {
  id: 'roasting-meat',
  name: 'Roasting meat',
  lead: 'Oven temperature and time for beef, lamb, pork, veal and ham roasts, from the USDA. The thermometer has the final word.',
  also: ['roasting times', 'roast beef', 'prime rib', 'rib roast', 'leg of lamb', 'pork loin', 'pork shoulder', 'tenderloin', 'how long to roast', 'minutes per pound', 'ham'],
  first: 'Cut',
  columns: ['Oven', 'Time'],
  groups: [
    {
      name: 'Beef',
      note: `Cook to ${f(145)}, ${REST}, or to the doneness you like.`,
      rows: [
        row('Rib roast, bone-in', lb(4, 6), f(325), perLb(23, 25)),
        row('Rib roast, boneless', lb(4, 6), f(325), perLb(28, 33)),
        row('Round or rump roast', lb(2.5, 4), f(325), perLb(30, 35)),
        row('Eye round roast', lb(2, 3), f(325), perLb(20, 22)),
        row('Tenderloin, whole', lb(4, 6), f(425), '45 to 60 minutes in all'),
        row('Tenderloin, half', lb(2, 3), f(425), '35 to 45 minutes in all'),
      ],
    },
    {
      name: 'Lamb',
      note: `Cook to ${f(145)}, ${REST}.`,
      rows: [
        row('Leg, bone-in', lb(5, 7), f(325), perLb(20, 25)),
        row('Leg, bone-in', lb(7, 9), f(325), perLb(15, 20)),
        row('Leg, boneless, rolled', lb(4, 7), f(325), perLb(25, 30)),
        row('Shoulder roast', lb(3, 4), f(325), perLb(30, 35)),
      ],
    },
    {
      name: 'Pork',
      note: `Cook to ${f(145)}, ${REST}.`,
      rows: [
        row('Loin roast, bone-in or boneless', lb(2, 5), f(350), perLb(20, 20)),
        row('Crown roast', lb(10), f(350), perLb(12, 12)),
        row('Tenderloin', lb(0.5, 1.5), f(425, 450), '20 to 27 minutes in all'),
        row('Boston butt (shoulder)', lb(3, 6), f(350), perLb(45, 45)),
        row('Ribs', lb(2, 4), f(350), '1½ to 2 hours, or until fork-tender'),
      ],
    },
    {
      name: 'Veal',
      note: `Cook to ${f(145)}, ${REST}.`,
      rows: [
        row('Rib roast', lb(4, 5), f(325), perLb(25, 27)),
        row('Loin', lb(3, 4), f(325), perLb(34, 36)),
      ],
    },
    {
      name: 'Ham',
      note: `A raw ham goes to ${f(145)}, ${REST}. A cooked ham only needs heating through, to ${f(140)} if it was packed in a USDA-inspected plant, ${f(165)} if not.`,
      rows: [
        row('Fresh ham, whole leg, bone-in', lb(12, 16), f(325), perLb(22, 26)),
        row('Fresh ham, whole leg, boneless', lb(10, 14), f(325), perLb(24, 28)),
        row('Smoked ham to cook, whole, bone-in', lb(10, 14), f(325), perLb(18, 20)),
        row('Smoked ham to cook, half, bone-in', lb(5, 7), f(325), perLb(22, 25)),
        row('Cooked ham, whole, bone-in', lb(10, 14), f(325), perLb(15, 18)),
        row('Cooked ham, half, bone-in', lb(5, 7), f(325), perLb(18, 24)),
        row('Cooked ham, spiral cut', lb(7, 9), f(325), perLb(10, 18)),
      ],
    },
  ],
  notes: ['Venison roasts (round, rump, loin or rib, 3 to 4 lb) take 20 to 25 minutes per pound at 325 °F, to 160 °F (71 °C).'],
  sources: [SRC.roast, SRC.holiday, SRC.lamb],
};

const roastPoultry: Chart = {
  id: 'roasting-poultry',
  name: 'Roasting poultry',
  lead: `Chicken, duck, goose and small birds, unstuffed. All of it goes to ${f(165)} in the thickest part of the thigh and breast.`,
  also: ['roast chicken', 'how long to roast a chicken', 'chicken thighs', 'chicken breast', 'chicken wings', 'duck', 'goose', 'cornish hen', 'poultry'],
  first: 'Bird or piece',
  columns: ['Oven', 'Time'],
  groups: [
    {
      name: 'Chicken',
      rows: [
        row('Whole chicken', lb(3, 4), f(350), '1¼ to 1½ hours'),
        row('Whole chicken', lb(5, 7), f(350), '2 to 2¼ hours'),
        row('Breast halves, bone-in', oz(6, 8), f(350), '30 to 40 minutes'),
        row('Breast halves, boneless', oz(4), f(350), '20 to 30 minutes'),
        row('Legs or thighs', oz(4, 8), f(350), '40 to 50 minutes'),
        row('Drumsticks', oz(4), f(350), '35 to 45 minutes'),
        row('Wings', oz(2, 3), f(350), '30 to 40 minutes'),
      ],
    },
    {
      name: 'Other birds',
      rows: [
        row('Capon, whole', lb(4, 8), f(350), '2 to 3 hours'),
        row('Cornish hen, whole', oz(18, 24), f(350), '50 to 60 minutes'),
        row('Duck, whole (don’t stuff it)', lb(4, 6), f(350), perLb(30, 35)),
        row('Duck legs or thighs', undefined, f(325), '1¼ to 1½ hours'),
        row('Young goose, whole', lb(8, 12), f(325), '2½ to 3 hours'),
        row('Goose pieces', undefined, f(325), '2 hours'),
        row('Pheasant, young', lb(2), f(350), '30 minutes per lb (65 min per kg)'),
        row('Quail', undefined, f(425), 'About 20 minutes'),
      ],
    },
  ],
  notes: ['A stuffed bird takes 15 to 30 minutes longer, and the center of the stuffing has to reach 165 °F (74 °C) too.'],
  sources: [SRC.chicken, SRC.roast, SRC.holiday],
};

const turkey: Chart = {
  id: 'roasting-turkey',
  name: 'Roasting a turkey',
  lead: `At ${f(325)}, to ${f(165)} in the thickest part of the thigh, the wing and the breast.`,
  also: ['turkey', 'thanksgiving', 'how long to cook a turkey', 'turkey breast', 'stuffed turkey'],
  first: 'Weight',
  columns: ['Unstuffed', 'Stuffed'],
  groups: [
    {
      rows: [
        row(lb(4, 6), 'Breast', '1½ to 2¼ hours', 'Not usually stuffed'),
        row(lb(6, 8), 'Breast', '2¼ to 3¼ hours', '3 to 3½ hours'),
        row(lb(8, 12), undefined, '2¾ to 3 hours', '3 to 3½ hours'),
        row(lb(12, 14), undefined, '3 to 3¾ hours', '3½ to 4 hours'),
        row(lb(14, 18), undefined, '3¾ to 4¼ hours', '4 to 4¼ hours'),
        row(lb(18, 20), undefined, '4¼ to 4½ hours', '4¼ to 4¾ hours'),
        row(lb(20, 24), undefined, '4½ to 5 hours', '4¾ to 5¼ hours'),
      ],
    },
  ],
  notes: [
    'A frozen turkey thaws in the fridge in about a day for every 4 to 5 lb (2 kg).',
    'Let it rest 20 minutes before carving so the juices settle.',
  ],
  sources: [SRC.roast],
};

const at425 = f(425);
const roastVeg: Chart = {
  id: 'roasting-vegetables',
  name: 'Roasting vegetables',
  lead: `All at ${at425}, tossed in a little oil and salt, in one layer on a sheet pan. Stir or turn them once, partway through.`,
  also: ['roasted vegetables', 'roast potatoes', 'roasted broccoli', 'roasted brussels sprouts', 'roasted carrots', 'sheet pan vegetables', 'how long to roast vegetables', 'roasted cauliflower', 'roasted squash'],
  first: 'Vegetable',
  columns: ['Cut', 'Time'],
  groups: [
    {
      rows: [
        row('Asparagus', undefined, 'Snap off the woody ends', '10 to 13 minutes'),
        row('Beets', undefined, `Peel, ${inch(1)} cubes`, '25 to 35 minutes'),
        row('Broccoli', undefined, 'Florets about 2 inches (5 cm) across', '11 to 16 minutes'),
        row('Brussels sprouts', undefined, 'Halve, cut side down', 'About 15 minutes'),
        row('Butternut squash', undefined, `Peel, ${inch(1)} pieces`, '25 to 30 minutes'),
        row('Carrots', undefined, `Peel, ${inch(1)} lengths, thick ends split`, '17 to 25 minutes'),
        row('Cauliflower', undefined, `${inch(1)} florets`, '20 to 25 minutes, stirring every 10'),
        row('Fennel', undefined, `Trim, core, ${inch(1)} wedges`, 'About 25 minutes'),
        row('Green beans', undefined, 'Trim the stem ends', 'About 15 minutes'),
        row('Mushrooms', undefined, 'Wipe, trim the stems', '25 to 35 minutes'),
        row('Parsnips', undefined, 'Peel, 2 inch (5 cm) lengths', '20 to 30 minutes'),
        row('Potatoes', undefined, `Scrub or peel, ${inch(1)} pieces`, '20 to 30 minutes'),
        row('Rutabaga', undefined, `Peel, ${inch(1)} pieces`, '20 to 30 minutes'),
        row('Sweet potatoes', undefined, `Peel, ${inch(1)} pieces`, '20 to 30 minutes'),
        row('Turnips', undefined, `Peel, ${inch(1)} pieces`, '20 to 35 minutes'),
      ],
    },
  ],
  notes: ['They’re done when the edges brown and a knife slides into the thickest piece. A crowded pan steams instead of browning, so use two if you need to.'],
  sources: [SRC.veg],
};

// ---------- Braising and steaming ----------

const braising: Chart = {
  id: 'braising',
  name: 'Braising and simmering',
  lead: 'Covered, in a little liquid at a gentle simmer, on the stove or in a low oven. A braise is done when a fork slides in and twists out easily, so start checking at the short end.',
  also: ['braising times', 'how long to braise pot roast', 'chuck roast', 'brisket', 'lamb shanks', 'pulled pork', 'stew', 'how long to braise', 'simmered chicken', 'poached chicken'],
  first: 'Cut',
  columns: ['Size', 'Time'],
  groups: [
    {
      name: 'Beef',
      rows: [
        row('Chuck arm roast, boneless', undefined, lb(2.5, 3.5), '1¾ to 2¾ hours'),
        row('Chuck blade or shoulder roast, boneless', undefined, lb(2.5, 3.5), '2¼ to 3¼ hours'),
        row('7-bone chuck roast', undefined, lb(2.25, 2.5), '2¼ to 2½ hours'),
        row('Cross rib chuck roast', undefined, lb(1, 1.5), '2½ to 2¾ hours'),
        row('Short ribs, bone-in', undefined, lb(2.5, 2.75), '1¾ to 2½ hours'),
        row('Short ribs, boneless', undefined, lb(1.5), '1¾ to 2½ hours'),
        row('Country-style ribs', undefined, lb(1.5, 2), '1¾ to 2 hours'),
        row('Bottom round or rump roast', undefined, lb(3, 4), '2½ to 3½ hours'),
        row('Bottom round steak', undefined, `${inch(0.75, 1)} thick`, '1¼ to 1½ hours'),
        row('Brisket', undefined, lb(2.5, 3.5), '2½ to 3 hours'),
        row('Shank, cross cut', undefined, `${inch(1, 1.5)} thick, 3 lb (1.4 kg) in all`, '2 to 3 hours'),
      ],
    },
    {
      name: 'Pork',
      rows: [
        row('Shoulder (butt), boneless', undefined, lb(3, 6), '2 to 2½ hours'),
        row('Ribs, any kind', undefined, lb(2, 4), '1½ to 2 hours'),
        row('Loin or shoulder cubes, for stew', undefined, inch(1), '45 to 60 minutes'),
        row('Loin chops', undefined, `${inch(0.25, 0.75)} thick`, '6 to 8 minutes'),
      ],
    },
    {
      name: 'Lamb',
      rows: [
        row('Breast, rolled', undefined, lb(1.5, 2), `1½ to 2 hours at ${f(325)}`),
        row('Shanks', undefined, '¾ to 1 lb (340 to 450 g) each', '1½ to 2 hours'),
        row('Stew meat', undefined, `${inch(1, 1.5)} pieces`, '1½ to 2 hours'),
      ],
    },
    {
      name: 'Chicken, simmered',
      note: `Covered in liquid, to ${f(165)}.`,
      rows: [
        row('Whole chicken', undefined, lb(3, 4), '60 to 75 minutes'),
        row('Whole roasting hen', undefined, lb(5, 7), '1¾ to 2 hours'),
        row('Breast halves, bone-in', undefined, oz(6, 8), '35 to 45 minutes'),
        row('Breast halves, boneless', undefined, oz(4), '25 to 30 minutes'),
        row('Legs or thighs', undefined, oz(4, 8), '40 to 50 minutes'),
        row('Drumsticks', undefined, oz(4), '40 to 50 minutes'),
        row('Wings', undefined, oz(2, 3), '35 to 45 minutes'),
      ],
    },
  ],
  notes: [
    `Beef, pork and lamb are safe at ${f(145)}, long before they’re tender. A braise goes far past that, until the tough parts melt.`,
    'The beef times are for a covered simmer once the liquid is bubbling gently.',
  ],
  sources: [SRC.braise, SRC.pork, SRC.lamb, SRC.chicken],
};

const steaming: Chart = {
  id: 'steaming',
  name: 'Steaming vegetables',
  lead: 'In a covered basket over an inch or two of boiling water, timed from when the steam is going. Taste one as you go: age and size change everything.',
  also: ['steamed vegetables', 'how long to steam broccoli', 'steamed broccoli', 'steamed carrots', 'steamed green beans', 'steaming times'],
  first: 'Vegetable',
  columns: ['Cut', 'Time'],
  groups: [
    {
      rows: [
        row('Artichokes', undefined, 'Baby', '5 to 6 minutes'),
        row('Artichokes', undefined, 'Full size', '35 to 40 minutes'),
        row('Asparagus', undefined, 'Thin / thick spears', '3 to 4 / 5 to 6 minutes'),
        row('Bean sprouts', undefined, 'Whole', '3 minutes'),
        row('Beets', undefined, 'Whole', '30 to 35 minutes'),
        row('Broccoli', undefined, 'Florets / spears', '3 to 4 / 5 to 6 minutes'),
        row('Broccolini', undefined, 'Whole', '4 to 5 minutes'),
        row('Brussels sprouts', undefined, 'Whole, an X cut in the stem', '10 to 12 minutes'),
        row('Cabbage', undefined, 'Sliced / quartered', '8 to 12 / 20 to 23 minutes'),
        row('Carrots', undefined, `${inch(0.25)} slices`, '5 to 7 minutes'),
        row('Cauliflower', undefined, 'Florets / whole head, cored', '4 to 5 / 15 to 20 minutes'),
        row('Celery', undefined, 'Pieces', '4 to 7 minutes'),
        row('Corn', undefined, 'On the cob', '10 to 15 minutes'),
        row('Fennel', undefined, 'Wedges', '10 to 12 minutes'),
        row('Green beans', undefined, 'Trimmed', '3 to 7 minutes'),
        row('Hearty greens', undefined, 'Kale, chard', '5 to 10 minutes'),
        row('Tender greens', undefined, 'Spinach, watercress, escarole', '3 to 5 minutes, until just wilted'),
        row('Leeks', undefined, 'Halved', '10 to 15 minutes'),
        row('Parsnips', undefined, '1½ inch (4 cm) pieces', '8 to 10 minutes'),
        row('Peas', undefined, 'Snap / snow', '5 to 6 / about 10 minutes'),
        row('Potatoes', undefined, 'Small, whole', '10 to 15 minutes'),
        row('Sweet potatoes', undefined, `${inch(1)} pieces`, '12 to 15 minutes'),
        row('Turnips', undefined, `${inch(0.25)} slices`, '15 minutes'),
        row('Winter squash', undefined, '2 inch (5 cm) pieces', '15 to 20 minutes'),
        row('Zucchini', undefined, `${inch(0.25)} slices`, '5 to 7 minutes'),
      ],
    },
  ],
  sources: [SRC.steam],
};

// ---------- Conversions ----------

const GAS: [number, string, string][] = [
  [225, '¼', 'Very low'],
  [250, '½', 'Very low'],
  [275, '1', 'Low'],
  [300, '2', 'Low'],
  [325, '3', 'Moderately low'],
  [350, '4', 'Moderate'],
  [375, '5', 'Moderately hot'],
  [400, '6', 'Moderately hot'],
  [425, '7', 'Hot'],
  [450, '8', 'Hot'],
  [475, '9', 'Very hot'],
  [500, '10', 'Extremely hot'],
];

const oven: Chart = {
  id: 'oven-temperatures',
  name: 'Oven temperatures',
  lead: 'Fahrenheit, Celsius and the gas marks older British recipes use. The Celsius here is worked out exactly; British recipes round it to the nearest 10 (325 °F reads 170 °C).',
  also: ['fahrenheit to celsius', 'celsius to fahrenheit', 'gas mark', 'oven conversion', 'temperature conversion', '350 in celsius', '180 c in f'],
  first: 'Fahrenheit',
  columns: ['Celsius', 'Gas mark', 'Called'],
  groups: [{ rows: GAS.map(([F, gas, use]) => row(`${F} °F`, undefined, `${toC(F)} °C`, gas, use)) }],
  sources: [SRC.gas],
};

const volume: Chart = {
  id: 'volume',
  name: 'Volume: spoons and cups',
  lead: 'US measures and the millilitres they hold, rounded the way NIST rounds them. A metric cup in the UK, Australia and Canada is 250 ml.',
  also: ['cups to ml', 'tablespoons to ml', 'teaspoons in a tablespoon', 'tablespoons in a cup', 'measurement conversion', 'fluid ounces', 'pint', 'quart', 'liquid measure'],
  first: 'US measure',
  columns: ['Same as', 'Millilitres'],
  groups: [
    {
      rows: [
        row('1 teaspoon', undefined, '⅓ tablespoon', '5 ml'),
        row('1 tablespoon', undefined, '3 teaspoons', '15 ml'),
        row('1 fluid ounce', undefined, '2 tablespoons', '30 ml'),
        row('¼ cup', undefined, '4 tablespoons', '60 ml'),
        row('⅓ cup', undefined, '5 tablespoons + 1 teaspoon', '80 ml'),
        row('½ cup', undefined, '8 tablespoons', '120 ml'),
        row('⅔ cup', undefined, '10 tablespoons + 2 teaspoons', '160 ml'),
        row('¾ cup', undefined, '12 tablespoons', '180 ml'),
        row('1 cup', undefined, '16 tablespoons, 8 fluid ounces', '240 ml'),
        row('1 pint', undefined, '2 cups', '480 ml'),
        row('1 quart', undefined, '4 cups, 2 pints', '950 ml'),
        row('1 gallon', undefined, '4 quarts', '3.8 litres'),
      ],
    },
  ],
  sources: [SRC.nist],
};

const weight: Chart = {
  id: 'weight',
  name: 'Weight: ounces and grams',
  lead: 'An ounce is about 28 grams and a pound about 454. A kilogram is 2.2 pounds.',
  also: ['ounces to grams', 'grams to ounces', 'pounds to kg', 'kg to lb', 'weight conversion'],
  first: 'Ounces and pounds',
  columns: ['Grams'],
  groups: [
    {
      rows: [
        row('½ oz', undefined, '14 g'),
        row('1 oz', undefined, '28 g'),
        row('2 oz', undefined, '57 g'),
        row('4 oz (¼ lb)', undefined, '113 g'),
        row('8 oz (½ lb)', undefined, '227 g'),
        row('12 oz (¾ lb)', undefined, '340 g'),
        row('16 oz (1 lb)', undefined, '454 g'),
        row('2 lb', undefined, '907 g'),
        row('2.2 lb', undefined, '1 kg'),
        row('5 lb', undefined, '2.3 kg'),
      ],
    },
  ],
  sources: [SRC.nist],
};

const cupWeights: Chart = {
  id: 'cup-weights',
  name: 'What a cup weighs',
  lead: 'A cup of flour and a cup of sugar weigh very different amounts, which is why baking by weight is surer. These are King Arthur Baking’s weights, for flour spooned into the cup and leveled.',
  also: ['cups to grams', 'flour cup grams', 'sugar cup grams', 'grams in a cup', 'butter stick', 'how much does a cup of flour weigh', 'baking by weight', 'kosher salt'],
  first: 'Ingredient',
  columns: ['Measure', 'Weight'],
  groups: [
    {
      rows: [
        row('All-purpose or bread flour', undefined, '1 cup', '120 g (4¼ oz)'),
        row('Whole wheat flour', undefined, '1 cup', '113 g (4 oz)'),
        row('Granulated sugar', undefined, '1 cup', '198 g (7 oz)'),
        row('Brown sugar, packed', undefined, '1 cup', '213 g (7½ oz)'),
        row('Powdered sugar', undefined, '1 cup, unsifted', '113 g (4 oz)'),
        row('Butter', undefined, '½ cup (1 US stick, 8 tablespoons)', '113 g (4 oz)'),
        row('Water, milk or yogurt', undefined, '1 cup', '227 g (8 oz)'),
        row('Vegetable oil', undefined, '1 cup', '198 g (7 oz)'),
        row('Honey', undefined, '1 tablespoon', '21 g (¾ oz)'),
        row('Rolled oats', undefined, '1 cup', '113 g (4 oz)'),
        row('Long-grain rice, uncooked', undefined, '½ cup', '99 g (3½ oz)'),
        row('Table salt', undefined, '1 tablespoon', '18 g'),
        row('Kosher salt, Morton', undefined, '1 tablespoon', '16 g'),
        row('Kosher salt, Diamond Crystal', undefined, '1 tablespoon', '8 g'),
      ],
    },
  ],
  notes: ['Salt is the one that catches people out: a tablespoon of table salt is more than twice as salty as one of Diamond Crystal.'],
  sources: [SRC.weights],
};

const swaps: Chart = {
  id: 'swaps',
  name: 'Ingredient swaps',
  lead: 'When you’re out of something mid-recipe. A swap changes the result a little, so it’s for a pinch, not for every time.',
  also: ['substitute', 'substitution', 'replacement', 'buttermilk substitute', 'egg substitute', 'flax egg', 'baking powder substitute', 'cake flour substitute', 'self-rising flour', 'out of eggs', 'no buttermilk', 'sour cream substitute', 'heavy cream substitute', 'cornstarch substitute', 'dried herbs for fresh'],
  first: 'Out of',
  columns: ['Use instead'],
  groups: [
    {
      name: 'Baking',
      rows: [
        row('Baking powder', '1 teaspoon', '⅓ teaspoon baking soda plus ½ teaspoon cream of tartar'),
        row('Cake flour', '1 cup, sifted', '1 cup minus 2 tablespoons all-purpose flour, sifted'),
        row('Self-rising flour', '1 cup', '1 cup minus 2 teaspoons all-purpose flour, plus 1½ teaspoons baking powder and ½ teaspoon salt'),
        row('Brown sugar', '1 cup, packed', '1 cup white sugar'),
        row('Honey', '1 cup', '1¼ cups sugar plus ¼ cup more of the recipe’s liquid'),
        row('Corn syrup', '1 cup', '1 cup sugar plus ¼ cup more of the recipe’s liquid, or 1 cup honey'),
        row('Unsweetened chocolate', '1 oz (28 g)', '3 tablespoons cocoa powder plus 1 tablespoon butter or oil'),
      ],
    },
    {
      name: 'Dairy',
      rows: [
        row('Buttermilk', '1 cup', '1 tablespoon lemon juice or vinegar topped up to 1 cup with milk, left 5 to 10 minutes; or 1 cup plain yogurt'),
        row('Sour cream', '1 cup', '1 cup plain yogurt'),
        row('Heavy cream, for cooking and baking', '1 cup', '¾ cup milk plus ⅓ cup melted butter (it won’t whip)'),
        row('Whole milk', '1 cup', '½ cup evaporated milk plus ½ cup water'),
      ],
    },
    {
      name: 'Eggs, in baking',
      note: 'One egg is about 3 tablespoons. These replace one.',
      rows: [
        row('To bind', 'Cookies, brownies, meatballs', '1 tablespoon ground flax or chia seed stirred into 3 tablespoons water, left 5 minutes'),
        row('For lift', 'Cakes, quick breads', '1½ tablespoons water, 1½ tablespoons oil and 1 teaspoon baking powder'),
        row('For moisture', 'Pancakes, muffins, quick breads', '¼ cup mashed banana, applesauce, pumpkin purée or silken tofu'),
        row('Any of the above', undefined, '2 egg whites, or ¼ cup liquid egg substitute'),
      ],
    },
    {
      name: 'Pantry',
      rows: [
        row('Cornstarch, to thicken', '1 tablespoon', '2 tablespoons all-purpose flour'),
        row('Fresh herbs', '1 tablespoon, chopped', '1 teaspoon dried'),
        row('Garlic', '1 small clove', '⅛ teaspoon garlic powder'),
        row('Onion', '1 medium, chopped', '1 tablespoon onion powder'),
      ],
    },
  ],
  sources: [SRC.swaps, SRC.eggs],
};

/** A baking pan: its inside measure and area, so a recipe can move from one to another. */
export interface Pan {
  id: string;
  name: string;
  metric: string;
  /** Square inches of bottom. */
  area: number;
}
const round = (d: number) => Math.round(Math.PI * (d / 2) ** 2);
export const PANS: Pan[] = [
  { id: 'round-8', name: '8 inch round', metric: '20 cm round', area: round(8) },
  { id: 'round-9', name: '9 inch round', metric: '23 cm round', area: round(9) },
  { id: 'round-10', name: '10 inch round', metric: '25 cm round', area: round(10) },
  { id: 'square-8', name: '8 inch square', metric: '20 cm square', area: 64 },
  { id: 'square-9', name: '9 inch square', metric: '23 cm square', area: 81 },
  { id: 'rect-11x7', name: '11 × 7 inch', metric: '28 × 18 cm', area: 77 },
  { id: 'rect-13x9', name: '13 × 9 inch', metric: '33 × 23 cm', area: 117 },
  { id: 'loaf-8', name: '8½ × 4½ inch loaf', metric: '22 × 11 cm loaf', area: Math.round(8.5 * 4.5) },
  { id: 'loaf-9', name: '9 × 5 inch loaf', metric: '23 × 13 cm loaf', area: 45 },
  { id: 'sheet-quarter', name: 'Quarter sheet, 13 × 9 inch', metric: '33 × 23 cm', area: 117 },
  { id: 'sheet-half', name: 'Half sheet, 18 × 13 inch', metric: '46 × 33 cm', area: 234 },
];

const pans: Chart = {
  id: 'pan-sizes',
  name: 'Pan sizes',
  lead: 'Batter for one pan fills another of about the same area to the same depth, and bakes in about the same time. To move to a bigger or smaller pan, scale the recipe by the two areas.',
  also: ['pan size conversion', 'cake pan', '9x13', '9 inch round', '8 inch square', 'loaf pan', 'sheet pan', 'scale a recipe', 'baking pan size', 'pan substitution'],
  first: 'Pan',
  columns: ['Metric', 'Area'],
  groups: [{ rows: PANS.filter((p) => p.id !== 'sheet-quarter').map((p) => row(p.name, undefined, p.metric, `${p.area} sq in (${Math.round(p.area * 6.4516)} cm²)`)) }],
  notes: [
    'Two 9 inch rounds (127 sq in) hold about what one 13 × 9 does (117). An 8 inch square (64) and a 9 inch round (64) swap freely.',
    'Deeper batter in a smaller pan needs longer and a slightly cooler oven; shallower batter in a bigger pan bakes faster. Start checking early.',
    'Areas are worked out from each pan’s inside measure. Sloped sides hold a little less.',
  ],
  sources: [],
};

/** Every chart, in page order, with the groups the jump list and the page use. */
export const CHART_SECTIONS = [
  { id: 'roast', name: 'Roasting', charts: [roastMeat, roastPoultry, turkey, roastVeg] },
  { id: 'wet', name: 'Braising and steaming', charts: [braising, steaming] },
  { id: 'safety', name: 'Safe and done', charts: [safe, doneness, bread, sugar] },
  { id: 'convert', name: 'Conversions and swaps', charts: [oven, volume, weight, cupWeights, pans, swaps] },
];
export const charts: Chart[] = CHART_SECTIONS.flatMap((s) => s.charts);
export const chartHref = (id: string) => `/charts/#${id}`;

/** The charts a guide page points to under "How long?", by guide slug. Checked when the site builds. */
export const CHARTS_FOR_GUIDE: Record<string, string[]> = {
  roasting: ['roasting-meat', 'roasting-poultry', 'roasting-vegetables', 'doneness'],
  braising: ['braising'],
  stewing: ['braising'],
  poaching: ['braising', 'safe-temperatures'],
  'boiling-and-simmering': ['braising'],
  steaming: ['steaming'],
  searing: ['doneness', 'safe-temperatures'],
  'grilling-and-broiling': ['doneness', 'safe-temperatures'],
  'resting-meat': ['doneness'],
  'pan-frying': ['safe-temperatures'],
  'sous-vide': ['doneness', 'safe-temperatures'],
};

const ids = new Set(charts.map((c) => c.id));
for (const [slug, list] of Object.entries(CHARTS_FOR_GUIDE))
  for (const id of list) if (!ids.has(id)) throw new Error(`charts.ts: guide ${slug} points to a chart that doesn't exist (${id})`);
for (const c of charts) for (const gr of c.groups) for (const r of gr.rows) if (r.cells.length !== c.columns.length) throw new Error(`charts.ts: a row in ${c.id} (${r.what}) has ${r.cells.length} cells for ${c.columns.length} columns`);
