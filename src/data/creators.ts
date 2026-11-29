// The people and places worth learning from: the catalogue behind the Learn from page and the
// "Learn it from" lists. Every link goes to the creator's own site or channel. We describe what
// each is good for in our own words and never copy their content.
//
// Add a creator only after checking the link loads and the work holds up. Resources in guides and
// ratios name their creator by `by`; when it matches a creator's `name` here, the page links to
// that creator's entry on /learn/.

export const TOPICS = [
  { key: 'fundamentals', name: 'Fundamentals' },
  { key: 'knives', name: 'Knife skills' },
  { key: 'heat', name: 'Heat and searing' },
  { key: 'wok', name: 'Wok and stir-fry' },
  { key: 'rice', name: 'Rice and grains' },
  { key: 'baking', name: 'Bread and baking' },
  { key: 'fermentation', name: 'Fermentation' },
  { key: 'science', name: 'Food science' },
  { key: 'coffee', name: 'Coffee' },
] as const;
export type Topic = (typeof TOPICS)[number]['key'];

export interface Creator {
  id: string;
  name: string;
  /** Their own home: a site or a channel. */
  url: string;
  kind: 'YouTube channel' | 'Website' | 'School' | 'Shop and guides';
  /** Who they are, one line. */
  who: string;
  /** Why they're worth your time, one or two sentences, in our words. */
  why: string;
  topics: Topic[];
  /** The best first thing to open. */
  start?: { title: string; url: string };
  /** In Seattle, for anyone who wants it in person. */
  local?: boolean;
}

export const creators: Creator[] = [
  {
    id: 'kenji',
    name: 'J. Kenji López-Alt',
    url: 'https://www.youtube.com/@JKenjiLopezAlt',
    kind: 'YouTube channel',
    who: 'Author of The Food Lab and The Wok.',
    why: 'Tests why things work, then cooks in real time in a home kitchen. The best place to learn to think like a cook.',
    topics: ['science', 'heat', 'wok', 'fundamentals'],
  },
  {
    id: 'serious-eats',
    name: 'Serious Eats',
    url: 'https://www.seriouseats.com/',
    kind: 'Website',
    who: 'Recipe and technique site built on testing.',
    why: 'Long, careful articles that explain the reasons behind each step, with side-by-side tests.',
    topics: ['science', 'heat', 'fundamentals'],
  },
  {
    id: 'pepin',
    name: 'Jacques Pépin Foundation',
    url: 'https://jp.foundation/video/',
    kind: 'School',
    who: 'Free technique videos from Jacques Pépin.',
    why: 'Classic French technique taught with no wasted motion. Watch how he holds a knife.',
    topics: ['knives', 'fundamentals'],
    start: { title: 'Technique videos', url: 'https://jp.foundation/video/' },
  },
  {
    id: 'atk',
    name: 'America’s Test Kitchen',
    url: 'https://www.americastestkitchen.com/',
    kind: 'Website',
    who: 'Test kitchen behind Cook’s Illustrated and Cook’s Country.',
    why: 'Short, photo-led how-tos for the basics, and equipment reviews you can trust.',
    topics: ['knives', 'fundamentals'],
    start: { title: 'A Guide to Using Your Chef’s Knife', url: 'https://www.americastestkitchen.com/articles/1362-a-guide-to-using-your-chef-s-knife' },
  },
  {
    id: 'cook-well',
    name: 'Ethan Chlebowski and Cook Well',
    url: 'https://www.youtube.com/@EthanChlebowski',
    kind: 'YouTube channel',
    who: 'Home cook teaching frameworks over recipes.',
    why: 'Teaches the patterns behind dishes so you can cook without a recipe. Cook Well is his app, with free fundamentals.',
    topics: ['fundamentals', 'heat'],
    start: { title: 'Cook Well fundamentals', url: 'https://app.cookwell.com/fundamentals' },
  },
  {
    id: 'ragusea',
    name: 'Adam Ragusea',
    url: 'https://www.youtube.com/@aragusea',
    kind: 'YouTube channel',
    who: 'Home cook and former journalist.',
    why: 'Practical, unfussy explanations of why recipes ask for what they do, and when you can skip it.',
    topics: ['science', 'fundamentals'],
  },
  {
    id: 'chefsteps',
    name: 'ChefSteps',
    url: 'https://www.chefsteps.com/',
    kind: 'School',
    who: 'Seattle cooking school and recipe site.',
    why: 'Precise, well-filmed classes. The free knife sharpening class is one of the best there is.',
    topics: ['knives', 'science'],
    start: { title: 'Knife Sharpening', url: 'https://www.chefsteps.com/classes/knife-sharpening' },
  },
  {
    id: 'jki',
    name: 'Japanese Knife Imports',
    url: 'https://www.youtube.com/watch?v=SKeSRDMRpY0',
    kind: 'YouTube channel',
    who: 'Knife shop known for its sharpening lessons.',
    why: 'Close-up, patient sharpening videos that make the strokes easy to copy.',
    topics: ['knives'],
    start: { title: 'The Basic Movements of Sharpening', url: 'https://www.youtube.com/watch?v=SKeSRDMRpY0' },
  },
  {
    id: 'the-pantry',
    name: 'The Pantry',
    url: 'https://www.thepantryseattle.com/knife-sharpening',
    kind: 'School',
    who: 'Cooking school in Ballard.',
    why: 'In-person classes, including sharpening, for when you want someone to check your angle.',
    topics: ['knives'],
    local: true,
  },
  {
    id: 'ccd',
    name: 'Chinese Cooking Demystified',
    url: 'https://www.youtube.com/@ChineseCookingDemystified',
    kind: 'YouTube channel',
    who: 'Steph and Chris, cooking Chinese food the way it’s cooked in China.',
    why: 'Explains technique, ingredients and swaps honestly, including what to do without a restaurant burner.',
    topics: ['wok', 'fundamentals'],
  },
  {
    id: 'woks-of-life',
    name: 'The Woks of Life',
    url: 'https://thewoksoflife.com/',
    kind: 'Website',
    who: 'A family writing about Chinese home cooking.',
    why: 'Clear how-to guides and an ingredient glossary that answers “which soy sauce?”',
    topics: ['wok', 'rice'],
    start: { title: 'How-to guides', url: 'https://thewoksoflife.com/how-to/' },
  },
  {
    id: 'made-with-lau',
    name: 'Made With Lau',
    url: 'https://www.madewithlau.com/',
    kind: 'School',
    who: 'A Cantonese chef and his son.',
    why: 'Technique-first Cantonese cooking, with a paid club of short courses.',
    topics: ['wok'],
    start: { title: 'Canto Cooking Club', url: 'https://www.madewithlau.com/club' },
  },
  {
    id: 'hot-thai-kitchen',
    name: 'Hot Thai Kitchen',
    url: 'https://hot-thai-kitchen.com/',
    kind: 'Website',
    who: 'Pailin Chongchitnant, cooking Thai food.',
    why: 'Careful about the basics, like which rice to buy and how to cook it without a rice cooker.',
    topics: ['rice'],
    start: { title: 'How to cook jasmine rice', url: 'https://hot-thai-kitchen.com/how-to-cook-rice' },
  },
  {
    id: 'king-arthur',
    name: 'King Arthur Baking',
    url: 'https://www.kingarthurbaking.com/learn',
    kind: 'Website',
    who: 'Flour company with a baking school.',
    why: 'Start-here guides for yeast bread and sourdough, with videos and a baker’s hotline mindset.',
    topics: ['baking'],
    start: { title: 'How to bake bread', url: 'https://www.kingarthurbaking.com/learn/bread' },
  },
  {
    id: 'perfect-loaf',
    name: 'The Perfect Loaf',
    url: 'https://www.theperfectloaf.com/',
    kind: 'Website',
    who: 'Maurizio Leo, a home baker turned sourdough teacher.',
    why: 'Detailed sourdough schedules with baker’s percentages, from a first starter to a best loaf.',
    topics: ['baking', 'fermentation'],
    start: { title: 'The Beginner’s Guide to Sourdough', url: 'https://www.theperfectloaf.com/sourdough/' },
  },
  {
    id: 'fermentation-school',
    name: 'The Fermentation School',
    url: 'https://www.fermentationschool.com/',
    kind: 'School',
    who: 'Online courses on ferments.',
    why: 'Single courses for when a project needs real depth: kimchi, miso, koji and more.',
    topics: ['fermentation'],
  },
  {
    id: 'sandor-katz',
    name: 'Sandor Katz',
    url: 'https://www.wildfermentation.com/',
    kind: 'Website',
    who: 'Author of Wild Fermentation and The Art of Fermentation.',
    why: 'The teacher who made home fermenting feel ordinary. Relaxed, practical, and good on what’s normal and what isn’t.',
    topics: ['fermentation'],
    start: { title: 'Making Sauerkraut', url: 'https://www.wildfermentation.com/making-sauerkraut-2/' },
  },
  {
    id: 'nchfp',
    name: 'National Center for Home Food Preservation',
    url: 'https://nchfp.uga.edu/',
    kind: 'Website',
    who: 'The USDA-backed home preserving center at the University of Georgia.',
    why: 'Tested methods for fermenting, pickling and canning. The place to check a salt amount or a safety question.',
    topics: ['fermentation'],
    start: { title: 'Sauerkraut', url: 'https://nchfp.uga.edu/how/ferment/recipes/sauerkraut' },
  },
  {
    id: 'hoffmann',
    name: 'James Hoffmann',
    url: 'https://www.youtube.com/@jameshoffmann',
    kind: 'YouTube channel',
    who: 'World Barista Champion and author of The World Atlas of Coffee.',
    why: 'Repeatable brew methods with the reasoning behind every step. Start with his V60 technique.',
    topics: ['coffee'],
    start: { title: 'The Ultimate V60 Technique', url: 'https://www.youtube.com/watch?v=AI4ynXzkSQo' },
  },
  {
    id: 'lance-hedrick',
    name: 'Lance Hedrick',
    url: 'https://www.youtube.com/@LanceHedrick',
    kind: 'YouTube channel',
    who: 'Barista and brewing champion.',
    why: 'Goes deep on espresso: dialing in, puck prep and pressure, explained without gatekeeping.',
    topics: ['coffee'],
  },
  {
    id: 'clive',
    name: 'Clive Coffee',
    url: 'https://clivecoffee.com/',
    kind: 'Shop and guides',
    who: 'Portland espresso shop.',
    why: 'Calm, practical guides to dialing in and steaming milk on home machines.',
    topics: ['coffee'],
    start: { title: 'How to Dial In Your Espresso Grinder', url: 'https://clivecoffee.com/blogs/learn/how-to-dial-in-your-espresso-grinder-clive-coffee' },
  },
  {
    id: 'scg',
    name: 'Seattle Coffee Gear',
    url: 'https://www.seattlecoffeegear.com/',
    kind: 'Shop and guides',
    who: 'Seattle espresso shop.',
    why: 'Targets and fixes for home espresso from people who service the machines.',
    topics: ['coffee'],
    local: true,
    start: { title: 'How to Dial In Your Espresso Grind Size', url: 'https://www.seattlecoffeegear.com/blogs/learning-center/how-to-dial-in-espresso-grind-size' },
  },
];

/** The creator a resource's `by` names, if it's in the catalogue. */
const byName = new Map(creators.map((c) => [c.name.toLowerCase(), c]));
const ALIASES: Record<string, string> = {
  'japanese knife imports': 'jki',
  'the pantry, seattle': 'the-pantry',
  'the pantry': 'the-pantry',
  'america’s test kitchen': 'atk',
  'james hoffmann': 'hoffmann',
  'clive coffee': 'clive',
  'seattle coffee gear': 'scg',
  chefsteps: 'chefsteps',
  'jacques pépin foundation': 'pepin',
  'hario usa': 'hoffmann',
};
export function creatorFor(by: string): Creator | undefined {
  const key = by.toLowerCase();
  const id = ALIASES[key];
  return id ? creators.find((c) => c.id === id) : byName.get(key);
}
