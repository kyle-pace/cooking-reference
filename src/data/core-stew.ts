// Stew as a core recipe. Every amount is for six, compared with two published recipes for each
// version (src/data/core-recipes.ts says how the ratio is worked out).
import { i, type CoreRecipe } from './core-types';
import { B, R, T, wp } from './types';

export const stew: CoreRecipe = {
  slug: 'stew',
  name: 'Stew',
  summary: 'Equal parts meat, vegetables and liquid, and enough time.',
  serves: 6,
  prep: 25,
  whole: 1,
  against: 'meat',
  slide: {
    part: 'liquid',
    label: 'Parts liquid to 1 part meat',
    hint: 'Half a part is a braise. One is a stew. At two it’s closer to soup.',
    range: [0.5, 2],
  },
  why: [
    'The liquid only has to come up around everything. More of it means a thinner gravy, since the same meat has more water to flavor.',
    'The vegetables are where stews part ways. Adobo has none. Irish stew has twice as much potato and onion as lamb.',
  ],
  parts: [
    {
      key: 'meat',
      name: 'Meat or beans',
      ratioName: 'meat or beans',
      what: 'Tough, cheap cuts are the right ones. They have the collagen that turns a thin broth silky.',
      options: [
        { id: 'beef', name: 'Beef chuck', does: 'The usual one. Skip lean stew meat, it goes dry.', items: [i('Beef chuck, in 1½-inch cubes', 2, 'lb', 900), i('Salt', 1.5, 'tsp'), i('Neutral oil', 2, 'tbsp')], step: { lead: 'Brown the beef.', text: 'Dry it, salt it and brown it well in hot oil, in batches so it sears. It doesn’t need to cook through. Take it out.' }, min: 90 },
        { id: 'lamb', name: 'Lamb shoulder', does: 'Richer, and a little sweet. Trim the big pieces of fat.', items: [i('Lamb shoulder, in 1½-inch cubes', 2, 'lb', 900), i('Salt', 1.5, 'tsp'), i('Neutral oil', 2, 'tbsp')], step: { lead: 'Brown the lamb.', text: 'Dry it, salt it and brown it in hot oil, in batches. Take it out and pour off all but a spoonful of the fat.' }, min: 90 },
        { id: 'pork', name: 'Pork shoulder', does: 'Mild, and it stays juicy.', items: [i('Pork shoulder, in 1½-inch cubes', 2, 'lb', 900), i('Salt', 1.5, 'tsp'), i('Neutral oil', 2, 'tbsp')], step: { lead: 'Brown the pork.', text: 'Dry it, salt it and brown it in hot oil, in batches. Take it out.' }, min: 90 },
        { id: 'chicken', name: 'Chicken thighs, on the bone', does: 'Done in under an hour. The bones and skin make up for the short time.', items: [i('Chicken thighs, bone in and skin on', 2.5, 'lb', 1130), i('Salt', 1, 'tsp'), i('Neutral oil', 1, 'tbsp')], step: { lead: 'Brown the chicken.', text: 'Start it skin side down in a little oil and leave it until the skin is deep gold, about 8 minutes. Turn it for a minute, then take it out.' }, min: 20 },
        { id: 'beans', name: 'White beans and mushrooms', does: 'No meat. The mushrooms do the browning.', items: [i('White beans, cooked and drained', 3, 'cup', 500), i('Mushrooms, in thick slices', 1, 'lb', 450), i('Olive oil', 3, 'tbsp'), i('Salt', 1, 'tsp')], step: { lead: 'Brown the mushrooms.', text: 'Fry them in the oil until their water is gone and they’re dark at the edges, about 10 minutes. Take them out and keep the beans with them.' }, min: 15, link: { name: 'Cooking dried beans', href: `${T}cooking-dried-beans/` } },
      ],
    },
    {
      key: 'veg',
      name: 'Vegetables',
      ratioName: 'vegetables',
      what: 'Onion goes in early and melts. The rest goes in late enough to keep its shape.',
      options: [
        { id: 'roots', name: 'Potatoes, carrots and onion', does: 'A whole dinner in one pot.', items: [i('Onion, chopped', 1, 'large', 220), i('Carrots, in thick rounds', 3, 'medium', 195), i('Waxy potatoes, in chunks', 1, 'lb', 450)], step: { lead: 'Add the carrots and potatoes.', text: 'Beef, lamb and pork want about 1¼ hours before this. Anything else is ready for them now. Simmer until they’re tender, about 40 minutes.' }, min: 40 },
        { id: 'greens', name: 'Onion, carrots and kale', does: 'Lighter, and good with bread instead of potatoes.', items: [i('Onions, chopped', 2, 'medium', 300), i('Carrots, in thick rounds', 5, 'medium', 325), i('Kale, stems out, torn', 1, 'bunch', 200, 'bunches')], step: { lead: 'Add the carrots, then the kale.', text: 'Beef, lamb and pork want about 1¼ hours before this. Anything else is ready for them now. Simmer the carrots for 25 minutes, then stir in the kale for the last 10.' }, min: 35 },
        { id: 'peppers', name: 'Onions, peppers, tomato and potatoes', does: 'More vegetables than meat. The peppers and tomato fall apart into the sauce.', items: [i('Onions, chopped', 2, 'medium', 300), i('Bell peppers, in squares', 2, 'medium', 300), i('Tomatoes, in wedges', 2, 'medium', 250), i('Carrots, in rounds', 2, 'medium', 130), i('Potatoes, in small cubes', 2, 'medium', 350)], step: { lead: 'Add the peppers and tomato, then the potatoes.', text: 'Peppers and tomato go in as soon as the liquid does. Beef and pork want about 1¼ hours before the carrots and potatoes, chicken none. Then simmer 30 minutes more.' }, min: 35 },
        { id: 'mushrooms', name: 'Carrots, small onions and mushrooms', does: 'Kept whole, so they look like something. Fry the mushrooms on their own or they stew.', items: [i('Pearl onions, peeled', 1.5, 'cup', 200), i('Carrots, in thick rounds', 4, 'medium', 260), i('Cremini mushrooms, quartered', 12, 'oz', 340), i('Butter', 2, 'tbsp')], step: { lead: 'Add the onions, carrots and mushrooms.', text: 'Give beef 1¼ hours before this, chicken none. Brown the mushrooms in the butter in another pan, add everything to the pot and simmer until the carrots are tender, about 40 minutes.' }, min: 40 },
        { id: 'potato-onion', name: 'A lot of potato and onion', does: 'Some of the potato breaks down, and that’s your thickener.', items: [i('Onions, in thick slices', 2, 'large', 440), i('Carrots, in chunks', 4, 'medium', 260), i('Potatoes, in thick slices', 2, 'lb', 900)], step: { lead: 'Add the carrots and potatoes.', text: 'Give the meat about an hour first. Then simmer until the potatoes are soft at the edges, about 45 minutes.' }, min: 45 },
        { id: 'chickpeas', name: 'Onion, chickpeas and dried apricots', does: 'Sweet against the spices. Prunes or raisins work too.', items: [i('Onion, sliced', 1, 'large', 220), i('Chickpeas, cooked and drained', 1.5, 'cup', 250), i('Dried apricots, halved', 0.75, 'cup', 110)], step: { lead: 'Add the chickpeas and apricots.', text: 'Give beef or lamb 1½ hours before this, chicken none. Simmer about 30 minutes, until the apricots are plump.' }, min: 30 },
        { id: 'garlic', name: 'Only garlic', does: 'Ten cloves and nothing else. Have a vegetable on the side.', items: [i('Garlic, crushed', 10, 'clove', undefined, 'cloves')], min: 0 },
      ],
    },
    {
      key: 'liquid',
      name: 'Liquid',
      ratioName: 'liquid',
      what: 'It should come up around the food, not float it.',
      options: [
        { id: 'stock', name: 'Stock', does: 'Plain and savory. Low salt, because it cooks down.', items: [i('Low-salt stock', 4, 'cup', 950)], step: { lead: 'Pour in the stock.', text: 'Scrape up everything stuck to the pot. Put the meat or beans back, bring it to a bare simmer and cover.' }, min: 5, link: { name: 'How to make stock', href: `${R}stock/` } },
        { id: 'wine', name: 'Red wine and stock', does: 'Darker and a little sharp. Any dry red you’d drink.', items: [i('Dry red wine', 2, 'cup', 480), i('Low-salt stock', 2, 'cup', 475)], step: { lead: 'Pour in the wine, then the stock.', text: 'Let the wine boil for 5 minutes while you scrape the pot. Add the stock, put the meat or beans back, bring it to a bare simmer and cover.' }, min: 10, link: { name: 'Deglazing', href: `${T}deglazing/` } },
        { id: 'stout', name: 'Stout and stock', does: 'Bitter and malty. It mellows as it cooks.', items: [i('Stout', 1.5, 'cup', 360), i('Low-salt stock', 2.5, 'cup', 590)], step: { lead: 'Pour in the stout, then the stock.', text: 'Let the foam settle and scrape the pot. Put the meat back, bring it to a bare simmer and cover.' }, min: 5 },
        { id: 'little', name: 'A little stock', does: 'The meat gives up its own juice, so you end with a thick sauce.', items: [i('Low-salt chicken stock', 2, 'cup', 475)], step: { lead: 'Pour in the stock.', text: 'Scrape the pot and put the meat back, skin up if it has skin. Bring it to a bare simmer and cover.' }, min: 5 },
        { id: 'soy-vinegar', name: 'Soy sauce, vinegar and water', does: 'Salty and sour. Leave the vinegar alone until it has boiled a minute, so it loses its raw edge.', items: [i('Water', 1.25, 'cup', 295), i('Soy sauce', 0.33, 'cup', 95), i('White or cane vinegar', 0.33, 'cup', 80), i('Sugar', 2, 'tsp')], step: { lead: 'Pour in the soy sauce, vinegar and water.', text: 'Put the meat back and bring it to a boil without stirring. After a minute add the sugar, turn it down and cover. Chicken takes about 35 minutes, pork about 1½ hours.' }, min: 20 },
      ],
    },
    {
      key: 'base',
      name: 'Flavor base',
      what: 'Fried in what the meat left behind. It decides which stew you’re making.',
      options: [
        { id: 'classic', name: 'Garlic, tomato paste, flour and thyme', does: 'The flour thickens it and the paste makes it brown.', items: [i('Garlic, minced', 4, 'clove', undefined, 'cloves'), i('Tomato paste', 2, 'tbsp'), i('Flour', 0.25, 'cup'), i('Thyme', 4, 'sprig', undefined, 'sprigs'), i('Bay leaves', 2, '')], step: { lead: 'Soften the onion and build the base.', text: 'Cook any chopped onion in the same pot for 5 minutes. Stir in the garlic, tomato paste and flour until they smell toasty, about a minute, then the thyme and bay.' }, min: 7 },
        { id: 'paprika', name: 'Paprika, garlic and caraway', does: 'Paprika is the main ingredient here, so open a fresh tin. It burns fast.', items: [i('Sweet Hungarian paprika', 0.25, 'cup'), i('Garlic, minced', 5, 'clove', undefined, 'cloves'), i('Caraway seeds', 1, 'tsp'), i('Bay leaf', 1, '')], step: { lead: 'Soften the onions, then add the paprika.', text: 'Cook the onions in the same pot until golden, about 8 minutes. Take it off the heat, stir in the garlic, paprika, caraway and bay, and go straight on to the liquid.' }, min: 9 },
        { id: 'bacon', name: 'Bacon, garlic, tomato paste and flour', does: 'Smoky and deep. The bacon fat replaces some of the oil.', items: [i('Thick bacon, in strips', 6, 'oz'), i('Garlic, minced', 3, 'clove', undefined, 'cloves'), i('Tomato paste', 2, 'tbsp'), i('Flour', 0.25, 'cup'), i('Thyme', 4, 'sprig', undefined, 'sprigs'), i('Bay leaves', 2, '')], step: { lead: 'Crisp the bacon and build the base.', text: 'Fry the bacon in the same pot until it’s brown, with any chopped onion. Stir in the garlic, tomato paste and flour for a minute, then the thyme and bay.' }, min: 9 },
        { id: 'plain', name: 'Thyme and bay', does: 'Nothing to hide behind, so the lamb has to be good.', items: [i('Thyme', 4, 'sprig', undefined, 'sprigs'), i('Bay leaf', 1, ''), i('Black pepper', 1, 'tsp')], step: { lead: 'Soften the onions.', text: 'Cook them in the same pot for 5 minutes with the thyme, bay and pepper.' }, min: 6 },
        { id: 'ras', name: 'Ras el hanout, cinnamon and garlic', does: 'Warm and sweet, not hot.', items: [i('Ras el hanout', 4, 'tsp'), i('Cinnamon stick', 1, '', undefined), i('Garlic, minced', 3, 'clove', undefined, 'cloves')], step: { lead: 'Soften the onion, then toast the spices.', text: 'Cook the onion in the same pot for 5 minutes. Add the garlic, ras el hanout and cinnamon and stir for 30 seconds.' }, min: 6, link: { name: 'Ras el hanout', href: `${B}ras-el-hanout/` } },
        { id: 'bay-pepper', name: 'Bay and whole peppercorns', does: 'With the garlic, that’s all the seasoning it gets.', items: [i('Bay leaves', 3, ''), i('Black peppercorns', 1, 'tsp')], step: { lead: 'Fry the garlic.', text: 'Stir the garlic in the same pot until it’s pale gold, then add the bay and peppercorns.' }, min: 2 },
      ],
    },
    {
      key: 'finish',
      name: 'Finish',
      what: 'A long simmer dulls everything. Something fresh or sour wakes it up.',
      options: [
        { id: 'parsley', name: 'Parsley', does: 'Fresh and green, and that’s enough.', items: [i('Parsley, chopped', 0.25, 'cup')], step: { lead: 'Finish it.', text: 'Turn off the heat, let it sit 10 minutes and stir in the parsley.' }, min: 10 },
        { id: 'vinegar', name: 'Parsley and a splash of vinegar', does: 'Cuts the fat. You shouldn’t be able to taste vinegar, only notice it’s better.', items: [i('Parsley, chopped', 0.25, 'cup'), i('Red wine vinegar', 1, 'tbsp')], step: { lead: 'Finish it.', text: 'Turn off the heat, let it sit 10 minutes and stir in the vinegar and parsley.' }, min: 10 },
        { id: 'sour-cream', name: 'Sour cream', does: 'Cool and tangy against the paprika. Spoon it on in the bowl.', items: [i('Sour cream', 0.5, 'cup')], step: { lead: 'Finish it.', text: 'Turn off the heat and let it sit 10 minutes. Put a spoonful of sour cream on each bowl.' }, min: 10 },
        { id: 'preserved-lemon', name: 'Preserved lemon, almonds and cilantro', does: 'Salty, crunchy and bright.', items: [i('Preserved lemon peel, chopped', 1, 'tbsp'), i('Almonds, toasted', 0.33, 'cup'), i('Cilantro, chopped', 2, 'tbsp')], step: { lead: 'Finish it.', text: 'Stir in the preserved lemon, then top it with the almonds and cilantro.' }, min: 2 },
        { id: 'reduce', name: 'Boil it down', does: 'Nothing added. The sauce goes dark and sticks to the meat.', items: [], step: { lead: 'Boil the sauce down.', text: 'Take off the lid, turn up the heat and boil until it coats the meat, about 10 minutes.' }, min: 10 },
      ],
    },
  ],
  order: ['meat', 'base', 'liquid', 'veg', 'finish'],
  last: { lead: 'Check it’s done.', text: 'Beef, lamb and pork are ready when a fork twists in them easily. If they’re tough they need longer, not hotter. Chicken should read 165°F (74°C). Taste for salt.' },
  sizes: [4, 6, 8],
  goes: {
    kinds: [
      // The everyday pot: anything browned, with a floury base. Stock or wine.
      { meat: ['beef', 'lamb', 'pork', 'chicken', 'beans'], veg: ['roots', 'greens', 'mushrooms'], liquid: ['stock', 'wine'], base: ['classic', 'bacon'], finish: ['parsley', 'vinegar'] },
      // Irish: potatoes do the thickening, or stout and flour.
      { meat: ['beef', 'lamb'], veg: ['roots', 'potato-onion'], liquid: ['stout', 'stock'], base: ['classic', 'plain'], finish: ['parsley'] },
      // Hungarian.
      { meat: ['beef', 'pork', 'chicken', 'beans'], veg: ['peppers'], liquid: ['stock'], base: ['paprika'], finish: ['parsley', 'sour-cream'] },
      // Moroccan.
      { meat: ['chicken', 'lamb', 'beef'], veg: ['chickpeas', 'roots'], liquid: ['little'], base: ['ras'], finish: ['preserved-lemon', 'parsley'] },
      // Filipino.
      { meat: ['chicken', 'pork'], veg: ['garlic'], liquid: ['soy-vinegar'], base: ['bay-pepper'], finish: ['reduce'] },
    ],
    // The beans already come with mushrooms, and they're there so there's no meat in the pot.
    not: [{ meat: 'beans', veg: 'mushrooms' }, { meat: 'beans', base: 'bacon' }],
  },
  versions: [
    { id: 'simple', name: 'Simple beef stew', cuisines: [], picks: { meat: 'beef', veg: 'roots', liquid: 'stock', base: 'classic', finish: 'parsley' }, about: 'The one to learn first.', recipe: { title: 'Beef Stew', by: 'RecipeTin Eats', url: 'https://www.recipetineats.com/beef-stew/' }, video: { title: 'Beef Stew', by: 'RecipeTin Eats', url: 'https://www.youtube.com/watch?v=-lbpBgJazDU' } },
    { id: 'goulash', name: 'Goulash', dish: 'goulash', cuisines: ['hungarian-cuisine'], picks: { meat: 'beef', veg: 'peppers', liquid: 'stock', base: 'paprika', finish: 'parsley' }, about: 'A quarter cup of paprika, and more vegetables than beef. No flour, so it’s loose, somewhere between a stew and a soup.', recipe: { title: 'Goulash', by: 'RecipeTin Eats', url: 'https://www.recipetineats.com/hungarian-goulash-recipe/' }, video: { title: 'Hungarian Goulash', by: 'RecipeTin Eats', url: 'https://www.youtube.com/watch?v=-C_J958HyGU' } },
    { id: 'bourguignon', name: 'Beef bourguignon', cuisines: ['french-cuisine'], picks: { meat: 'beef', veg: 'mushrooms', liquid: 'wine', base: 'bacon', finish: 'parsley' }, about: 'Half the liquid is red wine. The potatoes are gone, and mushrooms and small onions take their place.', recipe: { title: 'Classic French Beef Bourguignon', by: 'Pardon Your French', url: 'https://www.pardonyourfrench.com/classic-french-beef-bourguignon/' }, video: { title: 'Beef Bourguignon', by: 'RecipeTin Eats', url: 'https://www.youtube.com/watch?v=hliD8Z6xa-g' } },
    { id: 'irish-stew', name: 'Irish stew', cuisines: ['irish-cuisine'], picks: { meat: 'lamb', veg: 'potato-onion', liquid: 'stock', base: 'plain', finish: 'parsley' }, about: 'Mostly potato. There’s no flour and no tomato, and the potatoes thicken it by falling apart.', recipe: { title: 'Classic Irish Stew', by: 'Lana’s Cooking', url: 'https://www.lanascooking.com/irish-stew/' } },
    { id: 'tagine', name: 'Chicken tagine', dish: 'tagine', cuisines: ['moroccan-cuisine'], picks: { meat: 'chicken', veg: 'chickpeas', liquid: 'little', base: 'ras', finish: 'preserved-lemon' }, about: 'Half the liquid, because a tagine cooks mostly in its own steam. Fruit goes in with the vegetables.', recipe: { title: 'Chicken Tagine with Apricots', by: 'Amira’s Pantry', url: 'https://amiraspantry.com/chicken-tagine-with-apricots/' }, video: { title: 'Moroccan Chicken Tagine', by: 'RecipeTin Eats', url: 'https://www.youtube.com/watch?v=R8fyTivC6lM' } },
    { id: 'adobo', name: 'Chicken adobo', dish: 'adobo-filipino-dish', cuisines: ['filipino-cuisine'], picks: { meat: 'chicken', veg: 'garlic', liquid: 'soy-vinegar', base: 'bay-pepper', finish: 'reduce' }, about: 'Meat and liquid, and that’s all. Vinegar and soy sauce do the work of the stock, the salt and the vegetables.', recipe: { title: 'Chicken Adobo', by: 'Panlasang Pinoy', url: 'https://panlasangpinoy.com/filipino-chicken-adobo-recipe/' }, video: { title: 'Simple Filipino Chicken Adobo', by: 'J. Kenji López-Alt', url: 'https://www.youtube.com/watch?v=ZdxSPFt4oxk' } },
  ],
  cues: ['The surface barely moves. A rolling boil makes meat stringy.', 'A fork goes into the meat and twists.', 'The sauce coats a spoon.', 'It tastes better the next day.'],
  fixes: [
    { problem: 'The meat is tough.', fix: 'It isn’t done. Cover it and give it another 30 minutes, then check again.' },
    { problem: 'It’s thin.', fix: 'Take off the lid and simmer it down, or mash a few of the potatoes into it.' },
    { problem: 'It tastes flat.', fix: 'A spoonful of vinegar first, then salt.' },
    { problem: 'It’s greasy.', fix: 'Skim it, or chill it overnight and lift the fat off cold.' },
    { problem: 'The vegetables went to mush.', fix: 'Cut them bigger and add them later next time.' },
  ],
  related: [
    { name: 'Stewing', note: 'The technique, step by step.', href: `${T}stewing/` },
    { name: 'Braising', note: 'Bigger pieces and less liquid.', href: `${T}braising/` },
    { name: 'Braising times', note: 'How long each cut takes.', href: '/charts/braising-and-steaming/#braising' },
    { name: 'Soup', note: 'Where stew goes when you add liquid.', href: '/core/soup/' },
  ],
  sources: [wp('Stew', 'Q2920963')],
};
