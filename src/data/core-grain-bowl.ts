// Grain bowl as a core recipe (Kyle, 2026-12-22: "grain bowl too"). Every amount is for four,
// compared with two published recipes for each version (src/data/core-recipes.ts says how the
// ratio is worked out).
import { i, type CoreRecipe } from './core-types';
import { B, R, T, wp } from './types';

export const grainBowl: CoreRecipe = {
  slug: 'grain-bowl',
  name: 'Grain bowl',
  summary: 'Two parts cooked grain, two parts vegetables, one part protein, half a part sauce.',
  serves: 4,
  prep: 15,
  whole: 2,
  against: 'grain',
  slide: {
    part: 'veg',
    label: 'Parts vegetables to 2 parts grain',
    hint: 'One is a rice bowl with something on it. Two is even. At four it’s a salad with some grain in it.',
    range: [0.5, 4],
  },
  why: [
    'Grain has almost no flavor of its own and soaks up everything, so the sauce is small but strong. If the sauce tastes right on a spoon, it’s too weak for the bowl.',
    'The parts cook on their own and meet at the end, so any of them can be yesterday’s.',
  ],
  parts: [
    {
      key: 'grain',
      name: 'Grain',
      ratioName: 'grain',
      what: 'The bottom of the bowl. Season it, because nothing else reaches it.',
      options: [
        { id: 'farro', name: 'Farro or quinoa', does: 'Chewy farro, light quinoa. Both are good cold tomorrow.', items: [i('Cooked farro or quinoa, warm', 4, 'cup', 700)], step: { lead: 'Cook the grain.', text: 'Boil it in plenty of salted water like pasta until it’s tender, about 25 minutes for pearled farro and 15 for quinoa. Drain it well.' }, min: 5 },
        { id: 'short-rice', name: 'Short-grain rice', does: 'Holds together, so you can eat it with chopsticks.', items: [i('Cooked short-grain rice, hot', 4, 'cup', 720)], step: { lead: 'Cook the rice.', text: 'Start it first, so it can rest while you do everything else.' }, min: 10, link: { name: 'How to cook rice', href: `${R}rice/` } },
        { id: 'lime-rice', name: 'Cilantro lime rice', does: 'Tastes like something on its own.', items: [i('Cooked long-grain rice, hot', 4, 'cup', 630), i('Cilantro, chopped', 0.25, 'cup'), i('Lime juice', 1, 'tbsp'), i('Butter or oil', 1, 'tbsp')], step: { lead: 'Cook and dress the rice.', text: 'Cook it, let it rest, then fold in the butter, lime juice, cilantro and a pinch of salt.' }, min: 10, link: { name: 'How to cook rice', href: `${R}rice/` } },
        { id: 'yellow-rice', name: 'Turmeric rice', does: 'Yellow, buttery and a little earthy.', items: [i('Cooked long-grain rice, hot', 4, 'cup', 630), i('Butter', 2, 'tbsp'), i('Turmeric', 0.5, 'tsp')], step: { lead: 'Cook the rice.', text: 'Melt the butter with the turmeric in the pot, stir in the raw rice until it’s yellow, then cook it as usual.' }, min: 10, link: { name: 'How to cook rice', href: `${R}rice/` } },
      ],
    },
    {
      key: 'veg',
      name: 'Vegetables',
      ratioName: 'vegetables',
      what: 'One cooked and one raw is a good rule. Season each one before it goes in.',
      options: [
        { id: 'roasted', name: 'Roasted sweet potato, broccoli and red onion', does: 'Sweet, with brown edges. Any vegetable that roasts well fits.', items: [i('Sweet potato, in small cubes', 1, 'large', 350), i('Broccoli, in small florets', 3, 'cup', 210), i('Red onion, in wedges', 1, 'medium', 150), i('Olive oil', 3, 'tbsp')], step: { lead: 'Roast the vegetables.', text: 'Toss them with the oil and some salt, spread them out on two pans and roast at 425°F (220°C) until brown at the edges, about 25 minutes. Turn them once.' }, min: 20, link: { name: 'Roasting vegetables', href: '/charts/roasting/#vegetables' } },
        { id: 'namul', name: 'Spinach, bean sprouts, carrot and mushrooms', does: 'Each one cooked and seasoned alone. That’s the work, and the point.', items: [i('Spinach', 8, 'oz', 225), i('Bean sprouts', 8, 'oz', 225), i('Carrots, in matchsticks', 2, 'medium', 130), i('Mushrooms, sliced', 4, 'oz', 115), i('Cucumber, sliced thin', 1, 'small', 140), i('Toasted sesame oil', 1, 'tbsp')], step: { lead: 'Cook the vegetables one at a time.', text: 'Blanch the sprouts for a minute, then the spinach for 40 seconds, and squeeze the spinach dry. Fry the carrot, then the mushrooms, for 2 minutes each. Salt the cucumber. Give each a little salt and sesame oil.' }, min: 20 },
        { id: 'raw', name: 'Cucumber, avocado and edamame', does: 'Nothing to cook. Cold and crisp under the sauce.', items: [i('Cucumbers, sliced', 2, 'small', 200), i('Avocado, sliced', 1, 'large', 150), i('Edamame, cooked and shelled', 1, 'cup', 155)], step: { lead: 'Slice the vegetables.', text: 'Leave the avocado until last so it stays green.' }, min: 5 },
        { id: 'onion', name: 'Just onion', does: 'It simmers in the sauce until it’s sweet and soft.', items: [i('Onions, sliced', 2, 'medium', 300)], step: { lead: 'Soften the onion.', text: 'Cook it in a little oil in a wide pan until it’s soft and golden, about 8 minutes. Leave it in the pan.' }, min: 9 },
        { id: 'corn', name: 'Corn, tomato, lettuce and avocado', does: 'Sweet, juicy and crunchy. Char the corn if you can.', items: [i('Corn kernels', 1.5, 'cup', 240), i('Tomatoes, chopped', 1, 'cup', 180), i('Romaine, shredded', 2, 'cup', 95), i('Avocado, sliced', 1, 'large', 150)], step: { lead: 'Char the corn and cut the rest.', text: 'Leave the corn alone in a hot dry pan until it browns in spots, about 5 minutes. Chop the tomato, lettuce and avocado.' }, min: 8 },
        { id: 'salad', name: 'Cucumber, tomato and arugula', does: 'A chopped salad on hot rice.', items: [i('Cucumbers, in small dice', 2, 'medium', 400), i('Tomatoes, in small dice', 1.5, 'cup', 270), i('Arugula', 2, 'cup', 40), i('Lemon juice', 1, 'tbsp'), i('Olive oil', 1, 'tbsp')], step: { lead: 'Make the salad.', text: 'Toss the cucumber and tomato with the lemon, oil and some salt. Keep the arugula dry until you serve.' }, min: 6 },
      ],
    },
    {
      key: 'protein',
      name: 'Protein',
      ratioName: 'protein',
      what: 'The smallest solid part. It doesn’t have to be meat.',
      options: [
        { id: 'chickpeas', name: 'Crisp chickpeas', does: 'Dry them well and they crunch.', items: [i('Chickpeas, cooked and drained', 2, 'cup', 330), i('Olive oil', 1, 'tbsp'), i('Ground cumin', 1, 'tsp'), i('Salt', 0.5, 'tsp')], step: { lead: 'Crisp the chickpeas.', text: 'Pat them dry, toss them with the oil, cumin and salt and roast at 425°F (220°C) until they’re crisp, about 25 minutes. If you’re roasting vegetables too, they can share the oven.' }, min: 15 },
        { id: 'tofu', name: 'Crisp tofu', does: 'Mild, and it takes any of these sauces.', items: [i('Extra-firm tofu, in cubes, pressed dry', 14, 'oz', 400), i('Cornstarch', 2, 'tbsp'), i('Neutral oil', 3, 'tbsp')], step: { lead: 'Crisp the tofu.', text: 'Toss it in the cornstarch and fry it in the oil until golden, about 8 minutes.' }, min: 9 },
        { id: 'bulgogi', name: 'Marinated beef and a fried egg', does: 'A little beef and a runny yolk that turns into sauce.', items: [i('Rib eye or sirloin, sliced very thin', 8, 'oz', 225), i('Large eggs', 4, '', 200), i('Soy sauce', 1.5, 'tbsp'), i('Sugar', 2, 'tsp'), i('Toasted sesame oil', 2, 'tsp'), i('Garlic, minced', 1, 'clove', undefined, 'cloves')], step: { lead: 'Cook the beef, then the eggs.', text: 'Toss the beef with the soy sauce, sugar, sesame oil and garlic and leave it 20 minutes. Sear it over high heat for about 3 minutes. Fry the eggs last.' }, min: 25 },
        { id: 'raw-fish', name: 'Raw salmon or tuna', does: 'Buy fish sold for eating raw, and keep it cold until the last minute.', items: [i('Salmon or tuna, sold for eating raw, in cubes', 1, 'lb', 450)], step: { lead: 'Dress the fish.', text: 'Toss it with about half of the sauce and refrigerate it for 15 minutes.' }, min: 15 },
        { id: 'thin-beef', name: 'Thin beef, simmered', does: 'Cooks in the time it takes to stir. Fatty cuts are best.', items: [i('Beef chuck or rib eye, sliced paper thin', 1, 'lb', 450)], step: { lead: 'Add the beef.', text: 'Lay it over the onions, loosen the slices and cook until most of the pink is gone, about 2 minutes. The sauce goes in with it.' }, min: 3 },
        { id: 'chipotle-chicken', name: 'Chile and lime chicken', does: 'Smoky and sour. Grill it if it’s that kind of night.', items: [i('Boneless chicken thighs', 1.25, 'lb', 570), i('Chili powder', 1, 'tbsp'), i('Ground cumin', 1, 'tsp'), i('Dried oregano', 1, 'tsp'), i('Lime juice', 2, 'tbsp'), i('Neutral oil', 1, 'tbsp'), i('Salt', 1, 'tsp')], step: { lead: 'Cook the chicken.', text: 'Rub it with everything else on its list. Sear it over medium-high heat until it reaches 165°F (74°C), about 6 minutes a side. Rest it 5 minutes, then slice.' }, min: 18 },
        { id: 'shawarma', name: 'Shawarma chicken', does: 'Cumin, coriander and lemon. Longer in the marinade is better.', items: [i('Boneless chicken thighs', 1.25, 'lb', 570), i('Ground cumin', 1.5, 'tsp'), i('Paprika', 1.5, 'tsp'), i('Ground coriander', 1, 'tsp'), i('Garlic, grated', 3, 'clove', undefined, 'cloves'), i('Lemon juice', 2, 'tbsp'), i('Olive oil', 2, 'tbsp'), i('Salt', 1.25, 'tsp')], step: { lead: 'Cook the chicken.', text: 'Toss it with everything else on its list, for half an hour if you can. Sear it over medium-high heat until it reaches 165°F (74°C), about 6 minutes a side. Rest it 5 minutes, then slice.' }, min: 18 },
        { id: 'black-beans', name: 'Black beans', does: 'Warm them with cumin so they taste like more than a can.', items: [i('Black beans, cooked and drained', 2, 'cup', 340), i('Ground cumin', 1, 'tsp'), i('Olive oil', 1, 'tbsp'), i('Salt', 0.5, 'tsp')], step: { lead: 'Warm the beans.', text: 'Heat them in the oil with the cumin, salt and a splash of water for 5 minutes, crushing a few.' }, min: 6 },
      ],
    },
    {
      key: 'sauce',
      name: 'Sauce',
      ratioName: 'sauce',
      what: 'Strong on its own, right on the bowl.',
      options: [
        { id: 'tahini', name: 'Lemon tahini', does: 'Creamy with no cream. It seizes up, then loosens as you add water.', items: [i('Tahini', 0.33, 'cup', 80), i('Lemon juice', 3, 'tbsp', 45), i('Water', 4, 'tbsp', 60), i('Garlic, grated', 1, 'small'), i('Salt', 0.5, 'tsp')], step: { lead: 'Mix the tahini sauce.', text: 'Stir the tahini, lemon, garlic and salt together. Whisk in the water a little at a time until it pours.' }, min: 3 },
        { id: 'yogurt', name: 'Garlic yogurt', does: 'Cool and sharp against hot spices.', items: [i('Plain yogurt', 0.75, 'cup', 185), i('Lemon juice', 1.5, 'tbsp', 22), i('Garlic, grated', 1, 'clove', undefined, 'cloves'), i('Salt', 0.5, 'tsp')], step: { lead: 'Mix the yogurt sauce.', text: 'Stir it all together and let it sit while you do the rest.' }, min: 3 },
        { id: 'gochujang', name: 'Gochujang and sesame', does: 'Hot, sweet and thick. Mix it all through.', items: [i('Gochujang', 4, 'tbsp', 76), i('Toasted sesame oil', 1, 'tbsp', 14), i('Water', 1, 'tbsp', 15), i('Rice vinegar', 1, 'tbsp', 15), i('Sugar', 2, 'tsp', 8)], early: { lead: 'Mix the gochujang sauce.', text: 'Stir it until the sugar is gone.' }, min: 2 },
        { id: 'soy-sesame', name: 'Soy, sesame and rice vinegar', does: 'Thin and salty. It dresses the fish and the rice both.', items: [i('Soy sauce', 0.25, 'cup', 72), i('Toasted sesame oil', 1.5, 'tbsp', 20), i('Rice vinegar', 1.5, 'tbsp', 22), i('Honey', 1, 'tbsp', 21), i('Ginger, grated', 1, 'tsp')], early: { lead: 'Mix the soy dressing.', text: 'Whisk it until the honey dissolves. Some goes on the fish or tofu and the rest goes on the bowl.' }, min: 2 },
        { id: 'dashi', name: 'Dashi, soy and mirin', does: 'A light broth. The rice underneath soaks it up.', items: [i('Dashi', 1, 'cup', 240), i('Soy sauce', 3, 'tbsp', 54), i('Mirin', 3, 'tbsp', 54), i('Sugar', 1, 'tbsp', 13)], step: { lead: 'Pour in the sauce.', text: 'Add the dashi, soy sauce, mirin and sugar to the pan and simmer about 5 minutes.' }, min: 6, link: { name: 'How to make dashi', href: `${R}dashi/` } },
        { id: 'salsa', name: 'Salsa and sour cream', does: 'Hot and cool. Use any salsa you like.', items: [i('Salsa', 0.75, 'cup', 190), i('Sour cream', 0.25, 'cup', 60)], step: { lead: 'Get the salsa ready.', text: 'Taste it. If it’s dull, add lime and salt.' }, min: 1 },
      ],
    },
    {
      key: 'finish',
      name: 'Topping',
      what: 'Crunch, or something sour. This is what makes it feel like dinner and not leftovers.',
      options: [
        { id: 'seeds', name: 'Toasted pumpkin seeds and herbs', does: 'Crunchy and green.', items: [i('Pumpkin seeds, toasted', 0.33, 'cup'), i('Parsley or cilantro, chopped', 0.25, 'cup')], step: { lead: 'Build the bowls.', text: 'Grain, then vegetables, then the protein. Spoon the sauce over and top with the seeds and herbs.' }, min: 3 },
        { id: 'sumac-onion', name: 'Sumac onions and parsley', does: 'Sharp and sour. Rub the onion with the sumac so it softens.', items: [i('Red onion, sliced very thin', 0.5, 'small'), i('Sumac', 1, 'tsp'), i('Parsley, chopped', 0.25, 'cup')], step: { lead: 'Build the bowls.', text: 'Rub the onion with the sumac and a pinch of salt. Rice, salad, chicken or beans, then the sauce, with the onions and parsley on top.' }, min: 4 },
        { id: 'sesame', name: 'Sesame seeds', does: 'Small, but you notice when they’re missing.', items: [i('Sesame seeds, toasted', 2, 'tsp')], step: { lead: 'Build the bowls.', text: 'Rice first, then each vegetable in its own pile with the protein in the middle. Add the sauce and seeds, then mix it all up before you eat.' }, min: 3 },
        { id: 'nori', name: 'Nori, scallion and sesame', does: 'Salty and crisp. Add the nori right as you sit down.', items: [i('Nori, in thin strips', 1, 'sheet', undefined, 'sheets'), i('Scallions, sliced', 2, ''), i('Sesame seeds, toasted', 2, 'tsp')], step: { lead: 'Build the bowls.', text: 'Rice, then the vegetables and the protein. Spoon on the rest of the sauce and top with the scallion, sesame and nori.' }, min: 3 },
        { id: 'pickled-ginger', name: 'Pickled ginger and scallion', does: 'Cuts through the sweet sauce.', items: [i('Red pickled ginger', 2, 'tbsp'), i('Scallion, sliced', 1, '')], step: { lead: 'Build the bowls.', text: 'Spoon the beef or tofu and onions over hot rice with plenty of the broth. Top with the ginger and scallion.' }, min: 2 },
        { id: 'cheese-lime', name: 'Cheese, cilantro and lime', does: 'Salty and sour at the end.', items: [i('Monterey Jack or cotija, grated', 0.75, 'cup'), i('Cilantro, chopped', 0.25, 'cup'), i('Lime, in wedges', 1, '')], step: { lead: 'Build the bowls.', text: 'Rice, chicken or beans, then the vegetables. Add the sauce, cheese and cilantro, and squeeze the lime over.' }, min: 3 },
      ],
    },
  ],
  order: ['grain', 'veg', 'protein', 'sauce', 'finish'],
  last: { lead: 'Taste a bite with everything in it.', text: 'Dull wants salt or lemon. Dry wants more sauce, so put the rest on the table.' },
  sizes: [2, 4, 6],
  goes: {
    kinds: [
      // The café bowl: warm or raw vegetables, something crisp or spiced, a creamy sauce.
      { grain: ['farro', 'short-rice', 'yellow-rice'], veg: ['roasted', 'salad'], protein: ['chickpeas', 'tofu', 'shawarma'], sauce: ['tahini', 'yogurt'], finish: ['seeds', 'sumac-onion'] },
      // Korean.
      { grain: ['short-rice'], veg: ['namul', 'raw'], protein: ['bulgogi', 'tofu', 'raw-fish'], sauce: ['gochujang'], finish: ['sesame', 'nori'] },
      // Soy and sesame: poke, and the same dressing on roasted vegetables.
      { grain: ['short-rice'], veg: ['raw'], protein: ['raw-fish', 'tofu'], sauce: ['soy-sesame'], finish: ['nori', 'sesame'] },
      { grain: ['short-rice', 'farro'], veg: ['roasted', 'raw'], protein: ['tofu'], sauce: ['soy-sesame', 'gochujang'], finish: ['nori', 'sesame'] },
      // Japanese, simmered.
      { grain: ['short-rice'], veg: ['onion'], protein: ['thin-beef'], sauce: ['dashi'], finish: ['pickled-ginger'] },
      // Burrito bowl.
      { grain: ['lime-rice', 'farro'], veg: ['corn', 'roasted'], protein: ['chipotle-chicken', 'black-beans'], sauce: ['salsa'], finish: ['cheese-lime'] },
    ],
    not: [],
  },
  versions: [
    { id: 'simple', name: 'Simple roasted vegetable bowl', cuisines: [], picks: { grain: 'farro', veg: 'roasted', protein: 'chickpeas', sauce: 'tahini', finish: 'seeds' }, about: 'The one to learn first.', recipe: { title: 'Roasted Veggie Grain Bowl', by: 'Food Network Kitchen', url: 'https://www.foodnetwork.com/recipes/food-network-kitchen/roasted-veggie-grain-bowl-5293785' } },
    { id: 'bibimbap', name: 'Bibimbap', dish: 'bibimbap', cuisines: ['korean-cuisine'], picks: { grain: 'short-rice', veg: 'namul', protein: 'bulgogi', sauce: 'gochujang', finish: 'sesame' }, about: 'More vegetables, each cooked and seasoned by itself. Then you stir the whole thing together.', recipe: { title: 'Bibimbap', by: 'Korean Bapsang', url: 'https://www.koreanbapsang.com/bibimbap/' }, video: { title: 'Bibimbap', by: 'RecipeTin Eats', url: 'https://www.youtube.com/watch?v=lqUtV6lT1n4' } },
    { id: 'poke', name: 'Poke bowl', cuisines: ['cuisine-of-hawaii'], picks: { grain: 'short-rice', veg: 'raw', protein: 'raw-fish', sauce: 'soy-sesame', finish: 'nori' }, about: 'Nothing but the rice is cooked. The fish gets dressed first, and what’s left of the sauce goes on top.', recipe: { title: 'Salmon Poke Bowl', by: 'Omnivore’s Cookbook', url: 'https://omnivorescookbook.com/salmon-poke-bowl/' }, video: { title: 'Poke Bowl', by: 'Chopstick Chronicles', url: 'https://www.youtube.com/watch?v=Jg7ydQ2G2_w' } },
    { id: 'gyudon', name: 'Gyudon', cuisines: ['japanese-cuisine'], picks: { grain: 'short-rice', veg: 'onion', protein: 'thin-beef', sauce: 'dashi', finish: 'pickled-ginger' }, about: 'More beef than vegetables, and twice the sauce, because it’s a broth the rice drinks.', recipe: { title: 'Gyudon', by: 'The Woks of Life', url: 'https://thewoksoflife.com/gyudon-recipe-beef-rice/' }, video: { title: 'How to Make Gyudon', by: 'J. Kenji López-Alt', url: 'https://www.youtube.com/watch?v=56ajLLO09wU' } },
    { id: 'burrito-bowl', name: 'Burrito bowl', cuisines: ['tex-mex-cuisine', 'mexican-american-cuisine'], picks: { grain: 'lime-rice', veg: 'corn', protein: 'chipotle-chicken', sauce: 'salsa', finish: 'cheese-lime' }, about: 'Everything that goes in a burrito, without the tortilla. The rice gets its own seasoning.', recipe: { title: 'Chicken Burrito Bowls', by: 'Olga’s Flavor Factory', url: 'https://www.olgasflavorfactory.com/recipes/weeknight-dinners/burrito-bowls-guacamole-recipe/' } },
    { id: 'shawarma', name: 'Chicken shawarma bowl', cuisines: ['palestinian-cuisine', 'levantine-cuisine'], picks: { grain: 'yellow-rice', veg: 'salad', protein: 'shawarma', sauce: 'yogurt', finish: 'sumac-onion' }, about: 'Hot spiced chicken on a cold chopped salad. Yogurt and sumac bring the sourness.', recipe: { title: 'Chicken Shawarma Rice Bowl', by: 'Palestine in a Dish', url: 'https://palestineinadish.com/recipes/chicken-shawarma-rice-bowl/' }, video: { title: 'Chicken Shawarma and Rice Bowls', by: 'Dimitra’s Dishes', url: 'https://www.youtube.com/watch?v=TnLYBjSeWjg' } },
  ],
  cues: ['Every part tastes good by itself.', 'There’s something hot and something cold.', 'There’s something that crunches.', 'The last bite has sauce on it.'],
  fixes: [
    { problem: 'It’s dry.', fix: 'More sauce, or loosen it with a spoonful of water so it spreads.' },
    { problem: 'It’s bland.', fix: 'The grain wasn’t seasoned. Salt it and squeeze lemon over it before you build.' },
    { problem: 'It’s soggy.', fix: 'Drain the grain well and keep the dressed vegetables off it until you serve.' },
    { problem: 'It feels like leftovers.', fix: 'Something fresh and something crunchy on top. Herbs, seeds, a quick pickle.' },
  ],
  related: [
    { name: 'Quick pickle', note: 'The sour part, in half an hour.', href: `${R}quick-pickle/` },
    { name: 'Rice', note: 'How much water for how much rice.', href: `${R}rice/` },
    { name: 'Roasting', note: 'Where the brown edges come from.', href: `${T}roasting/` },
    { name: 'Furikake', note: 'A topping to keep in a jar.', href: `${B}furikake/` },
  ],
  sources: [wp('Buddha bowl')],
};
