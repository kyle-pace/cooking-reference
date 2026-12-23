// Stir fry as a core recipe. Every amount is for four with rice, compared with two published
// recipes for each version (src/data/core-recipes.ts says how the ratio is worked out).
import { i, type CoreRecipe } from './core-types';
import { R, T, wp } from './types';

export const stirFry: CoreRecipe = {
  slug: 'stir-fry',
  name: 'Stir fry',
  summary: 'Three parts vegetables, two parts meat or tofu, half a part sauce, over rice.',
  serves: 4,
  prep: 20,
  whole: 2,
  against: 'protein',
  slide: {
    part: 'veg',
    label: 'Parts vegetables to 2 parts meat or tofu',
    hint: 'Under one is meat with something sharp in it, to eat with a lot of rice. Three is a whole dinner. Past four, cook the vegetables in batches.',
    range: [0.5, 6],
  },
  why: [
    'The sauce is the smallest part because it only has to coat things. With more than that the pan cools down, and dinner simmers when it should fry.',
    'The vegetables move the most. Basil stir fry is nearly all meat, and a Japanese one is nearly all cabbage and sprouts.',
  ],
  parts: [
    {
      key: 'veg',
      name: 'Vegetables',
      ratioName: 'vegetables',
      what: 'Cut to one size, so they’re done at once. Hard ones go in first, leaves last.',
      options: [
        { id: 'mix', name: 'Broccoli, pepper and carrot', does: 'Sweet and crunchy. Swap in any firm vegetable, by weight.', items: [i('Broccoli, in small florets', 5, 'cup', 350), i('Red bell pepper, in strips', 1, 'large', 170), i('Carrots, sliced thin', 2, 'medium', 130)], step: { lead: 'Fry the vegetables.', text: 'Start with the broccoli, the carrots and a splash of water. Cover for 2 minutes, then uncover, add the pepper and toss for 2 more.' }, min: 5 },
        { id: 'broccoli', name: 'Broccoli', does: 'The florets hold on to sauce better than anything else here.', items: [i('Broccoli, in small florets', 6.5, 'cup', 450)], step: { lead: 'Fry the broccoli.', text: 'Toss it for a minute, add a splash of water and cover until it’s bright green and just tender, about 2 minutes.' }, min: 4 },
        { id: 'bok-choy', name: 'Bok choy and mushrooms', does: 'Juicy stems and savory mushrooms. Let the water cook off before the sauce goes in.', items: [i('Bok choy, stems and leaves apart', 1, 'lb', 450), i('Shiitake mushrooms, sliced', 2, 'cup', 150)], step: { lead: 'Fry the mushrooms, then the bok choy.', text: 'Give the mushrooms 2 minutes to brown. Add the stems for 2 minutes and the leaves for the last 30 seconds.' }, min: 5 },
        { id: 'green-beans', name: 'Green beans', does: 'Snappy, and better with a few blistered spots.', items: [i('Green beans, trimmed and halved', 1, 'lb', 450)], step: { lead: 'Blister the green beans.', text: 'Fry them, leaving them alone for half a minute at a time, until they wrinkle and brown in places, about 6 minutes.' }, min: 7 },
        { id: 'cabbage', name: 'Cabbage, bean sprouts and carrot', does: 'Light and cheap, and it’s mostly vegetables. Keep it moving so it doesn’t go wet.', items: [i('Green cabbage, in bite-size pieces', 4, 'cup', 300), i('Bean sprouts', 2, 'cup', 200), i('Carrot, in matchsticks', 1, 'medium', 60), i('Onion, sliced thin', 0.5, 'medium', 75)], step: { lead: 'Fry the vegetables in order.', text: 'Carrot and onion for a minute, cabbage for 2, then the bean sprouts for 30 seconds. They should still crunch.' }, min: 5 },
        { id: 'scallion-peanut', name: 'Scallions and roasted peanuts', does: 'Hardly a vegetable dish. It’s there for bite and crunch.', items: [i('Scallions, white parts, in short pieces', 6, '', 90), i('Roasted peanuts, unsalted', 0.75, 'cup', 110)], step: { lead: 'Fry the scallions.', text: 'Toss them for 30 seconds, until they smell sweet, then add the peanuts.' }, min: 1 },
        { id: 'onion-chile', name: 'Onion and mild red chile', does: 'Just enough to sweeten the meat.', items: [i('Onion, in small dice', 0.5, 'medium', 75), i('Mild red chile or bell pepper, chopped', 0.5, 'cup', 75)], step: { lead: 'Fry the onion and mild chile.', text: 'Toss them for about a minute, so they soften but keep some bite.' }, min: 1 },
        { id: 'onion-tomato', name: 'Red onion and tomato', does: 'The tomato gives up its juice and becomes half the sauce.', items: [i('Red onion, in thick wedges', 1, 'large', 220), i('Tomatoes, in wedges, seeds out', 2, 'medium', 250)], step: { lead: 'Fry the onion, then the tomato.', text: 'Char the onion for 2 minutes. Add the tomato for 30 seconds, and stop while it still holds its shape.' }, min: 3 },
        { id: 'onion-scallion', name: 'Onion and scallions', does: 'Soft and sweet against a hot sauce.', items: [i('Onion, sliced', 1, 'medium', 150), i('Scallions, in 2-inch pieces', 3, '', 45)], step: { lead: 'Fry the onion.', text: 'Cook it until the edges brown, about 2 minutes, then toss in the scallions.' }, min: 3 },
      ],
    },
    {
      key: 'protein',
      name: 'Meat or tofu',
      ratioName: 'meat or tofu',
      what: 'Thin, dry on the outside and in one layer, so it browns. It comes out and goes back in at the end.',
      options: [
        { id: 'chicken', name: 'Chicken', does: 'Mild, and it takes any sauce. Thighs forgive you more than breast.', items: [i('Boneless chicken thighs or breast, in thin strips', 1, 'lb', 450), i('Cornstarch', 2, 'tsp'), i('Soy sauce', 1, 'tbsp'), i('Neutral oil', 2, 'tbsp')], step: { lead: 'Brown the chicken.', text: 'Toss it with the cornstarch and soy sauce. Fry it in hot oil in one layer until it’s browned and reaches 165°F (74°C), about 5 minutes. Take it out.' }, min: 6, link: { name: 'Velveting', href: `${T}velveting/` } },
        { id: 'beef', name: 'Beef', does: 'Slice it across the grain or it’s chewy. Half an hour in the freezer makes that easier.', items: [i('Flank or sirloin steak, sliced thin', 1, 'lb', 450), i('Cornstarch', 1, 'tbsp'), i('Soy sauce', 1, 'tbsp'), i('Neutral oil', 2, 'tbsp')], step: { lead: 'Sear the beef.', text: 'Toss it with the cornstarch and soy sauce. Sear it in very hot oil, about 45 seconds a side, in two batches if it’s crowded. Take it out.' }, min: 5 },
        { id: 'pork', name: 'Pork shoulder', does: 'Sweet and a little fatty. It likes a strong sauce.', items: [i('Pork shoulder, sliced thin', 1, 'lb', 450), i('Neutral oil', 1, 'tbsp')], step: { lead: 'Brown the pork.', text: 'Fry it in hot oil in one layer until it’s cooked through and dark at the edges, about 5 minutes. Take it out.' }, min: 6 },
        { id: 'ground-pork', name: 'Ground pork', does: 'Quick, and it picks up sauce in every crumb. Ground chicken works the same way.', items: [i('Ground pork', 1, 'lb', 450), i('Neutral oil', 1, 'tbsp')], step: { lead: 'Brown the pork.', text: 'Break it up in hot oil, then leave it alone to brown until it reaches 160°F (71°C), about 5 minutes. Take it out.' }, min: 6 },
        { id: 'pork-belly', name: 'A little pork belly', does: 'Half the usual meat. It’s there to season the vegetables with its fat.', items: [i('Pork belly, sliced very thin', 8, 'oz', 225), i('Neutral oil', 1, 'tsp')], step: { lead: 'Crisp the pork belly.', text: 'Fry it in one layer until it’s golden and cooked through, about 3 minutes. Take it out and leave the fat.' }, min: 4 },
        { id: 'shrimp', name: 'Shrimp', does: 'Done in 3 minutes. Dry them well or they steam.', items: [i('Shrimp, peeled and patted dry', 1, 'lb', 450), i('Neutral oil', 2, 'tbsp')], step: { lead: 'Sear the shrimp.', text: 'Fry them in hot oil until they’re pink and no longer see-through, about 90 seconds a side. Take them out.' }, min: 4 },
        { id: 'tofu', name: 'Tofu', does: 'Crisp outside, soft inside, if you let it sit still.', items: [i('Extra-firm tofu, in cubes, pressed dry', 14, 'oz', 400), i('Cornstarch', 2, 'tbsp'), i('Neutral oil', 3, 'tbsp')], step: { lead: 'Crisp the tofu.', text: 'Toss it in the cornstarch and fry it in the oil, turning now and then, until golden, about 8 minutes. Take it out.' }, min: 9 },
      ],
    },
    {
      key: 'sauce',
      name: 'Sauce',
      ratioName: 'sauce',
      what: 'Salty, a little sweet, sometimes sour. Mix it before you turn on the heat.',
      options: [
        { id: 'oyster', name: 'Soy and oyster sauce', does: 'The one to know by heart. Salty, savory and good on everything here.', items: [i('Soy sauce', 2, 'tbsp', 36), i('Oyster sauce', 1, 'tbsp', 18), i('Shaoxing wine or dry sherry', 1, 'tbsp', 15), i('Water or stock', 0.25, 'cup', 60), i('Sugar', 1, 'tsp'), i('Cornstarch', 1, 'tsp')], step: { lead: 'Sauce it.', text: 'Put the meat or tofu back. Stir the sauce, pour it down the side of the pan and toss until it’s glossy and clings, about a minute.' }, min: 2, link: { name: 'How cornstarch thickens', href: `${R}cornstarch-slurry/` } },
        { id: 'brown', name: 'Brown sauce', does: 'More of it, and thicker. This is the takeout one.', items: [i('Beef or chicken stock', 0.5, 'cup', 120), i('Soy sauce', 3, 'tbsp', 54), i('Shaoxing wine or dry sherry', 2, 'tbsp', 30), i('Brown sugar', 2, 'tsp'), i('Cornstarch', 1, 'tbsp')], step: { lead: 'Sauce it.', text: 'Put the meat or tofu back. Stir the sauce, pour it in and let it bubble until it’s thick enough to coat a spoon, about a minute.' }, min: 2 },
        { id: 'kung-pao', name: 'Soy, black vinegar and sugar', does: 'Sour, sweet and salty at once.', items: [i('Soy sauce', 2, 'tbsp', 36), i('Chinkiang vinegar', 2, 'tbsp', 30), i('Water', 3, 'tbsp', 45), i('Sugar', 1, 'tbsp', 13), i('Cornstarch', 1, 'tsp')], step: { lead: 'Sauce it.', text: 'Put the meat or tofu back. Stir the sauce, pour it in and toss until it turns shiny, about 30 seconds.' }, min: 1 },
        { id: 'thai', name: 'Oyster sauce, soy and fish sauce', does: 'Dark and very savory. There’s no starch in it, so it soaks in.', items: [i('Oyster sauce', 1.5, 'tbsp', 27), i('Soy sauce', 1.5, 'tbsp', 27), i('Fish sauce', 1, 'tbsp', 18), i('Water', 3, 'tbsp', 45), i('Sugar', 2, 'tsp')], step: { lead: 'Sauce it.', text: 'Put the meat or tofu back, pour in the sauce and toss over high heat until it’s nearly dry, about a minute.' }, min: 1 },
        { id: 'lomo', name: 'Soy, vinegar and stock', does: 'Sharp and thin on purpose, for the rice and fries to soak up.', items: [i('Soy sauce', 3, 'tbsp', 54), i('Red wine vinegar', 2, 'tbsp', 30), i('Beef stock', 0.25, 'cup', 60)], step: { lead: 'Sauce it.', text: 'Put the meat back. Pour the vinegar and soy sauce down the side of the pan so they sizzle, then the stock, and toss for a minute.' }, min: 1 },
        { id: 'gochujang', name: 'Gochujang and apple', does: 'Sweet, hot and thick. It burns easily, so keep it moving.', items: [i('Gochujang', 3, 'tbsp', 57), i('Soy sauce', 1.5, 'tbsp', 27), i('Mirin', 1.5, 'tbsp', 22), i('Apple, grated', 2, 'tbsp', 30), i('Sugar', 1, 'tbsp', 13), i('Gochugaru', 1, 'tbsp')], step: { lead: 'Sauce it.', text: 'Put the meat or tofu back, add the sauce and toss until it darkens and sticks, about 2 minutes.' }, min: 2 },
        { id: 'light', name: 'Light stock and oyster sauce', does: 'Pale and gentle, so you taste the vegetables.', items: [i('Chicken or vegetable stock', 0.5, 'cup', 120), i('Oyster sauce', 1, 'tbsp', 18), i('Soy sauce', 2, 'tsp', 12), i('Cornstarch', 1, 'tbsp'), i('Salt', 0.5, 'tsp')], step: { lead: 'Sauce it.', text: 'Put the meat back. Stir the sauce, pour it in and toss until it goes clear and glossy, about a minute.' }, min: 1 },
      ],
    },
    {
      key: 'aromatics',
      name: 'Aromatics',
      what: 'The smell of the dish. They burn in seconds, so they go in once the pan is busy.',
      options: [
        { id: 'ginger-garlic', name: 'Ginger and garlic', does: 'Warm and familiar.', items: [i('Garlic, minced', 3, 'clove', undefined, 'cloves'), i('Ginger, minced', 1, 'tbsp')], step: { lead: 'Add the ginger and garlic.', text: 'Clear a space in the middle, add a little oil and fry them there for 20 seconds before you toss it all together.' }, min: 1 },
        { id: 'garlic', name: 'Just garlic', does: 'Stays out of the way.', items: [i('Garlic, minced', 4, 'clove', undefined, 'cloves')], step: { lead: 'Add the garlic.', text: 'Clear a space in the middle, add a little oil and fry it there for 20 seconds, then toss.' }, min: 1 },
        { id: 'sichuan', name: 'Dried chile and Sichuan pepper', does: 'Smoky, hot and a bit numbing. The chiles are for the oil, so you don’t have to eat them.', items: [i('Dried red chiles, snipped, seeds out', 8, ''), i('Sichuan peppercorns, ground', 0.5, 'tsp'), i('Garlic, sliced', 3, 'clove', undefined, 'cloves'), i('Ginger, minced', 2, 'tsp')], step: { lead: 'Add the chiles.', text: 'Turn the heat down. Clear a space, add a little oil and fry the chiles and Sichuan pepper until the chiles darken, about 30 seconds. Add the garlic and ginger and toss.' }, min: 1 },
        { id: 'thai-chile', name: 'Garlic and Thai chilies, pounded', does: 'Loud. Use fewer chilies for less heat, but keep the garlic.', items: [i('Garlic', 6, 'clove', undefined, 'cloves'), i('Thai chilies', 4, '')], step: { lead: 'Add the garlic and chilies.', text: 'Pound or chop them to a rough paste. Clear a space, add a little oil and fry until the garlic just turns gold, about a minute. Open a window.' }, min: 2 },
        { id: 'aji', name: 'Garlic, ají amarillo and cumin', does: 'Fruity heat. A jar of ají amarillo paste is fine.', items: [i('Garlic, crushed', 2, 'clove', undefined, 'cloves'), i('Ají amarillo, in thin strips, or paste', 1, 'tbsp'), i('Ground cumin', 0.5, 'tsp'), i('Black pepper', 0.5, 'tsp')], step: { lead: 'Add the garlic, chile and spices.', text: 'Toss for 30 seconds, until you can smell the cumin.' }, min: 1 },
      ],
    },
    {
      key: 'finish',
      name: 'Finish',
      what: 'Off the heat, so it stays fresh.',
      options: [
        { id: 'sesame', name: 'Sesame oil', does: 'A few drops is plenty. It’s a seasoning, and it goes bitter in a hot pan.', items: [i('Toasted sesame oil', 1, 'tsp')], step: { lead: 'Finish it.', text: 'Turn off the heat and stir in the sesame oil.' }, min: 1 },
        { id: 'basil', name: 'A lot of basil', does: 'Holy basil if you can get it. It’s peppery. Thai or Italian basil is sweeter and still good.', items: [i('Holy basil leaves', 2, 'cup')], step: { lead: 'Add the basil.', text: 'Turn off the heat and toss it in, just until it wilts.' }, min: 1 },
        { id: 'fries', name: 'Fries and cilantro', does: 'Fries in a stir fry, and rice beside it. They catch the sauce.', items: [i('French fries, cooked and hot', 11, 'oz'), i('Cilantro, chopped', 0.25, 'cup')], step: { lead: 'Toss in the fries.', text: 'Have them hot and ready. Fold them in with the cilantro and eat right away, while they’re still a bit crisp.' }, min: 1 },
        { id: 'seeds', name: 'Sesame oil, seeds and scallion', does: 'Nutty and fresh.', items: [i('Toasted sesame oil', 2, 'tsp'), i('Sesame seeds, toasted', 1, 'tbsp'), i('Scallion, sliced thin', 1, '')], step: { lead: 'Finish it.', text: 'Turn off the heat, stir in the sesame oil and top with the seeds and scallion.' }, min: 1 },
        { id: 'none', name: 'Nothing', does: 'The sauce does the work.', items: [], min: 0 },
      ],
    },
  ],
  order: ['protein', 'veg', 'aromatics', 'sauce', 'finish'],
  first: { lead: 'Cut everything and mix the sauce.', text: 'Line it all up beside the stove. Once the pan is hot you won’t have time.' },
  last: { lead: 'Taste and serve.', text: 'Too salty wants rice or a squeeze of something sour. Too flat wants a few drops of soy sauce.' },
  sizes: [2, 4, 6],
  goes: {
    kinds: [
      // Chinese home cooking and takeout: anything with anything.
      { veg: ['mix', 'broccoli', 'bok-choy', 'green-beans', 'cabbage'], protein: ['chicken', 'beef', 'pork', 'ground-pork', 'shrimp', 'tofu'], sauce: ['oyster', 'brown'], aromatics: ['ginger-garlic', 'garlic'], finish: ['sesame', 'none'] },
      // Sichuan: sweet, sour and numbing.
      { veg: ['scallion-peanut', 'green-beans'], protein: ['chicken', 'beef', 'shrimp', 'tofu'], sauce: ['kung-pao'], aromatics: ['sichuan'], finish: ['none', 'sesame'] },
      // Thai basil.
      { veg: ['onion-chile', 'green-beans'], protein: ['ground-pork', 'chicken', 'beef', 'shrimp', 'tofu'], sauce: ['thai'], aromatics: ['thai-chile'], finish: ['basil'] },
      // Peruvian.
      { veg: ['onion-tomato'], protein: ['beef', 'chicken', 'pork'], sauce: ['lomo'], aromatics: ['aji'], finish: ['fries'] },
      // Korean.
      { veg: ['onion-scallion', 'cabbage'], protein: ['pork', 'pork-belly', 'chicken', 'tofu'], sauce: ['gochujang'], aromatics: ['garlic', 'ginger-garlic'], finish: ['seeds', 'none'] },
      // Japanese.
      { veg: ['cabbage', 'mix', 'bok-choy'], protein: ['pork-belly', 'pork', 'chicken', 'shrimp'], sauce: ['light'], aromatics: ['ginger-garlic', 'garlic'], finish: ['seeds', 'sesame', 'none'] },
    ],
    not: [],
  },
  versions: [
    { id: 'simple', name: 'Simple chicken stir fry', cuisines: [], picks: { veg: 'mix', protein: 'chicken', sauce: 'oyster', aromatics: 'ginger-garlic', finish: 'sesame' }, about: 'The one to learn first.', recipe: { title: 'Dad’s Chicken & Veggie Stir Fry', by: 'Made With Lau', url: 'https://www.madewithlau.com/recipes/rainbow-chicken-stir-fry' }, video: { title: 'Chicken with Mixed Vegetables', by: 'The Woks of Life', url: 'https://www.youtube.com/watch?v=dJimr7ImjOw' } },
    { id: 'beef-broccoli', name: 'Beef and broccoli', dish: 'beef-and-broccoli', cuisines: ['chinese-american-cuisine'], picks: { veg: 'broccoli', protein: 'beef', sauce: 'brown', aromatics: 'ginger-garlic', finish: 'none' }, about: 'One vegetable, as much of it as beef, and twice the usual sauce so there’s some left for the rice.', recipe: { title: 'Chinese Beef and Broccoli', by: 'Omnivore’s Cookbook', url: 'https://omnivorescookbook.com/chinese-beef-and-broccoli/' } },
    { id: 'kung-pao', name: 'Kung pao chicken', dish: 'kung-pao-chicken', cuisines: ['sichuan-cuisine', 'chinese-cuisine'], picks: { veg: 'scallion-peanut', protein: 'chicken', sauce: 'kung-pao', aromatics: 'sichuan', finish: 'none' }, about: 'Mostly chicken. Peanuts stand in for the vegetables, and the chiles flavor the oil.', recipe: { title: 'Kung Pao Chicken', by: 'The Woks of Life', url: 'https://thewoksoflife.com/kung-pao-chicken/' }, video: { title: 'Kung Pao Chicken', by: 'The Woks of Life', url: 'https://www.youtube.com/watch?v=eBAT31s61T8' } },
    { id: 'pad-kra-pao', name: 'Pad kra pao', cuisines: ['thai-cuisine'], picks: { veg: 'onion-chile', protein: 'ground-pork', sauce: 'thai', aromatics: 'thai-chile', finish: 'basil' }, about: 'Hardly any vegetables and no starch. It’s meat, chile and basil, usually with a fried egg on top.', recipe: { title: 'Thai Holy Basil Stir Fry for Any Meat', by: 'Hot Thai Kitchen', url: 'https://hot-thai-kitchen.com/pad-kra-pao-anything/' }, video: { title: 'How to Pad Kra Pao Anything', by: 'Hot Thai Kitchen', url: 'https://www.youtube.com/watch?v=fYhTo_gb1G8' } },
    { id: 'lomo-saltado', name: 'Lomo saltado', cuisines: ['peruvian-cuisine'], picks: { veg: 'onion-tomato', protein: 'beef', sauce: 'lomo', aromatics: 'aji', finish: 'fries' }, about: 'Soy sauce meets vinegar, tomato and yellow chile. Then the fries go in, with rice on the side anyway.', recipe: { title: 'Lomo Saltado', by: 'Eat Peru', url: 'https://www.eatperu.com/lomo-saltado-recipe/' } },
    { id: 'jeyuk-bokkeum', name: 'Jeyuk bokkeum', cuisines: ['korean-cuisine'], picks: { veg: 'onion-scallion', protein: 'pork', sauce: 'gochujang', aromatics: 'garlic', finish: 'seeds' }, about: 'The sauce is a thick chile paste. If you have half an hour, let the pork sit in it before you cook.', recipe: { title: 'Jeyuk Bokkeum', by: 'Korean Bapsang', url: 'https://www.koreanbapsang.com/dweji-bulgogi-korean-spicy-pork-bbq/' } },
    { id: 'yasai-itame', name: 'Yasai itame', cuisines: ['japanese-cuisine'], picks: { veg: 'cabbage', protein: 'pork-belly', sauce: 'light', aromatics: 'ginger-garlic', finish: 'seeds' }, about: 'Turned around: a pile of vegetables with a little pork for flavor, in a pale sauce.', recipe: { title: 'Buta Yasai Itame', by: 'Sudachi', url: 'https://sudachirecipes.com/buta-yasai-itame/' }, video: { title: 'How to Make Perfect Yasai Itame', by: 'Sudachi', url: 'https://www.youtube.com/watch?v=4L-Ch_7BmM8' } },
  ],
  cues: ['It sizzles the whole time. If it goes quiet, the pan is too full.', 'The meat has brown edges.', 'The vegetables are bright and still have some bite.', 'The sauce clings, with no puddle under it.'],
  fixes: [
    { problem: 'It’s watery.', fix: 'The pan was crowded or not hot enough. Scoop the food out, boil the sauce down, then toss it back in.' },
    { problem: 'The garlic burned.', fix: 'Add it after the vegetables next time. Burnt garlic doesn’t come back, so scrape it out if you can.' },
    { problem: 'The meat is tough.', fix: 'Slice it thinner and across the grain, and pull it out sooner.' },
    { problem: 'It’s too salty.', fix: 'More vegetables or more rice. A splash of vinegar or lime helps too.' },
    { problem: 'Some of it is raw and some is mush.', fix: 'Cut to one size, and add the hard vegetables a couple of minutes before the soft ones.' },
  ],
  related: [
    { name: 'Stir-frying', note: 'The technique, step by step.', href: `${T}stir-frying/` },
    { name: 'Velveting', note: 'How restaurants get silky chicken.', href: `${T}velveting/` },
    { name: 'Rice', note: 'How much water for how much rice.', href: `${R}rice/` },
    { name: 'Cornstarch slurry', note: 'What makes the sauce shiny.', href: `${R}cornstarch-slurry/` },
  ],
  sources: [wp('Stir frying', 'Q8980672')],
};
