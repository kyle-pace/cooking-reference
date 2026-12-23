// Curry as a core recipe. Every amount is for four with rice, compared with two published recipes
// for each version (src/data/core-recipes.ts says how the ratio is worked out).
import { i, type CoreRecipe } from './core-types';
import { B, R, T, wp } from './types';

export const curry: CoreRecipe = {
  slug: 'curry',
  name: 'Curry',
  summary: 'Two parts meat or beans, two parts sauce, one part vegetables, over rice.',
  serves: 4,
  prep: 15,
  whole: 2,
  against: 'protein',
  slide: {
    part: 'sauce',
    label: 'Parts sauce to 2 parts meat or beans',
    hint: 'One clings to the meat. Two is enough for rice. Past three it’s soupy, and you want a spoon.',
    range: [0.5, 4],
  },
  why: [
    'Curry isn’t one dish. It’s many cooks’ way of putting spices in fat, then something to carry them. The sauce is what tells you which one you’re eating.',
    'Rendang boils nearly all of its sauce away. A Thai green curry keeps half again as much as the everyday one.',
  ],
  parts: [
    {
      key: 'protein',
      name: 'Meat or beans',
      ratioName: 'meat or beans',
      what: 'It cooks in the sauce, so the time depends on this more than anything else.',
      options: [
        { id: 'chicken', name: 'Chicken thighs', does: 'Hard to overcook. Breast works too, but pull it sooner.', items: [i('Boneless chicken thighs, in bite-size pieces', 1.5, 'lb', 680)], step: { lead: 'Add the chicken.', text: 'Simmer it until it’s tender and reaches 165°F (74°C), about 12 minutes.' }, min: 13 },
        { id: 'beef', name: 'Beef chuck', does: 'Slow, and worth it. Plan on two hours.', items: [i('Beef chuck, in 1½-inch cubes', 1.5, 'lb', 680)], step: { lead: 'Add the beef.', text: 'Cover and simmer very gently until a fork twists in it, about 1½ hours. Add a splash of water if it gets dry.' }, min: 95 },
        { id: 'shrimp', name: 'Shrimp', does: 'Goes in last and cooks in minutes.', items: [i('Shrimp, peeled', 1.5, 'lb', 680)], step: { lead: 'Get the shrimp ready.', text: 'Keep them back until the vegetables are tender. Then simmer them until they’re pink and no longer see-through, about 3 minutes.' }, min: 4 },
        { id: 'chickpeas', name: 'Chickpeas', does: 'Two cans, or your own. They drink up sauce as they sit.', items: [i('Chickpeas, cooked and drained', 3, 'cup', 500)], step: { lead: 'Add the chickpeas.', text: 'Simmer 15 minutes, then crush a few against the side of the pan to thicken it.' }, min: 16, link: { name: 'Cooking dried beans', href: `${T}cooking-dried-beans/` } },
        { id: 'tofu', name: 'Tofu', does: 'Mild. Firm holds together, soft is nicer to eat.', items: [i('Firm tofu, in cubes', 21, 'oz', 600)], step: { lead: 'Add the tofu.', text: 'Slide it in and simmer gently for 5 minutes, without stirring much.' }, min: 6 },
        { id: 'paneer', name: 'Paneer', does: 'It doesn’t melt. Soak it in warm water first if it’s firm.', items: [i('Paneer, in cubes', 1, 'lb', 450)], step: { lead: 'Add the paneer.', text: 'Simmer it just until it’s soft and hot, about 5 minutes.' }, min: 6 },
      ],
    },
    {
      key: 'sauce',
      name: 'Sauce',
      ratioName: 'sauce',
      what: 'The body of it. Coconut, tomato, cream or stock, and usually two of them.',
      options: [
        { id: 'coconut-tomato', name: 'Coconut milk, tomato and stock', does: 'Mild and creamy, with a little sourness to balance it.', items: [i('Stock', 1, 'cup', 240), i('Crushed tomato', 0.75, 'cup', 185), i('Coconut milk', 1, 'cup', 240), i('Salt', 1, 'tsp')], step: { lead: 'Make the sauce.', text: 'Add the stock and tomato and simmer 5 minutes. Stir in the coconut milk and salt.' }, min: 7 },
        { id: 'tomato', name: 'Tomato', does: 'Sharp and thick. Cook it until the oil shows at the edges.', items: [i('Crushed tomato', 2, 'cup', 490), i('Water', 0.5, 'cup', 120), i('Salt', 1, 'tsp')], step: { lead: 'Cook the tomato down.', text: 'Fry it with the spices until it darkens and the oil shows at the edges, about 8 minutes. Add the water and salt.' }, min: 9 },
        { id: 'butter', name: 'Tomato, butter and cream', does: 'Rich and a little sweet.', items: [i('Tomato puree', 1, 'cup', 250), i('Heavy cream', 1, 'cup', 240), i('Butter', 3, 'tbsp', 42), i('Sugar', 1, 'tbsp'), i('Salt', 1, 'tsp')], step: { lead: 'Make the sauce.', text: 'Melt in the butter, add the tomato, sugar and salt and simmer 10 minutes. Stir in the cream and keep it at a low bubble.' }, min: 13 },
        { id: 'coconut-stock', name: 'A lot of coconut milk and stock', does: 'Thin on purpose, so it soaks into the rice.', items: [i('Coconut milk, full fat', 2.5, 'cup', 600), i('Stock', 1.5, 'cup', 355)], step: { lead: 'Pour in the rest.', text: 'Add the rest of the coconut milk and the stock and bring it to a simmer.' }, min: 5 },
        { id: 'roux', name: 'Stock and curry roux', does: 'Boxed roux has the spice, the salt and the flour in it. Every house in Japan has a favorite.', items: [i('Stock or water', 3, 'cup', 710), i('Japanese curry roux, chopped', 4, 'oz', 115), i('Apple, grated', 0.5, 'medium', 90)], step: { lead: 'Pour in the stock and apple.', text: 'Bring it to a simmer. Keep the roux for the end.' }, min: 5 },
        { id: 'reduced', name: 'Coconut milk, cooked away', does: 'It starts as a sauce and ends as a coating. This is the slow part.', items: [i('Coconut milk, full fat', 1.67, 'cup', 400), i('Tamarind paste', 2, 'tsp'), i('Salt', 1.5, 'tsp')], step: { lead: 'Pour in the coconut milk.', text: 'Add the tamarind and salt and bring it to a low simmer.' }, min: 5 },
      ],
    },
    {
      key: 'veg',
      name: 'Vegetables',
      ratioName: 'vegetables',
      what: 'Onion melts into the sauce. Anything else goes in near the end.',
      options: [
        { id: 'spinach', name: 'Onion and spinach', does: 'Easy, and it makes it a whole dinner.', items: [i('Onion, chopped fine', 1, 'large', 220), i('Spinach', 4, 'cup', 120)], step: { lead: 'Stir in the spinach.', text: 'A handful at a time, just until it wilts.' }, min: 2 },
        { id: 'onion', name: 'Just onion', does: 'It disappears into the sauce and thickens it.', items: [i('Onion, chopped fine', 1, 'large', 220)], min: 0 },
        { id: 'cauliflower', name: 'Onion, cauliflower and peas', does: 'Cut the cauliflower small so it’s done when the rest is.', items: [i('Onion, chopped fine', 1, 'large', 220), i('Cauliflower, in small florets', 2, 'cup', 215), i('Peas, frozen', 0.5, 'cup', 70)], step: { lead: 'Add the cauliflower, then the peas.', text: 'Simmer the cauliflower, covered, until a knife goes in, about 10 minutes. Add the peas for the last 2.' }, min: 12 },
        { id: 'eggplant', name: 'Eggplant and red pepper', does: 'Soft and silky. Thai or Japanese eggplant needs no peeling or salting.', items: [i('Thai or Japanese eggplant, in chunks', 10, 'oz', 285), i('Red bell pepper, in strips', 0.5, 'large', 85)], step: { lead: 'Add the eggplant and pepper.', text: 'Push them under and simmer until the eggplant is tender, about 5 minutes.' }, min: 6 },
        { id: 'bamboo', name: 'Bamboo shoots and green beans', does: 'Crisp where eggplant is soft.', items: [i('Bamboo shoots, canned, rinsed', 1.5, 'cup', 200), i('Green beans, in short pieces', 1.5, 'cup', 165)], step: { lead: 'Add the green beans and bamboo.', text: 'Simmer until the beans are tender but still bright, about 4 minutes.' }, min: 5 },
        { id: 'roots', name: 'Potatoes, carrots and onions', does: 'More vegetables than meat, in big pieces.', items: [i('Onions, sliced', 2, 'medium', 300), i('Carrots, in chunks', 3, 'medium', 195), i('Potatoes, in chunks', 2, 'medium', 350)], step: { lead: 'Add the carrots and potatoes.', text: 'Simmer until a knife slides through the potato, about 20 minutes.' }, min: 20 },
        { id: 'none', name: 'None', does: 'All meat and sauce. Put something green beside it.', items: [], min: 0 },
      ],
    },
    {
      key: 'spice',
      name: 'Spice base',
      what: 'Spices need hot fat before they need liquid. That’s the step people skip.',
      options: [
        { id: 'powder', name: 'Curry powder, ginger and garlic', does: 'The weeknight way. Use a powder you like the smell of.', items: [i('Neutral oil', 2, 'tbsp'), i('Curry powder', 1.5, 'tbsp'), i('Ground cumin', 1, 'tsp'), i('Garlic, minced', 4, 'clove', undefined, 'cloves'), i('Ginger, minced', 1, 'tbsp')], step: { lead: 'Soften the onion and toast the spices.', text: 'Cook the onion in the oil until it’s soft, about 6 minutes. Add the garlic, ginger and spices and stir for a minute.' }, min: 8, link: { name: 'Curry powder', href: `${B}curry-powder/` } },
        { id: 'chana', name: 'Cumin seed, coriander and garam masala', does: 'Earthy, with green chile for heat.', items: [i('Ghee or neutral oil', 2, 'tbsp'), i('Cumin seeds', 1, 'tsp'), i('Garlic, minced', 3, 'clove', undefined, 'cloves'), i('Ginger, minced', 1, 'tbsp'), i('Green chile, slit', 1, ''), i('Ground coriander', 2, 'tsp'), i('Turmeric', 0.5, 'tsp'), i('Garam masala', 1, 'tsp')], step: { lead: 'Toast the seeds, then soften the onion.', text: 'Let the cumin seeds crackle in the ghee. Add the onion and brown it, about 8 minutes, then the garlic, ginger, chile and ground spices for a minute.' }, min: 11, link: { name: 'Tempering spices', href: `${T}tempering-spices/` } },
        { id: 'makhani', name: 'Yogurt, garam masala and mild chile', does: 'Half of it marinates the meat. An hour is good, overnight is better.', items: [i('Plain yogurt', 0.5, 'cup'), i('Garam masala', 1, 'tbsp'), i('Kashmiri chile powder or paprika', 1, 'tbsp'), i('Ground cumin', 1, 'tsp'), i('Turmeric', 0.5, 'tsp'), i('Garlic, grated', 5, 'clove', undefined, 'cloves'), i('Ginger, grated', 1.5, 'tbsp'), i('Neutral oil', 1, 'tbsp')], early: { lead: 'Marinate it.', text: 'Mix the yogurt with half the spices, half the garlic and ginger and a pinch of salt. Coat the meat or paneer and refrigerate it for at least an hour.' }, step: { lead: 'Sear it, then fry the rest of the spices.', text: 'Wipe off most of the marinade and brown the pieces in the oil, about 3 minutes. Take them out. Fry the rest of the garlic, ginger and spices for 30 seconds.' }, min: 65 },
        { id: 'green', name: 'Green curry paste', does: 'Herbal and hot. Jars vary a lot, so taste before you add more.', items: [i('Green curry paste', 5, 'tbsp')], step: { lead: 'Fry the paste.', text: 'Boil a cup of the coconut milk until it’s thick and oily. Add the paste and fry it in that, stirring, for about 4 minutes.' }, min: 8, link: { name: 'Green curry paste', href: `${B}green-curry-paste/` } },
        { id: 'red', name: 'Red curry paste', does: 'Dried chile in place of fresh. Rounder, and good with beef.', items: [i('Red curry paste', 4, 'tbsp')], step: { lead: 'Fry the paste.', text: 'Boil a cup of the coconut milk until it’s thick and oily. Add the paste and fry it in that, stirring, for about 4 minutes.' }, min: 8, link: { name: 'Red curry paste', href: `${B}red-curry-paste/` } },
        { id: 'ginger-garlic', name: 'Ginger and garlic', does: 'The roux brings the rest of the spice.', items: [i('Neutral oil', 1, 'tbsp'), i('Garlic, grated', 2, 'clove', undefined, 'cloves'), i('Ginger, grated', 2, 'tsp')], step: { lead: 'Brown the onions.', text: 'Cook them in the oil until they’re soft and golden, about 15 minutes. Add the garlic and ginger for a minute.' }, min: 16 },
        { id: 'rempah', name: 'Chile, shallot, lemongrass and galangal', does: 'A paste you make yourself. A blender is fine.', items: [i('Dried red chiles, soaked and seeded', 10, ''), i('Shallots', 5, ''), i('Garlic', 5, 'clove', undefined, 'cloves'), i('Lemongrass, pale part only', 3, 'stalk', undefined, 'stalks'), i('Galangal, chopped', 1.5, 'tbsp'), i('Ginger, chopped', 1.5, 'tbsp'), i('Cinnamon stick', 1, ''), i('Star anise', 3, ''), i('Neutral oil', 3, 'tbsp')], step: { lead: 'Blend and fry the paste.', text: 'Blend everything but the cinnamon and star anise. Fry it in the oil with those two until it’s fragrant and darker, about 5 minutes.' }, min: 12 },
      ],
    },
    {
      key: 'finish',
      name: 'Finish',
      what: 'Sour, salty or fresh, added when the heat is low.',
      options: [
        { id: 'cilantro', name: 'Cilantro and lemon or lime', does: 'Lifts anything with cumin in it.', items: [i('Cilantro, chopped', 0.25, 'cup'), i('Lemon or lime juice', 1, 'tbsp')], step: { lead: 'Finish it.', text: 'Turn off the heat and stir in the juice and cilantro.' }, min: 1 },
        { id: 'fenugreek', name: 'Dried fenugreek', does: 'Crush it between your hands. It smells like maple and hay.', items: [i('Dried fenugreek leaves', 1, 'tsp')], step: { lead: 'Finish it.', text: 'Crumble in the fenugreek and let it sit for 5 minutes.' }, min: 5 },
        { id: 'basil', name: 'Fish sauce, palm sugar, lime leaf and basil', does: 'Salty, sweet and fresh. Taste as you add, the paste is salty already.', items: [i('Fish sauce', 2, 'tbsp'), i('Palm or brown sugar', 2, 'tbsp'), i('Makrut lime leaves, torn', 6, ''), i('Thai basil leaves', 1.5, 'cup')], step: { lead: 'Season it and add the basil.', text: 'Stir in the fish sauce, sugar and lime leaves. Turn off the heat and push in the basil.' }, min: 2 },
        { id: 'tonkatsu', name: 'Melted roux and tonkatsu sauce', does: 'The roux thickens it in the last few minutes.', items: [i('Tonkatsu or Worcestershire sauce', 1, 'tbsp')], step: { lead: 'Stir in the roux.', text: 'Turn off the heat and stir until the roux melts. Add the tonkatsu sauce and simmer gently until it’s thick, about 5 minutes.' }, min: 6 },
        { id: 'toasted-coconut', name: 'Toasted coconut and lime leaf', does: 'It soaks up the last of the liquid.', items: [i('Unsweetened dried coconut', 0.33, 'cup'), i('Makrut lime leaves, sliced very thin', 5, ''), i('Palm or brown sugar', 1, 'tbsp')], step: { lead: 'Cook it dry.', text: 'Toast the coconut in a dry pan until it’s brown and stir it in with the lime leaf and sugar. Cook uncovered, stirring more and more, until the sauce is gone and the meat fries in its own oil, about 30 minutes.' }, min: 32 },
      ],
    },
  ],
  order: ['spice', 'sauce', 'protein', 'veg', 'finish'],
  last: { lead: 'Taste and rest it.', text: 'It nearly always wants salt or something sour. Ten minutes off the heat helps, and tomorrow is better.' },
  sizes: [2, 4, 6],
  goes: {
    kinds: [
      // The weeknight one.
      { protein: ['chicken', 'chickpeas', 'shrimp', 'tofu', 'beef', 'paneer'], sauce: ['coconut-tomato', 'tomato'], veg: ['spinach', 'onion', 'cauliflower'], spice: ['powder'], finish: ['cilantro'] },
      // Indian home cooking: whole seeds first, then tomato, with or without coconut.
      { protein: ['chickpeas', 'chicken', 'paneer', 'shrimp'], sauce: ['tomato', 'coconut-tomato'], veg: ['onion', 'spinach', 'cauliflower'], spice: ['chana'], finish: ['cilantro', 'fenugreek'] },
      // Butter chicken and its paneer cousin.
      { protein: ['chicken', 'paneer'], sauce: ['butter'], veg: ['none'], spice: ['makhani'], finish: ['fenugreek', 'cilantro'] },
      // Thai.
      { protein: ['chicken', 'shrimp', 'tofu', 'beef'], sauce: ['coconut-stock'], veg: ['eggplant', 'bamboo'], spice: ['green', 'red'], finish: ['basil'] },
      // Japanese.
      { protein: ['chicken', 'beef', 'tofu'], sauce: ['roux'], veg: ['roots'], spice: ['ginger-garlic'], finish: ['tonkatsu'] },
      // Rendang.
      { protein: ['beef', 'chicken'], sauce: ['reduced'], veg: ['none'], spice: ['rempah'], finish: ['toasted-coconut'] },
    ],
    not: [],
  },
  versions: [
    { id: 'simple', name: 'Simple chicken curry', cuisines: [], picks: { protein: 'chicken', sauce: 'coconut-tomato', veg: 'spinach', spice: 'powder', finish: 'cilantro' }, about: 'The one to learn first.', recipe: { title: 'Chicken Curry', by: 'Preppy Kitchen', url: 'https://preppykitchen.com/chicken-curry/' } },
    { id: 'green-curry', name: 'Thai green curry', dish: 'green-curry', cuisines: ['thai-cuisine'], picks: { protein: 'chicken', sauce: 'coconut-stock', veg: 'eggplant', spice: 'green', finish: 'basil' }, about: 'More sauce than anything else, and thin. The paste is fried in coconut milk instead of oil.', recipe: { title: 'Authentic Thai Green Curry Chicken', by: 'Hot Thai Kitchen', url: 'https://hot-thai-kitchen.com/green-curry-new-2/' }, video: { title: 'This Thai Green Curry Is My Best One Yet!', by: 'Hot Thai Kitchen', url: 'https://www.youtube.com/watch?v=LIbKVpBQKJI' } },
    { id: 'chana-masala', name: 'Chana masala', cuisines: ['north-indian-cuisine', 'indian-cuisine'], picks: { protein: 'chickpeas', sauce: 'tomato', veg: 'onion', spice: 'chana', finish: 'cilantro' }, about: 'No coconut and no cream. Tomato cooks down with the spices until it’s thick.', recipe: { title: 'Chana Masala', by: 'Hebbar’s Kitchen', url: 'https://hebbarskitchen.com/chana-masala-recipe-chickpea-masala/' }, video: { title: 'Restaurant Style Chana Masala', by: 'Hebbar’s Kitchen', url: 'https://www.youtube.com/watch?v=EL9X-P98m2Q' } },
    { id: 'butter-chicken', name: 'Butter chicken', dish: 'butter-chicken', cuisines: ['punjabi-cuisine', 'indian-cuisine'], picks: { protein: 'chicken', sauce: 'butter', veg: 'none', spice: 'makhani', finish: 'fenugreek' }, about: 'The chicken sits in yogurt and spices first. The sauce is half cream, and there’s less of it.', recipe: { title: 'Butter Chicken', by: 'Hot Thai Kitchen', url: 'https://hot-thai-kitchen.com/butter-chicken/' }, video: { title: 'Butter Chicken', by: 'RecipeTin Eats', url: 'https://www.youtube.com/watch?v=shwVCPAxU5E' } },
    { id: 'japanese-curry', name: 'Japanese curry', cuisines: ['japanese-cuisine'], picks: { protein: 'chicken', sauce: 'roux', veg: 'roots', spice: 'ginger-garlic', finish: 'tonkatsu' }, about: 'More potato and carrot than meat, in a thick, slightly sweet gravy. The flour in the roux does that.', recipe: { title: 'Japanese Curry from Scratch', by: 'No Recipes', url: 'https://norecipes.com/japanese-curry-scratch/' }, video: { title: 'Japanese Curry Rice', by: 'Chopstick Chronicles', url: 'https://www.youtube.com/watch?v=34V7EfgOi8c' } },
    { id: 'rendang', name: 'Beef rendang', dish: 'rendang', cuisines: ['indonesian-cuisine', 'padang-food'], picks: { protein: 'beef', sauce: 'reduced', veg: 'none', spice: 'rempah', finish: 'toasted-coconut' }, about: 'The sauce cooks away until the beef fries in the coconut oil it leaves. It’s dry when it’s done.', recipe: { title: 'Beef Rendang', by: 'Rasa Malaysia', url: 'https://rasamalaysia.com/beef-rendang-recipe-rendang-daging/' }, video: { title: 'Beef Rendang', by: 'RecipeTin Eats', url: 'https://www.youtube.com/watch?v=pHS9FS2O8Ng' } },
  ],
  cues: ['You can smell the spices before the liquid goes in.', 'Little beads of oil show on top. That means the spices are cooked.', 'The sauce tastes round, not dusty.', 'It coats the rice without drowning it.'],
  fixes: [
    { problem: 'It tastes dusty or raw.', fix: 'The spices didn’t fry long enough. Fry a little more in oil in a small pan and stir that in.' },
    { problem: 'It’s too hot.', fix: 'More coconut milk, cream or yogurt. Water spreads the heat around without calming it.' },
    { problem: 'It’s flat.', fix: 'Salt first, then lemon, lime or tamarind.' },
    { problem: 'It’s too thin.', fix: 'Simmer it with the lid off, or crush some of the chickpeas or potato into it.' },
    { problem: 'The yogurt or cream split.', fix: 'It got too hot. It still tastes fine. Next time add it over low heat.' },
  ],
  related: [
    { name: 'Tempering spices', note: 'Waking up whole spices in fat.', href: `${T}tempering-spices/` },
    { name: 'Bhuna', note: 'Frying a sauce down until the oil comes out.', href: `${T}bhuna/` },
    { name: 'Curry powder', note: 'Make your own.', href: `${B}curry-powder/` },
    { name: 'Rice', note: 'How much water for how much rice.', href: `${R}rice/` },
  ],
  sources: [wp('Curry')],
};
