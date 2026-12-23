// Core recipes: a dish worth knowing by heart, taught as a ratio (Kyle, 2026-12-23: a place to find
// core recipes, vary them and see how they change around the world; "id still lean on ratios").
// The ratio is the backbone. The simple recipe is that ratio filled in once, each part can be
// swapped, and a version from another cuisine is one pick for every part. The ratio shown is
// always worked out from the amounts (src/lib/core.ts), so the two can't disagree.
//
// A version names its cuisine, so the cuisine's own page shows it too (coreOf). Amounts are for
// `serves`, compared with several published recipes for each version, in our own words.
import type { CoreItem, Picks, Pairing } from '../lib/core';
import { fits, partsOf, sum } from '../lib/core';
import { R, T, wp, type Source } from './types';

export interface CoreOption {
  id: string;
  /** As it reads in the menu: "Leeks and butter". */
  name: string;
  /** What choosing it does to the dish. */
  does: string;
  items: CoreItem[];
  /** What to do with it, with no amounts in it (they change with the size). None: nothing to do. */
  step?: { lead: string; text: string };
  /** Minutes it adds. */
  min: number;
  link?: { name: string; href: string };
}
export interface CorePart {
  key: string;
  name: string;
  /** What it's called in the ratio's sentence. Only the parts with one count toward the ratio. */
  ratioName?: string;
  what: string;
  options: CoreOption[];
}
export interface CoreVersion {
  id: string;
  name: string;
  /** The dish's page here (/dishes/<slug>/) and the cuisines whose pages show it. */
  dish?: string;
  cuisines: string[];
  picks: Picks;
  /** How it differs from the simple one. */
  about: string;
  recipe: { title: string; by: string; url: string };
  video?: { title: string; by: string; url: string };
}
export interface CoreRecipe {
  slug: string;
  name: string;
  summary: string;
  serves: number;
  /** Minutes of getting ready before the first step. */
  prep: number;
  /** The ratio is counted against this many parts of the part named `against`. */
  whole: number;
  against: string;
  /** The part with the slider. */
  slide: { part: string; label: string; hint: string; range: [number, number] };
  why: string[];
  parts: CorePart[];
  /** Which options go together (src/lib/core.ts). A menu can't leave the page on a mix outside it. */
  goes: Pairing;
  /** The first is the simple one. */
  versions: CoreVersion[];
  cues: string[];
  fixes: { problem: string; fix: string }[];
  related: { name: string; note: string; href: string }[];
  sources: Source[];
}

const i = (name: string, n: number, unit = '', g?: number, many?: string): CoreItem => ({ name, n, unit, g, many });

const soup: CoreRecipe = {
  slug: 'soup',
  name: 'Soup',
  summary: 'Four parts liquid, two parts of what you want to eat, one part onion and its friends.',
  serves: 4,
  prep: 15,
  whole: 4,
  against: 'liquid',
  slide: {
    part: 'filling',
    label: 'Parts filling to 4 parts liquid',
    hint: 'One part is a broth to sip. Two is an everyday bowl. Past three it’s nearly a stew.',
    range: [0.5, 4],
  },
  why: [
    'The liquid carries the flavor, so it’s the biggest part. The base is small, but it’s where a plain pot of water and vegetables starts to taste like soup. The filling is what makes it dinner.',
    'It’s a place to start, not a rule. Miso soup has no base at all, and harira has twice as much. Watch the numbers move when you pick one.',
  ],
  parts: [
    {
      key: 'liquid',
      name: 'Liquid',
      ratioName: 'liquid',
      what: 'Most of what you taste. Good stock needs little help, and water needs a strong base.',
      options: [
        { id: 'stock', name: 'Stock', does: 'The easy choice. Use unsalted if you can, so you decide the salt.', items: [i('Stock, chicken or vegetable', 5, 'cup', 1200)], step: { lead: 'Pour in the stock.', text: 'Bring it to a boil, then turn it down until it only bubbles now and then.' }, min: 5, link: { name: 'How to make stock', href: `${R}stock/` } },
        { id: 'water', name: 'Water', does: 'Cleaner and lighter. Brown the base a little more to make up for it.', items: [i('Water', 5, 'cup', 1200)], step: { lead: 'Pour in the water.', text: 'Bring it to a boil, scrape up anything stuck to the pot, then turn it down to a simmer.' }, min: 5 },
        { id: 'coconut', name: 'Stock and coconut milk', does: 'Rich and a little sweet. It wants something sour at the end.', items: [i('Stock, chicken or vegetable', 3, 'cup', 720), i('Coconut milk, 14 oz can', 1, 'can', 400, 'cans')], step: { lead: 'Pour in the stock, then the coconut milk.', text: 'Bring it just to a simmer. A hard boil can split coconut milk.' }, min: 10 },
        { id: 'dashi', name: 'Dashi', does: 'Savory and very light, from kelp and dried fish. It’s ready in 15 minutes.', items: [i('Dashi', 5, 'cup', 1200)], step: { lead: 'Heat the dashi.', text: 'Bring it to a gentle simmer.' }, min: 5, link: { name: 'How to make dashi', href: `${R}dashi/` } },
      ],
    },
    {
      key: 'filling',
      name: 'Filling',
      ratioName: 'filling',
      what: 'What you’re hungry for. Hard things go in first, quick things last.',
      options: [
        { id: 'veg', name: 'Potatoes and green beans', does: 'The plain version. Swap in any vegetable you have, by weight.', items: [i('Potatoes, in small dice', 2, 'medium', 400), i('Green beans, cut short', 1.5, 'cup', 200)], step: { lead: 'Add the vegetables.', text: 'Simmer until a knife slides through the potato, about 20 minutes.' }, min: 20 },
        { id: 'beans', name: 'White beans and greens', does: 'Filling and quick, since the beans are cooked already.', items: [i('White beans, 15 oz can, drained', 1, 'can', 250, 'cans'), i('Kale or chard, torn up', 1, 'bunch', 250, 'bunches')], step: { lead: 'Add the beans and greens.', text: 'Simmer until the greens are soft, about 10 minutes.' }, min: 10, link: { name: 'Cooking dried beans', href: `${T}cooking-dried-beans/` } },
        { id: 'chicken-mushroom', name: 'Chicken and mushrooms', does: 'Tender meat in a thin broth. Bite-size pieces cook fast.', items: [i('Boneless chicken thighs, in bite-size pieces', 1, 'lb', 450), i('Oyster mushrooms, torn', 3, 'cup', 225)], step: { lead: 'Add the chicken, then the mushrooms.', text: 'Simmer the chicken gently until it reaches 165°F (74°C), about 10 minutes, with the mushrooms in for the last few.' }, min: 10 },
        { id: 'chicken', name: 'Shredded chicken', does: 'The thighs cook whole in the soup and season it on the way.', items: [i('Boneless chicken thighs, whole', 1.25, 'lb', 570)], step: { lead: 'Add the chicken whole.', text: 'Simmer with the lid on until it reaches 165°F (74°C), about 15 minutes. Lift it out, shred it with two forks and put it back.' }, min: 20 },
        { id: 'rice-chicken', name: 'Rice and cooked chicken', does: 'The rice thickens the broth as it cooks. Good for leftovers.', items: [i('White rice', 0.5, 'cup', 100), i('Cooked chicken, shredded', 3, 'cup', 400)], step: { lead: 'Add the rice.', text: 'Simmer with the lid on until it’s tender, about 20 minutes, then stir in the chicken to warm through.' }, min: 25 },
        { id: 'lentils', name: 'Lentils and chickpeas', does: 'Thick and filling. The lentils drink up liquid, so keep some water nearby.', items: [i('Brown or green lentils, rinsed', 0.67, 'cup', 130), i('Chickpeas, 15 oz can, drained', 1, 'can', 250, 'cans')], step: { lead: 'Add the lentils.', text: 'Simmer with the lid on until they’re tender, about 40 minutes. Add the chickpeas for the last 10.' }, min: 40 },
        { id: 'cabbage', name: 'Potatoes and cabbage', does: 'Cheap and sweet. The cabbage melts into the broth.', items: [i('Potatoes, in small dice', 1.5, 'medium', 300), i('Green cabbage, sliced thin', 4, 'cup', 300)], step: { lead: 'Add the potatoes and cabbage.', text: 'Simmer with the lid on until everything is tender, about 30 minutes.' }, min: 30 },
        { id: 'shrimp', name: 'Shrimp and mushrooms', does: 'Quick and sweet. The shrimp go in last, since they toughen fast.', items: [i('Shrimp, peeled', 1, 'lb', 450), i('Oyster mushrooms, torn', 3, 'cup', 225)], step: { lead: 'Add the mushrooms, then the shrimp.', text: 'Simmer the mushrooms until soft, about 5 minutes. Add the shrimp and cook until they’re pink and no longer see-through, 2 or 3 minutes.' }, min: 10 },
        { id: 'tofu-mushroom', name: 'Tofu and mushrooms', does: 'No meat, and it soaks up whatever the broth tastes of.', items: [i('Firm tofu, in cubes', 14, 'oz', 400), i('Oyster mushrooms, torn', 3, 'cup', 225)], step: { lead: 'Add the mushrooms, then the tofu.', text: 'Simmer the mushrooms until soft, about 5 minutes, then warm the tofu through.' }, min: 10 },
        { id: 'black-beans', name: 'Black beans and corn', does: 'Filling, a little sweet, and ready fast.', items: [i('Black beans, 15 oz can, drained', 1, 'can', 250, 'cans'), i('Corn kernels, fresh or frozen', 1.5, 'cup', 220)], step: { lead: 'Add the beans and corn.', text: 'Simmer until they’re hot and taste of the broth, about 10 minutes.' }, min: 10 },
        { id: 'tofu', name: 'Tofu and wakame', does: 'Barely there. It’s a soup to have beside a meal.', items: [i('Silken or soft tofu, in small cubes', 10, 'oz', 285), i('Dried wakame', 1, 'tbsp')], step: { lead: 'Slide in the tofu and wakame.', text: 'Warm them through for 2 or 3 minutes, until the wakame opens up.' }, min: 5 },
      ],
    },
    {
      key: 'base',
      name: 'Base',
      ratioName: 'base',
      what: 'Onion and its friends, cooked soft in fat before the liquid goes in.',
      options: [
        { id: 'classic', name: 'Onion, carrot and celery', does: 'Sweet and familiar. It goes with nearly everything.', items: [i('Onion, chopped', 1, 'medium', 150), i('Carrot, chopped', 1, 'large', 80), i('Celery, chopped', 2, 'stalk', 80, 'stalks'), i('Garlic, minced', 3, 'clove', undefined, 'cloves'), i('Olive oil', 2, 'tbsp')], step: { lead: 'Soften the base.', text: 'Cook the onion, carrot and celery in the oil over medium heat with a pinch of salt until soft, about 10 minutes. Stir in the garlic for the last minute.' }, min: 10, link: { name: 'Sweating vegetables', href: `${T}sweating/` } },
        { id: 'leek', name: 'Leeks and butter', does: 'Gentle and a little sweet. Made for potatoes and cream.', items: [i('Leeks, white and pale green parts, sliced and rinsed', 3, 'medium', 300), i('Butter', 2, 'tbsp')], step: { lead: 'Soften the leeks.', text: 'Cook them in the butter over medium-low heat until they slump, about 10 minutes. Don’t let them brown.' }, min: 10 },
        { id: 'onion-garlic', name: 'Onion, garlic and plenty of oil', does: 'Simple and rich. It stays out of the way of a bright finish.', items: [i('Onion, chopped', 1, 'large', 220), i('Garlic, minced', 3, 'clove', undefined, 'cloves'), i('Olive oil', 3, 'tbsp')], step: { lead: 'Cook the onion slowly.', text: 'Give it 12 to 15 minutes in the oil over medium heat, until soft and just turning gold. Stir in the garlic for the last minute.' }, min: 15 },
        { id: 'harira', name: 'Tomato, ginger and cinnamon', does: 'Warm and a little sharp. The tomato makes it heavier than most bases.', items: [i('Onion, grated', 1, 'large', 220), i('Celery with its leaves, chopped', 2, 'stalk', 80, 'stalks'), i('Tomatoes, grated or blended', 2, 'large', 360), i('Tomato paste', 3, 'tbsp'), i('Ground ginger', 1, 'tsp'), i('Ground cinnamon', 0.5, 'tsp'), i('Turmeric', 0.5, 'tsp'), i('Black pepper', 0.5, 'tsp'), i('Olive oil', 2, 'tbsp')], step: { lead: 'Cook the base down.', text: 'Soften the onion and celery in the oil, about 5 minutes. Stir in the spices and tomato paste for a minute, then the tomatoes, and cook until it thickens, about 5 more.' }, min: 12 },
        { id: 'chile', name: 'Dried chile and tomato', does: 'Deep, red and only a little hot. Frying the purée is what darkens it.', items: [i('Dried guajillo chiles, stems and seeds out', 3, ''), i('Ripe tomatoes', 1, 'lb', 450), i('White onion, chopped', 0.5, 'cup', 70), i('Garlic', 1, 'clove', undefined, 'cloves'), i('Neutral oil', 2, 'tbsp')], step: { lead: 'Make the chile base.', text: 'Toast the chiles in a dry pan, about a minute a side. Simmer them with the tomatoes and garlic in water to cover until soft, about 15 minutes, then drain and blend smooth with the onion. Fry the purée in the oil, stirring, until thick and dark, about 12 minutes.' }, min: 30 },
        { id: 'beet', name: 'Beets, onion and carrot', does: 'Earthy, sweet and very pink. It needs vinegar at the end.', items: [i('Beets, peeled, in matchsticks', 2, 'medium', 300), i('Onion, chopped', 1, 'medium', 150), i('Carrot, grated', 1, 'medium', 60), i('Tomato paste', 3, 'tbsp'), i('Neutral oil', 2, 'tbsp')], step: { lead: 'Soften the base.', text: 'Cook the onion and carrot in the oil for 5 minutes. Add the beets and tomato paste and cook 5 more, stirring.' }, min: 10 },
        { id: 'lemongrass', name: 'Lemongrass, galangal and lime leaf', does: 'All scent. Nothing is fried and nobody eats it, so it adds no parts to the ratio.', items: [i('Lemongrass, bottom half, bruised', 1, 'stalk', undefined, 'stalks'), i('Galangal, sliced thin', 10, 'slices'), i('Makrut lime leaves, torn', 4, 'leaves'), i('Thai chilies, bruised', 2, '')], step: { lead: 'Put the aromatics in a dry pot.', text: 'Lemongrass, galangal, lime leaves and chilies all go in now and steep while the soup cooks. Tell people to leave them in the bowl.' }, min: 0 },
        { id: 'none', name: 'Nothing', does: 'The liquid has to be good enough by itself.', items: [], min: 0 },
      ],
    },
    {
      key: 'body',
      name: 'Thickener',
      what: 'How it feels in your mouth. Skip it and you have a clear soup.',
      options: [
        { id: 'mash', name: 'Mash some of it', does: 'Thicker without adding anything.', items: [], step: { lead: 'Mash a little.', text: 'Press some of the filling against the side of the pot with a spoon and stir it back in.' }, min: 1 },
        { id: 'none', name: 'Leave it thin', does: 'A clear broth with things in it.', items: [], min: 0 },
        { id: 'blend', name: 'Blend it smooth', does: 'Silky, and it hides odd-shaped vegetables.', items: [], step: { lead: 'Blend it.', text: 'Lift out any meat and whole herbs first. Blend with a stick blender, or in batches in a blender with the lid vented.' }, min: 5 },
        { id: 'cream', name: 'Cream', does: 'Rounds everything off. It mutes salt and acid, so taste again.', items: [i('Heavy cream', 0.5, 'cup')], step: { lead: 'Stir in the cream.', text: 'Warm it through over low heat without letting it boil.' }, min: 2 },
        { id: 'egg-lemon', name: 'Egg and lemon', does: 'Creamy with no cream in it, and sour in a good way.', items: [i('Eggs', 3, ''), i('Lemon juice', 0.25, 'cup')], step: { lead: 'Add the egg and lemon off the heat.', text: 'Whisk them together in a bowl. Whisk in a couple of ladles of hot soup, slowly, so the egg warms without scrambling. Pour it back into the pot, stirring, and warm it over low heat to 160°F (71°C). Don’t let it boil.' }, min: 8 },
        { id: 'flour', name: 'Flour and water', does: 'Velvety and thick enough to coat a spoon.', items: [i('Flour', 0.25, 'cup'), i('Cold water', 0.5, 'cup')], step: { lead: 'Thicken it.', text: 'Whisk the flour into the cold water until smooth. Stir it into the soup a bit at a time, stopping when you like it, and simmer 5 to 10 minutes to cook the flour.' }, min: 10 },
        { id: 'tortilla', name: 'Fried tortilla strips', does: 'Crisp on top, then soft. They thicken the bowl, not the pot.', items: [i('Corn tortillas, cut in strips', 8, ''), i('Oil for frying', 0.5, 'cup')], step: { lead: 'Crisp the tortillas.', text: 'Fry the strips in hot oil until golden, drain them, and put a handful in each bowl just before you eat.' }, min: 10 },
      ],
    },
    {
      key: 'finish',
      name: 'Finish',
      what: 'Something sour, something fresh and the last of the salt, right at the end.',
      options: [
        { id: 'lemon', name: 'Lemon and parsley', does: 'Wakes up almost any soup.', items: [i('Lemon juice', 1, 'tbsp'), i('Parsley, chopped', 0.25, 'cup'), i('Salt, to start', 0.5, 'tsp')], step: { lead: 'Finish it.', text: 'Off the heat, stir in the lemon, parsley and salt.' }, min: 2 },
        { id: 'parmesan', name: 'Parmesan and olive oil', does: 'Salty and rich. Good on beans.', items: [i('Parmesan, grated', 0.5, 'cup'), i('Olive oil, to drizzle', 1, 'tbsp'), i('Salt, to start', 0.25, 'tsp')], step: { lead: 'Finish it.', text: 'Season the pot lightly, since the cheese is salty, then top each bowl.' }, min: 2 },
        { id: 'dill', name: 'Dill and black pepper', does: 'Fresh and grassy.', items: [i('Dill, chopped', 0.25, 'cup'), i('Black pepper', 0.5, 'tsp'), i('Salt, to start', 0.5, 'tsp')], step: { lead: 'Finish it.', text: 'Stir in the salt and pepper and top with the dill.' }, min: 2 },
        { id: 'thai', name: 'Fish sauce, lime and cilantro', does: 'Salty, sour and a little sweet. The fish sauce is the salt.', items: [i('Fish sauce', 2, 'tbsp'), i('Lime juice', 3, 'tbsp'), i('Sugar', 1, 'tsp'), i('Cilantro, chopped', 0.25, 'cup')], step: { lead: 'Finish it off the heat.', text: 'Stir in the fish sauce and sugar, then the lime. Top with the cilantro.' }, min: 2 },
        { id: 'lime', name: 'Lime and cilantro', does: 'Sharp and fresh. It cuts through anything rich.', items: [i('Lime juice', 2, 'tbsp'), i('Cilantro, chopped', 0.25, 'cup'), i('Salt, to start', 0.5, 'tsp')], step: { lead: 'Finish it.', text: 'Off the heat, stir in the lime and salt. Top with the cilantro.' }, min: 2 },
        { id: 'moroccan', name: 'Lemon, parsley and cilantro', does: 'A lot of herbs, stirred in rather than sprinkled.', items: [i('Parsley, chopped', 0.5, 'cup'), i('Cilantro, chopped', 0.5, 'cup'), i('Lemon juice', 2, 'tbsp'), i('Salt, to start', 1, 'tsp')], step: { lead: 'Finish it.', text: 'Stir in the herbs, salt and lemon, and put more lemon on the table.' }, min: 2 },
        { id: 'miso', name: 'Miso and scallion', does: 'The miso is the salt and most of the flavor. Boiling dulls it.', items: [i('Miso, white or yellow', 4, 'tbsp'), i('Scallion, sliced thin', 1, '')], step: { lead: 'Turn off the heat and add the miso.', text: 'Thin it with a ladle of the broth first so it doesn’t clump, then stir it in. Top with the scallion.' }, min: 2 },
        { id: 'mexican', name: 'Avocado, queso fresco and lime', does: 'Cool, creamy and sour against a dark broth.', items: [i('Avocado, diced', 1, ''), i('Queso fresco, diced', 5, 'oz'), i('Mexican crema or sour cream', 0.33, 'cup'), i('Lime, in wedges', 1, ''), i('Salt, to start', 0.5, 'tsp')], step: { lead: 'Finish it in the bowl.', text: 'Salt the pot, then let everyone add avocado, cheese, crema and lime.' }, min: 3 },
        { id: 'sour-cream', name: 'Vinegar, dill and sour cream', does: 'The vinegar keeps it bright and stops it tasting only sweet.', items: [i('White vinegar', 1, 'tbsp'), i('Garlic, minced', 2, 'clove', undefined, 'cloves'), i('Dill, chopped', 0.25, 'cup'), i('Sour cream, for the bowls', 0.25, 'cup'), i('Salt, to start', 1, 'tsp')], step: { lead: 'Finish it.', text: 'Stir in the vinegar, garlic and salt and simmer 5 more minutes. Top each bowl with dill and sour cream.' }, min: 5 },
      ],
    },
  ],
  goes: {
    // Read each kind as "any of these with any of those": every mix inside one has to be a soup
    // you'd want to eat. An option can be in several.
    kinds: [
      // The everyday pot: onion and friends, then nearly anything.
      { liquid: ['stock', 'water'], filling: ['veg', 'beans', 'chicken-mushroom', 'chicken', 'rice-chicken', 'lentils', 'cabbage'], base: ['classic', 'leek', 'onion-garlic'], body: ['mash', 'none', 'blend', 'flour'], finish: ['lemon', 'parmesan', 'dill'] },
      // The same with cream. No lentils: they're heavy enough.
      { liquid: ['stock', 'water'], filling: ['veg', 'beans', 'chicken-mushroom', 'chicken', 'rice-chicken', 'cabbage'], base: ['classic', 'leek', 'onion-garlic'], body: ['cream'], finish: ['lemon', 'parmesan', 'dill'] },
      // Coconut milk on an ordinary base, sharpened with lime. It's already the creamy part.
      { liquid: ['coconut'], filling: ['veg', 'lentils', 'chicken-mushroom', 'chicken'], base: ['classic', 'onion-garlic'], body: ['mash', 'none', 'blend'], finish: ['lime'] },
      // Thai: steeped aromatics, thin, salty and sour.
      { liquid: ['coconut', 'stock'], filling: ['chicken-mushroom', 'chicken', 'shrimp', 'tofu-mushroom'], base: ['lemongrass'], body: ['none'], finish: ['thai', 'lime'] },
      // Japanese: dashi and miso, and nothing that would cover them.
      { liquid: ['dashi'], filling: ['tofu', 'veg', 'cabbage'], base: ['none'], body: ['none'], finish: ['miso'] },
      // Moroccan: tomato and warm spices.
      { liquid: ['stock', 'water'], filling: ['lentils', 'veg', 'beans', 'chicken'], base: ['harira'], body: ['flour', 'none', 'mash', 'blend'], finish: ['moroccan', 'lemon'] },
      // Mexican: fried chile purée.
      { liquid: ['stock'], filling: ['chicken', 'rice-chicken', 'black-beans'], base: ['chile'], body: ['tortilla', 'none'], finish: ['mexican', 'lime'] },
      // Greek: egg and lemon need a mild soup under them.
      { liquid: ['stock'], filling: ['rice-chicken', 'chicken'], base: ['onion-garlic', 'classic', 'leek'], body: ['egg-lemon'], finish: ['dill'] },
      // Ukrainian: beets, which need the vinegar.
      { liquid: ['stock', 'water'], filling: ['cabbage', 'veg', 'beans'], base: ['beet'], body: ['none', 'mash', 'blend'], finish: ['sour-cream'] },
    ],
    // Mashing and blending want vegetables or beans, not pieces of meat.
    not: ['mash', 'blend'].flatMap((body) => ['chicken-mushroom', 'chicken', 'rice-chicken'].map((filling) => ({ body, filling }))),
  },
  versions: [
    { id: 'simple', name: 'Simple vegetable soup', cuisines: [], picks: { liquid: 'stock', filling: 'veg', base: 'classic', body: 'mash', finish: 'lemon' }, about: 'The one to learn first.', recipe: { title: 'Vegetable Soup', by: 'Preppy Kitchen', url: 'https://preppykitchen.com/vegetable-soup/' }, video: { title: 'Easy Vegetable Soup', by: 'Preppy Kitchen', url: 'https://www.youtube.com/watch?v=SE-DptWxDKw' } },
    { id: 'tom-kha', name: 'Tom kha', dish: 'tom-kha-kai', cuisines: ['thai-cuisine'], picks: { liquid: 'coconut', filling: 'chicken-mushroom', base: 'lemongrass', body: 'none', finish: 'thai' }, about: 'There’s no fried base. The aromatics steep in the pot, coconut milk does the thickening, and lime and fish sauce go in at the end.', recipe: { title: 'Authentic Tom Kha Gai', by: 'Hot Thai Kitchen', url: 'https://hot-thai-kitchen.com/tom-ka-gai/' }, video: { title: 'Authentic Tom Kha Gai', by: 'Hot Thai Kitchen', url: 'https://www.youtube.com/watch?v=9RNxC6w7ERg' } },
    { id: 'harira', name: 'Harira', dish: 'harira', cuisines: ['moroccan-cuisine'], picks: { liquid: 'stock', filling: 'lentils', base: 'harira', body: 'flour', finish: 'moroccan' }, about: 'The base doubles, with tomato and warm spices in it. Lentils and a little flour make it thick. This one has no meat, though lamb is common.', recipe: { title: 'Moroccan Harira Recipe', by: 'Taste of Maroc', url: 'https://tasteofmaroc.com/moroccan-harira-soup-recipe/' }, video: { title: 'The Best Moroccan Soup: Harira', by: 'Dimitra’s Dishes', url: 'https://www.youtube.com/watch?v=l5YO90dI5Jc' } },
    { id: 'miso', name: 'Miso soup', dish: 'miso-soup', cuisines: ['japanese-cuisine'], picks: { liquid: 'dashi', filling: 'tofu', base: 'none', body: 'none', finish: 'miso' }, about: 'Nearly all liquid. With no base to help, the dashi has to be good, and the miso goes in after the heat is off.', recipe: { title: 'Traditional Miso Soup', by: 'Sudachi', url: 'https://sudachirecipes.com/homemade-miso-soup/' }, video: { title: 'Miso Soup, Kenji’s Cooking Show', by: 'J. Kenji López-Alt', url: 'https://www.youtube.com/watch?v=U_Y9BUP3VVI' } },
    { id: 'tortilla', name: 'Tortilla soup', dish: 'tortilla-soup', cuisines: ['mexican-cuisine'], picks: { liquid: 'stock', filling: 'chicken', base: 'chile', body: 'tortilla', finish: 'mexican' }, about: 'The base is blended, then fried until it darkens. The crisp part and the creamy part wait for the bowl.', recipe: { title: 'Tortilla Soup', by: 'Pati Jinich', url: 'https://patijinich.com/tortilla-soup/' }, video: { title: 'How to Make Tortilla Soup', by: 'Pati Jinich', url: 'https://www.youtube.com/watch?v=Tx8cBXAouf4' } },
    { id: 'avgolemono', name: 'Avgolemono', dish: 'avgolemono', cuisines: ['greek-cuisine'], picks: { liquid: 'stock', filling: 'rice-chicken', base: 'onion-garlic', body: 'egg-lemon', finish: 'dill' }, about: 'A plain chicken and rice soup until the end, when egg and lemon turn it creamy.', recipe: { title: 'Avgolemono', by: 'Preppy Kitchen', url: 'https://preppykitchen.com/avgolemono/' }, video: { title: 'Avgolemono Soup', by: 'Preppy Kitchen', url: 'https://www.youtube.com/watch?v=YZd3rLWFLoU' } },
    { id: 'borscht', name: 'Borscht', dish: 'borscht', cuisines: ['ukrainian-cuisine'], picks: { liquid: 'stock', filling: 'cabbage', base: 'beet', body: 'none', finish: 'sour-cream' }, about: 'Beets make the base heavy and sweet, so it leans on vinegar and sour cream. Beef is common, and this one leaves it out.', recipe: { title: 'Traditional Ukrainian Borscht', by: 'Hilda’s Kitchen Blog', url: 'https://hildaskitchenblog.com/recipe/traditional-ukrainian-borscht-recipe/' } },
  ],
  cues: ['The base is soft and smells sweet before any liquid goes in.', 'A bubble breaks now and then. It isn’t boiling hard.', 'A knife slides through the biggest piece.', 'You want a second spoonful.'],
  fixes: [
    { problem: 'It tastes flat.', fix: 'Add something sour first, a teaspoon of lemon or vinegar at a time. Then salt, if it still needs it.' },
    { problem: 'It’s too salty.', fix: 'Add unsalted liquid, and more filling to keep the ratio.' },
    { problem: 'It’s too thin.', fix: 'That’s too many parts liquid. Simmer it with the lid off, or mash some of the filling into it.' },
    { problem: 'It’s too thick.', fix: 'Thin it with stock or water, then taste for salt again.' },
    { problem: 'The vegetables went to mush.', fix: 'Blend it and call it a smooth soup. Next time add the quick ones later.' },
    { problem: 'It’s greasy.', fix: 'Chill it. The fat sets on top and lifts off.' },
  ],
  related: [
    { name: 'Stock', note: 'Two parts water to one part bones.', href: `${R}stock/` },
    { name: 'Boiling and simmering', note: 'What a simmer looks like, and why soup wants one.', href: `${T}boiling-and-simmering/` },
    { name: 'Stewing', note: 'Where soup goes when you keep adding filling.', href: `${T}stewing/` },
    { name: 'Making a roux', note: 'Another way to thicken a pot.', href: `${T}making-a-roux/` },
  ],
  sources: [wp('Soup')],
};

export const coreRecipes: CoreRecipe[] = [soup];
export const CORE = '/core/';
/** A core recipe's page, opened on one of its versions when one is named. */
export const coreHref = (r: Pick<CoreRecipe, 'slug'>, v?: Pick<CoreVersion, 'id'>) => `${CORE}${r.slug}/${v ? `?as=${v.id}` : ''}`;

const optionOf = (r: CoreRecipe, v: CoreVersion, key: string) => r.parts.find((p) => p.key === key)!.options.find((o) => o.id === v.picks[key])!;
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
  for (const p of r.parts) if (new Set(p.options.map((o) => o.id)).size !== p.options.length) say(`${p.key} has two options with the same id`);
  for (const v of r.versions) for (const p of r.parts) if (!p.options.some((o) => o.id === v.picks[p.key])) say(`${v.id} picks a ${p.key} that doesn't exist (${v.picks[p.key]})`);
  const real = (key: string, id: string) => r.parts.find((p) => p.key === key)?.options.some((o) => o.id === id);
  for (const k of r.goes.kinds) for (const p of r.parts) if (!k[p.key]?.length) say(`a kind of ${r.slug} says nothing about ${p.key}`);
  for (const [key, id] of [...r.goes.kinds.flatMap((k) => Object.entries(k).flatMap(([key, ids]) => ids.map((id) => [key, id]))), ...r.goes.not.flatMap((n) => Object.entries(n))]) if (!real(key, id)) say(`goes names a ${key} that doesn't exist (${id})`);
  for (const p of r.parts) for (const o of p.options) if (!r.goes.kinds.some((k) => k[p.key].includes(o.id))) say(`${o.id} (${p.key}) goes with nothing`);
  for (const v of r.versions) if (!fits(r.goes, v.picks)) say(`${v.id} is a mix that goes doesn't allow`);
  for (const o of r.parts.find((p) => p.key === r.against)!.options) if (!sum(o.items)) say(`${o.id} needs a weight: the ratio is counted against it`);
}
