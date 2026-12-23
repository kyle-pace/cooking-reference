// Fried rice as a core recipe. Every amount is for four, compared with two published recipes for
// each version (src/data/core-recipes.ts says how the ratio is worked out).
import { i, type CoreRecipe } from './core-types';
import { R, T, wp } from './types';

export const friedRice: CoreRecipe = {
  slug: 'fried-rice',
  name: 'Fried rice',
  summary: 'Four parts cold rice, two parts whatever you have, one part egg.',
  serves: 4,
  prep: 15,
  whole: 4,
  against: 'rice',
  slide: {
    part: 'mix',
    label: 'Parts add-ins to 4 parts rice',
    hint: 'One is a side dish. Two is lunch. Past three, the pan fills up and the rice steams.',
    range: [0.5, 4],
  },
  why: [
    'Rice is the biggest part because it’s the point. Every add-in brings water, and water is what makes fried rice clump.',
    'A pan can only fry so much. For more than four people, cook it twice.',
  ],
  parts: [
    {
      key: 'rice',
      name: 'Rice',
      ratioName: 'cold rice',
      what: 'Cooked and cold. A night in the fridge dries the outside, so the grains stay apart.',
      options: [
        { id: 'jasmine', name: 'Jasmine rice', does: 'Long grains that separate easily. The safest choice.', items: [i('Cooked jasmine rice, cold', 5, 'cup', 800)], step: { lead: 'Fry the rice.', text: 'Turn the heat up, add the rice and press out the lumps. Leave it alone for 30 seconds at a time so it toasts, about 3 minutes in all.' }, min: 4, link: { name: 'How to cook rice', href: `${R}rice/` } },
        { id: 'short', name: 'Short-grain rice', does: 'Softer and a bit sticky. Good with kimchi, and what Japanese cooks use.', items: [i('Cooked short-grain rice, cold', 4.5, 'cup', 800)], step: { lead: 'Fry the rice.', text: 'Turn the heat up, add the rice and break it up with the edge of a spatula. Toss until every grain moves on its own, about 4 minutes.' }, min: 5, link: { name: 'How to cook rice', href: `${R}rice/` } },
        { id: 'brown', name: 'Brown rice', does: 'Chewier, and it hardly ever clumps.', items: [i('Cooked brown rice, cold', 4, 'cup', 800)], step: { lead: 'Fry the rice.', text: 'Turn the heat up, add the rice and toss until it’s hot and starting to toast, about 4 minutes.' }, min: 5 },
      ],
    },
    {
      key: 'mix',
      name: 'Add-ins',
      ratioName: 'add-ins',
      what: 'Cut small, about the size of a pea, and dry. Raw meat cooks first and comes out.',
      options: [
        { id: 'veg', name: 'Onion, carrot and peas', does: 'What’s usually around. Add leftover meat if you have it.', items: [i('Onion, in small dice', 1, 'medium', 150), i('Carrot, in small dice', 1, 'medium', 65), i('Peas, frozen', 1, 'cup', 140)], step: { lead: 'Fry the vegetables.', text: 'Onion and carrot first, until they soften, about 3 minutes. Then the peas for 1.' }, min: 5 },
        { id: 'char-siu-shrimp', name: 'Char siu, shrimp, carrot and peas', does: 'A bit of everything, none of it bigger than a pea.', items: [i('Char siu, in small dice', 5, 'oz', 140), i('Small shrimp, peeled', 4, 'oz', 115), i('Carrot, in small dice', 1, 'medium', 65), i('Peas, frozen', 0.5, 'cup', 70)], step: { lead: 'Cook the shrimp, then the rest.', text: 'Fry the shrimp until they’re pink, about 2 minutes, and take them out. Fry the carrot for 2 minutes, then the peas and char siu for 1.' }, min: 6 },
        { id: 'chicken', name: 'Chicken and onion', does: 'Slice it thin and it’s done in minutes.', items: [i('Boneless chicken thighs, in small pieces', 10, 'oz', 285), i('Onion, in small dice', 1, 'medium', 150)], step: { lead: 'Fry the chicken, then the onion.', text: 'Brown the chicken until it’s cooked through, about 5 minutes, then add the onion for a minute.' }, min: 7 },
        { id: 'shrimp', name: 'Shrimp, onion and scallion', does: 'Sweet and quick. Crab is good here too.', items: [i('Shrimp, peeled', 10, 'oz', 285), i('Onion, in small dice', 0.5, 'medium', 75), i('Scallions, in short pieces', 3, '', 45)], step: { lead: 'Fry the onion and shrimp.', text: 'Onion for 30 seconds, then the shrimp until they’re pink, about 2 minutes. Stir in the scallions.' }, min: 4 },
        { id: 'kimchi', name: 'Kimchi, bacon and onion', does: 'Older, sourer kimchi is better here.', items: [i('Kimchi, chopped', 1.5, 'cup', 300), i('Thick bacon, in small pieces', 6, 'oz', 170), i('Onion, in small dice', 0.5, 'medium', 75)], step: { lead: 'Fry the bacon, then the kimchi.', text: 'Brown the bacon and pour off most of the fat. Add the onion and kimchi and fry until the pan is nearly dry, about 4 minutes.' }, min: 9 },
        { id: 'pork-leek', name: 'Char siu and leek', does: 'Just two things, so you taste the rice.', items: [i('Char siu or thick bacon, in small dice', 10, 'oz', 285), i('Leek or fat scallion, chopped fine', 0.5, 'medium', 45)], step: { lead: 'Fry the pork and leek.', text: 'Fry the pork until its edges brown, about 2 minutes, then the leek for 30 seconds.' }, min: 3 },
        { id: 'tofu', name: 'Tofu, mushrooms and peas', does: 'Dry the tofu well and let it brown.', items: [i('Extra-firm tofu, crumbled', 7, 'oz', 200), i('Mushrooms, chopped', 1.5, 'cup', 110), i('Peas, frozen', 0.5, 'cup', 70)], step: { lead: 'Brown the tofu and mushrooms.', text: 'Leave them alone in the oil until they’re golden, about 6 minutes, then add the peas for 1.' }, min: 8 },
      ],
    },
    {
      key: 'egg',
      name: 'Egg',
      ratioName: 'egg',
      what: 'Either all through the rice or whole on top. Both are right.',
      options: [
        { id: 'scrambled', name: 'Scrambled in', does: 'Soft pieces all the way through.', items: [i('Large eggs, beaten', 4, '', 200), i('Neutral oil', 3, 'tbsp')], step: { lead: 'Scramble the eggs.', text: 'Get a tablespoon of the oil very hot, pour in the eggs and stir until they’re barely set, about 20 seconds. Take them out. The rest of the oil is for the next step.' }, min: 2 },
        { id: 'light', name: 'Two eggs, scrambled in', does: 'Less egg when there’s plenty else going on.', items: [i('Large eggs, beaten', 2, '', 100), i('Neutral oil', 3, 'tbsp')], step: { lead: 'Scramble the eggs.', text: 'Get a tablespoon of the oil very hot, pour in the eggs and stir until they’re barely set, about 15 seconds. Take them out. The rest of the oil is for the next step.' }, min: 2 },
        { id: 'fried', name: 'Fried, on top', does: 'The yolk turns into sauce.', items: [i('Large eggs', 4, '', 200), i('Neutral oil', 3, 'tbsp')], step: { lead: 'Fry the eggs.', text: 'Use a third of the oil and cook them how you like them. Set them aside for the top. The rest of the oil is for the next step.' }, min: 5, link: { name: 'Frying eggs', href: `${T}frying-eggs/` } },
      ],
    },
    {
      key: 'aromatics',
      name: 'Aromatics',
      what: 'A few seconds in hot oil, right before the rice.',
      options: [
        { id: 'scallion', name: 'Scallion and garlic', does: 'Goes with everything.', items: [i('Scallions, white parts, sliced', 3, ''), i('Garlic, minced', 2, 'clove', undefined, 'cloves')], step: { lead: 'Add the scallion and garlic.', text: 'Stir for 20 seconds.' }, min: 1 },
        { id: 'garlic', name: 'A lot of garlic', does: 'Let it go just gold.', items: [i('Garlic, chopped', 6, 'clove', undefined, 'cloves')], step: { lead: 'Add the garlic.', text: 'Stir until it’s starting to turn gold, about 30 seconds.' }, min: 1 },
        { id: 'chile-garlic', name: 'Garlic and red chile', does: 'As hot as you want it.', items: [i('Garlic, chopped', 3, 'clove', undefined, 'cloves'), i('Red chiles, chopped', 2, '')], step: { lead: 'Add the garlic and chile.', text: 'Stir for 20 seconds. The steam will make you cough.' }, min: 1 },
        { id: 'none', name: 'None', does: 'There’s enough going on already.', items: [], min: 0 },
      ],
    },
    {
      key: 'sauce',
      name: 'Seasoning',
      what: 'Just enough to season it. If the rice looks wet, it’s too much.',
      options: [
        { id: 'soy', name: 'Soy sauce and white pepper', does: 'Pour it on the hot pan, not on the rice.', items: [i('Soy sauce', 2, 'tbsp'), i('Salt', 0.5, 'tsp'), i('White pepper', 0.25, 'tsp')], step: { lead: 'Season it.', text: 'Pour the soy sauce around the edge of the pan so it sizzles, add the salt and pepper and toss until the color is even.' }, min: 1 },
        { id: 'salt', name: 'Salt and white pepper', does: 'Pale, clean and easy to get right.', items: [i('Salt', 1.25, 'tsp'), i('White pepper', 0.25, 'tsp')], step: { lead: 'Season it.', text: 'Scatter in the salt and pepper and toss well.' }, min: 1 },
        { id: 'kecap', name: 'Kecap manis and shrimp paste', does: 'Sweet, dark and sticky. It’s what makes it nasi goreng.', items: [i('Kecap manis', 4, 'tbsp'), i('Soy sauce', 1, 'tbsp'), i('Shrimp paste', 2, 'tsp')], step: { lead: 'Season it.', text: 'Fry the shrimp paste in a clear spot for 20 seconds, then add the kecap manis and soy sauce. Toss until the sauce caramelizes on the rice.' }, min: 2 },
        { id: 'gochujang', name: 'Gochujang and kimchi juice', does: 'Hot, sour and red all the way through.', items: [i('Kimchi juice', 0.33, 'cup'), i('Gochujang', 2, 'tbsp'), i('Soy sauce', 1, 'tbsp')], step: { lead: 'Season it.', text: 'Stir in the gochujang, soy sauce and kimchi juice and toss until the rice is evenly red and drying out.' }, min: 2 },
        { id: 'fish-sauce', name: 'Fish sauce, soy sauce and sugar', does: 'Savory and a little sweet. The lime at the table balances it.', items: [i('Fish sauce', 1.5, 'tbsp'), i('Soy sauce', 1.5, 'tbsp'), i('Sugar', 2, 'tsp'), i('White pepper', 0.5, 'tsp')], step: { lead: 'Season it.', text: 'Pour the sauces around the edge of the pan, add the sugar and pepper and toss.' }, min: 1 },
      ],
    },
    {
      key: 'finish',
      name: 'Finish',
      what: 'Something raw, crisp or sour, because the rest is hot and soft.',
      options: [
        { id: 'greens', name: 'Scallion greens', does: 'Raw and sharp.', items: [i('Scallion greens, sliced', 0.5, 'cup')], step: { lead: 'Finish it.', text: 'Turn off the heat and toss in the scallion.' }, min: 1 },
        { id: 'cucumber', name: 'Cucumber, tomato and fried shallots', does: 'Cool and crunchy on the side.', items: [i('Cucumber, sliced', 1, 'small'), i('Tomatoes, in wedges', 2, 'medium'), i('Fried shallots', 0.25, 'cup')], step: { lead: 'Plate it.', text: 'Put the cucumber and tomato beside it and scatter the shallots on top.' }, min: 2 },
        { id: 'lime', name: 'Cucumber, cilantro and lime', does: 'Squeeze the lime on every bite.', items: [i('Cucumber, sliced', 1, 'small'), i('Cilantro, chopped', 0.25, 'cup'), i('Lime, in wedges', 1, '')], step: { lead: 'Plate it.', text: 'Top it with the cilantro and serve the cucumber and lime beside it.' }, min: 2 },
        { id: 'seaweed', name: 'Sesame oil, seaweed and sesame seeds', does: 'Nutty and salty.', items: [i('Toasted sesame oil', 1, 'tbsp'), i('Roasted seaweed, crumbled', 1, 'sheet', undefined, 'sheets'), i('Sesame seeds', 2, 'tsp')], step: { lead: 'Finish it.', text: 'Turn off the heat, stir in the sesame oil and top it with the seaweed and seeds.' }, min: 1 },
        { id: 'ginger', name: 'Red pickled ginger', does: 'Sharp and pink. A little on the side.', items: [i('Red pickled ginger', 2, 'tbsp')], step: { lead: 'Plate it.', text: 'Press it into a bowl, turn it out and put the ginger beside it.' }, min: 1 },
      ],
    },
  ],
  order: ['egg', 'mix', 'aromatics', 'rice', 'sauce', 'finish'],
  first: { lead: 'Break up the rice.', text: 'Use rice that went into the fridge soon after it was cooked, not a pot that sat out. Crumble it with damp hands, and put everything within reach.' },
  last: { lead: 'Put it together.', text: 'Scrambled egg and anything else you took out goes back in for a last toss. Fried eggs go on top. Taste for salt.' },
  sizes: [2, 4],
  goes: {
    kinds: [
      // Chinese home style.
      { rice: ['jasmine', 'brown'], mix: ['veg', 'char-siu-shrimp', 'chicken', 'shrimp', 'pork-leek', 'tofu'], egg: ['scrambled', 'light', 'fried'], aromatics: ['scallion', 'garlic'], sauce: ['soy', 'salt'], finish: ['greens'] },
      // Indonesian.
      { rice: ['jasmine'], mix: ['chicken', 'shrimp', 'tofu', 'veg'], egg: ['fried'], aromatics: ['chile-garlic'], sauce: ['kecap'], finish: ['cucumber'] },
      // Thai.
      { rice: ['jasmine'], mix: ['shrimp', 'chicken', 'tofu'], egg: ['scrambled', 'fried'], aromatics: ['garlic', 'chile-garlic'], sauce: ['fish-sauce'], finish: ['lime'] },
      // Korean.
      { rice: ['short', 'brown'], mix: ['kimchi'], egg: ['fried'], aromatics: ['none', 'scallion'], sauce: ['gochujang'], finish: ['seaweed'] },
      // Japanese.
      { rice: ['short'], mix: ['pork-leek', 'veg', 'shrimp'], egg: ['scrambled'], aromatics: ['none', 'scallion'], sauce: ['soy', 'salt'], finish: ['ginger', 'greens'] },
    ],
    not: [],
  },
  versions: [
    { id: 'simple', name: 'Simple egg fried rice', cuisines: [], picks: { rice: 'jasmine', mix: 'veg', egg: 'scrambled', aromatics: 'scallion', sauce: 'soy', finish: 'greens' }, about: 'The one to learn first.', recipe: { title: 'Egg Fried Rice', by: 'The Woks of Life', url: 'https://thewoksoflife.com/egg-fried-rice/' }, video: { title: 'Late Night Egg Fried Rice', by: 'J. Kenji López-Alt', url: 'https://www.youtube.com/watch?v=0-FLn-A0cnE' } },
    { id: 'yangzhou', name: 'Yangzhou fried rice', dish: 'yangzhou-fried-rice', cuisines: ['huaiyang-cuisine', 'jiangsu-cuisine', 'chinese-cuisine'], picks: { rice: 'jasmine', mix: 'char-siu-shrimp', egg: 'light', aromatics: 'scallion', sauce: 'soy', finish: 'greens' }, about: 'Pork and shrimp together, everything cut to the size of a pea, and half the egg.', recipe: { title: 'Yangzhou Fried Rice', by: 'Made With Lau', url: 'https://www.madewithlau.com/recipes/yangzhou-fried-rice' }, video: { title: 'Yangzhou Fried Rice', by: 'Made With Lau', url: 'https://www.youtube.com/watch?v=CPPj7kDn8kw' } },
    { id: 'nasi-goreng', name: 'Nasi goreng', dish: 'nasi-goreng', cuisines: ['indonesian-cuisine'], picks: { rice: 'jasmine', mix: 'chicken', egg: 'fried', aromatics: 'chile-garlic', sauce: 'kecap', finish: 'cucumber' }, about: 'Sweet soy sauce caramelizes on the rice. The egg moves to the top, with cucumber and tomato beside it.', recipe: { title: 'Nasi Goreng', by: 'The Woks of Life', url: 'https://thewoksoflife.com/nasi-goreng-indonesian-fried-rice/' }, video: { title: 'Nasi Goreng', by: 'RecipeTin Eats', url: 'https://www.youtube.com/watch?v=SG6itbjUCuA' } },
    { id: 'kimchi', name: 'Kimchi fried rice', cuisines: ['korean-cuisine'], picks: { rice: 'short', mix: 'kimchi', egg: 'fried', aromatics: 'none', sauce: 'gochujang', finish: 'seaweed' }, about: 'The kimchi is the vegetable, the sourness and half the seasoning. Stickier rice is fine here.', recipe: { title: 'Kimchi Fried Rice', by: 'Korean Bapsang', url: 'https://www.koreanbapsang.com/kimchi-fried-rice-kimchi-bokkeum-bap/' }, video: { title: 'Late Night Kimchi Fried Rice', by: 'J. Kenji López-Alt', url: 'https://www.youtube.com/watch?v=IRHfbIDn-YU' } },
    { id: 'khao-phat', name: 'Thai fried rice', dish: 'thai-fried-rice', cuisines: ['thai-cuisine'], picks: { rice: 'jasmine', mix: 'shrimp', egg: 'scrambled', aromatics: 'garlic', sauce: 'fish-sauce', finish: 'lime' }, about: 'Fish sauce and a pinch of sugar season it, and the lime at the end matters as much as the salt.', recipe: { title: 'Basic Thai Fried Rice with Leftover Roast', by: 'Hot Thai Kitchen', url: 'https://hot-thai-kitchen.com/leftover-fried-rice/' }, video: { title: 'Thai Fried Rice', by: 'Hot Thai Kitchen', url: 'https://www.youtube.com/watch?v=HWdaqQP5460' } },
    { id: 'chahan', name: 'Chahan', dish: 'chahan-dish', cuisines: ['japanese-cuisine'], picks: { rice: 'short', mix: 'pork-leek', egg: 'scrambled', aromatics: 'none', sauce: 'soy', finish: 'ginger' }, about: 'The ramen shop one. A little pork, plenty of egg and short-grain rice, with pickled ginger on the side.', recipe: { title: 'Chahan', by: 'Sudachi', url: 'https://sudachirecipes.com/japanese-chahan-recipe/' } },
  ],
  cues: ['The grains bounce when you toss them.', 'It smells toasted, not steamed.', 'There’s no sauce at the bottom of the bowl.', 'Some of the rice has gone a bit crisp.'],
  fixes: [
    { problem: 'It’s mushy.', fix: 'The rice was warm or wet. Spread fresh rice on a tray and chill it for half an hour first.' },
    { problem: 'It clumps.', fix: 'Break it up before it goes in the pan, and cook less at a time.' },
    { problem: 'It’s bland.', fix: 'Salt, not more soy sauce. Soy sauce makes it wet.' },
    { problem: 'It sticks.', fix: 'Heat the pan before the oil goes in, and use the full amount of oil.' },
    { problem: 'It’s too salty.', fix: 'More rice or another egg.' },
  ],
  related: [
    { name: 'Rice', note: 'Cook it the day before.', href: `${R}rice/` },
    { name: 'Stir-frying', note: 'The same hot pan and small pieces.', href: `${T}stir-frying/` },
    { name: 'Stir fry', note: 'When there’s no leftover rice.', href: '/core/stir-fry/' },
    { name: 'Frying eggs', note: 'For the one on top.', href: `${T}frying-eggs/` },
  ],
  sources: [wp('Fried rice', 'Q1076874')],
};
