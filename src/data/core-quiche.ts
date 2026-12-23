// Quiche as a core recipe: eggs set with some liquid and a filling, which is also a frittata, a
// Spanish tortilla, a kuku and a chawanmushi. Every amount fills one pan (or a cup each) for six,
// compared with two published recipes for each version.
import { i, type CoreRecipe } from './core-types';
import { R, T, wp } from './types';

export const quiche: CoreRecipe = {
  slug: 'quiche',
  name: 'Quiche',
  summary: 'One part egg, two parts milk or cream, one and a half parts filling.',
  serves: 6,
  prep: 20,
  whole: 1,
  against: 'eggs',
  slide: {
    part: 'filling',
    label: 'Parts filling to 1 part egg',
    hint: 'Under one is mostly custard. Two is packed full. If it won’t all fit in the pan, bake the rest in a small dish.',
    range: [0.5, 2.5],
  },
  why: [
    'One egg sets about twice its weight in milk or cream into something soft that still slices. Add more liquid and you need a spoon. Take it away and you have a frittata.',
    'The filling has to be cooked and dry before it goes in. Any water left in it leaks into the custard.',
  ],
  parts: [
    {
      key: 'eggs',
      name: 'Eggs',
      ratioName: 'egg',
      what: 'They hold it together. A large egg is about 50 g without its shell.',
      options: [
        { id: 'four', name: 'Four eggs', does: 'Enough to set a custard, or to hold a pan of herbs together.', items: [i('Large eggs', 4, '', 200), i('Salt', 0.5, 'tsp')], step: { lead: 'Whisk the eggs and salt.', text: 'Stop when they’re one even yellow. Foam makes holes.' }, min: 1 },
        { id: 'eight', name: 'Eight eggs', does: 'When egg is the main thing, not the glue.', items: [i('Large eggs', 8, '', 400), i('Salt', 0.75, 'tsp')], step: { lead: 'Whisk the eggs and salt.', text: 'Stop when they’re one even yellow.' }, min: 1 },
        { id: 'three', name: 'Three eggs', does: 'As few as will set. You need a spoon for this one.', items: [i('Large eggs', 3, '', 150)], step: { lead: 'Stir the eggs.', text: 'Use chopsticks or a fork and keep it slow, so you don’t make bubbles.' }, min: 1 },
      ],
    },
    {
      key: 'liquid',
      name: 'Liquid',
      ratioName: 'liquid',
      what: 'What makes it soft. More fat makes it richer, and more liquid makes it looser.',
      options: [
        { id: 'half', name: 'Half-and-half', does: 'Soft and rich, and it still slices. Half milk and half cream is the same thing.', items: [i('Half-and-half', 1.75, 'cup', 420)], step: { lead: 'Whisk in the half-and-half.', text: 'Mix until there are no streaks of egg.' }, min: 1, link: { name: 'The custard ratio', href: `${R}custard/` } },
        { id: 'cream', name: 'Cream, with some milk', does: 'The richest one. A thin slice is enough.', items: [i('Heavy cream', 1.25, 'cup', 300), i('Whole milk', 0.5, 'cup', 120)], step: { lead: 'Whisk in the cream and milk.', text: 'Mix until there are no streaks of egg.' }, min: 1 },
        { id: 'milk', name: 'Whole milk', does: 'Lighter, and a little wobblier.', items: [i('Whole milk', 1.75, 'cup', 420)], step: { lead: 'Whisk in the milk.', text: 'Mix until there are no streaks of egg.' }, min: 1 },
        { id: 'splash', name: 'A splash of milk', does: 'Only loosens the eggs. It’s too little to count.', items: [i('Milk', 0.25, 'cup')], step: { lead: 'Whisk in the milk.', text: 'It keeps the eggs tender.' }, min: 1 },
        { id: 'dashi', name: 'Dashi', does: 'Three times as much as egg, so it barely holds. It tastes of the sea.', items: [i('Dashi, cooled', 2, 'cup', 480)], step: { lead: 'Stir in the dashi and strain it.', text: 'It has to be cool, or it starts cooking the eggs. The strainer is what makes it smooth.' }, min: 3, link: { name: 'How to make dashi', href: `${R}dashi/` } },
        { id: 'stock', name: 'Light chicken stock', does: 'Rounder than dashi, and just as soft.', items: [i('Chicken stock, cooled', 2, 'cup', 480)], step: { lead: 'Stir in the stock and strain it.', text: 'It has to be cool, or it starts cooking the eggs.' }, min: 3 },
        { id: 'none', name: 'None', does: 'All egg. It sets firm enough to pick up.', items: [], min: 0 },
      ],
    },
    {
      key: 'filling',
      name: 'Filling',
      ratioName: 'filling',
      what: 'Whatever’s in the fridge, cooked until it’s dry.',
      options: [
        { id: 'spinach', name: 'Spinach and onion', does: 'The easy one. Squeeze the spinach, then squeeze it again.', items: [i('Frozen spinach, 10 oz box, thawed and squeezed dry', 1, 'box', 170, 'boxes'), i('Onion, chopped', 1, 'small', 110), i('Butter', 1, 'tbsp')], step: { lead: 'Cook the filling.', text: 'Soften the onion in the butter, about 8 minutes. Stir in the spinach until any water is gone. Let it cool a little.' }, min: 10 },
        { id: 'bacon', name: 'Bacon and onion', does: 'Smoky and salty. Go easy on any other salt.', items: [i('Bacon, in short strips', 7, 'oz', 200), i('Onion, chopped', 0.5, 'medium', 75)], step: { lead: 'Cook the filling.', text: 'Fry the bacon until it’s lightly golden. Pour off most of the fat, then soften the onion in the rest. Drain it on paper towels.' }, min: 12 },
        { id: 'mushroom', name: 'Mushrooms and onion', does: 'Deep and savory. They hold a lot of water, so give them time.', items: [i('Mushrooms, sliced', 8, 'oz', 225), i('Onion, sliced', 0.5, 'medium', 75), i('Butter', 2, 'tbsp')], step: { lead: 'Cook the filling.', text: 'Fry the mushrooms and onion in the butter until the water has cooked off and they’ve browned, about 10 minutes.' }, min: 12 },
        { id: 'broccoli', name: 'Broccoli and onion', does: 'A bit of bite. Good with cheddar.', items: [i('Broccoli, in tiny florets', 3, 'cup', 210), i('Onion, chopped', 0.5, 'medium', 75), i('Olive oil', 1, 'tbsp')], step: { lead: 'Cook the filling.', text: 'Soften the onion in the oil. Add the broccoli and a splash of water, cover for 3 minutes, then uncover until it’s dry.' }, min: 10 },
        { id: 'peppers', name: 'Peppers, onion and spinach', does: 'Sweet and bright.', items: [i('Red bell pepper, chopped', 1, 'large', 170), i('Red onion, chopped', 0.5, 'medium', 75), i('Baby spinach', 2, 'cup', 60), i('Olive oil', 2, 'tbsp')], step: { lead: 'Cook the filling.', text: 'Soften the pepper and onion in the oil, about 8 minutes. Stir in the spinach until it wilts and the pan is dry.' }, min: 10 },
        { id: 'potato', name: 'Potatoes and onion', does: 'Twice as much as egg. They stew in the oil until they’re soft, and don’t brown.', items: [i('Waxy potatoes, peeled and sliced thin', 1.5, 'lb', 680), i('Onion, sliced', 1, 'medium', 150), i('Olive oil', 0.5, 'cup')], step: { lead: 'Cook the filling.', text: 'Stew the potatoes and onion in the oil over medium-low heat, turning them gently, until a knife goes through, about 20 minutes. Drain them and keep the oil.' }, min: 25 },
        { id: 'herbs', name: 'Herbs and leek', does: 'As much herb as egg. It should look like too much green.', items: [i('Parsley, chopped fine', 1, 'cup', 60), i('Cilantro, chopped fine', 1, 'cup', 45), i('Dill, chopped fine', 1, 'cup', 35), i('Leek, green part, chopped fine', 1, '', 90)], step: { lead: 'Chop the herbs.', text: 'Wash them first and dry them well. Wet herbs make it fall apart.' }, min: 10 },
        { id: 'shrimp', name: 'Shrimp and shiitake', does: 'A couple of good bites hidden in each cup.', items: [i('Shrimp, peeled, cut in half', 5, 'oz', 150), i('Shiitake mushrooms, sliced thin', 3, '', 60)], step: { lead: 'Divide the filling.', text: 'Put the shrimp and mushrooms in six small heatproof cups.' }, min: 3 },
        { id: 'chicken', name: 'Chicken and shiitake', does: 'Cut it small, so it’s cooked when the custard is.', items: [i('Boneless chicken thigh, in half-inch pieces', 5, 'oz', 150), i('Shiitake mushrooms, sliced thin', 3, '', 60)], step: { lead: 'Divide the filling.', text: 'Put the chicken and mushrooms in six small heatproof cups. Check a piece at the end: it should be 165°F (74°C).' }, min: 3 },
      ],
    },
    {
      key: 'season',
      name: 'Cheese and seasoning',
      what: 'Most of the salt comes from here.',
      options: [
        { id: 'gruyere', name: 'Gruyère and nutmeg', does: 'Nutty and savory. Swiss cheese is close.', items: [i('Gruyère, grated', 4, 'oz'), i('Black pepper', 0.25, 'tsp'), i('Nutmeg, a pinch', 0.13, 'tsp')], step: { lead: 'Stir in the cheese and seasoning.', text: 'Add the filling too, and mix it through.' }, min: 1 },
        { id: 'cheddar', name: 'Sharp cheddar and mustard', does: 'Tangy. The mustard wakes it up.', items: [i('Sharp cheddar, grated', 4, 'oz'), i('Dijon mustard', 2, 'tsp'), i('Black pepper', 0.25, 'tsp')], step: { lead: 'Stir in the cheese and mustard.', text: 'Add the filling too, and mix it through.' }, min: 1 },
        { id: 'feta', name: 'Feta and oregano', does: 'Salty pockets that don’t melt away.', items: [i('Feta, crumbled', 3, 'oz'), i('Dried oregano', 0.5, 'tsp'), i('Black pepper', 0.25, 'tsp')], step: { lead: 'Stir in the feta and oregano.', text: 'Add the filling too, and mix it through.' }, min: 1 },
        { id: 'plain', name: 'Just salt and pepper', does: 'Nothing to hide behind. Use good oil.', items: [i('Salt, for the filling', 0.5, 'tsp'), i('Black pepper', 0.25, 'tsp')], step: { lead: 'Fold in the filling.', text: 'Season it, stir it into the eggs while it’s still warm and let it sit 10 minutes.' }, min: 10 },
        { id: 'persian', name: 'Turmeric, walnuts and barberries', does: 'Earthy, crunchy and sour. Dried cranberries, chopped, can stand in for barberries.', items: [i('Turmeric', 0.25, 'tsp'), i('Salt', 0.5, 'tsp'), i('Flour', 1, 'tbsp'), i('Walnuts, chopped', 0.33, 'cup'), i('Dried barberries, rinsed', 0.33, 'cup')], step: { lead: 'Stir it all together.', text: 'Mix the turmeric, salt and flour into the eggs, then fold in the herbs, walnuts and barberries. It’s a thick green batter.' }, min: 2 },
        { id: 'soy', name: 'Light soy sauce and mirin', does: 'Only a little. The liquid is the flavor.', items: [i('Light soy sauce', 0.75, 'tsp'), i('Mirin', 1.5, 'tsp'), i('Salt', 0.75, 'tsp')], step: { lead: 'Season it and pour.', text: 'Stir in the soy sauce, mirin and salt. Pour it over the filling and pop any bubbles.' }, min: 1 },
      ],
    },
    {
      key: 'cook',
      name: 'Crust and heat',
      what: 'Gentle heat, and out before you think it’s done.',
      options: [
        { id: 'crust', name: 'In a pie crust, baked', does: 'Bake the crust first, or the bottom stays raw.', items: [i('Pie crust, for a deep 9-inch dish', 1, '')], early: { lead: 'Bake the crust.', text: 'Line the dish, chill it, then cover it with parchment and dried beans. Bake at 375°F (190°C) for 20 minutes. Take out the beans and bake 15 more, until it looks dry.' }, step: { lead: 'Bake it.', text: 'Pour it into the crust and bake at 350°F (175°C) until the edge is set and the middle still wobbles, 40 to 50 minutes. The center should reach 160°F (71°C). Rest it 15 minutes before you cut it.' }, min: 95, link: { name: 'How to make pie dough', href: `${R}pie-dough/` } },
        { id: 'crustless', name: 'In a buttered dish, baked', does: 'No crust, and an hour less work.', items: [i('Butter, for the dish', 1, 'tbsp')], step: { lead: 'Bake it.', text: 'Pour it into a buttered 9-inch dish and bake at 350°F (175°C) until the middle is just set and reaches 160°F (71°C), 30 to 45 minutes. Rest it 10 minutes.' }, min: 50 },
        { id: 'skillet', name: 'In a skillet, then the oven', does: 'Starts on the stove for a set edge and finishes in the oven. One pan.', items: [i('Olive oil', 1, 'tbsp')], early: { lead: 'Heat the oven to 350°F (175°C).', text: 'You need a 10-inch pan that can go in it.' }, step: { lead: 'Set the edge, then bake.', text: 'Pour it into the hot oiled pan over medium heat and leave it until the sides set, about 3 minutes. Move it to the oven until the middle is just set and reaches 160°F (71°C), 8 to 12 minutes.' }, min: 15 },
        { id: 'flip', name: 'In a pan, flipped', does: 'Brown on both sides. Use a plate, and don’t hesitate.', items: [i('Oil, for the pan', 2, 'tbsp')], step: { lead: 'Cook it, flip it, cook it again.', text: 'Pour it into a hot, oiled 10-inch nonstick pan and cook over medium-low heat until the bottom is golden and the top is nearly set, about 8 minutes. Turn it out onto a plate, slide it back in and cook 5 more, until the middle reaches 160°F (71°C).' }, min: 15 },
        { id: 'steam', name: 'In cups, steamed', does: 'The gentlest heat there is. Too hot and it fills with holes.', items: [], step: { lead: 'Steam it.', text: 'Cover the cups. Steam over boiling water for 3 minutes, then turn it to low, tip the lid open a crack and give it 10 to 12 more. It’s done when a skewer brings up clear juice and it reaches 160°F (71°C).' }, min: 15, link: { name: 'Steaming', href: `${T}steaming/` } },
      ],
    },
  ],
  order: ['filling', 'eggs', 'liquid', 'season', 'cook'],
  last: { lead: 'Let it settle.', text: 'It keeps cooking for a few minutes after the heat is off. Most of these are as good warm as hot.' },
  sizes: [6, 12],
  goes: {
    kinds: [
      // Quiche: a custard that slices.
      { eggs: ['four'], liquid: ['half', 'cream', 'milk'], filling: ['spinach', 'bacon', 'mushroom', 'broccoli', 'peppers'], season: ['gruyere', 'cheddar', 'feta'], cook: ['crust', 'crustless'] },
      // Frittata: mostly egg, in a skillet.
      { eggs: ['eight'], liquid: ['splash', 'none'], filling: ['peppers', 'spinach', 'bacon', 'mushroom', 'broccoli', 'potato'], season: ['feta', 'gruyere', 'cheddar'], cook: ['skillet'] },
      // Spanish tortilla: egg, one vegetable and oil.
      { eggs: ['eight'], liquid: ['none'], filling: ['potato', 'spinach', 'mushroom'], season: ['plain'], cook: ['flip'] },
      // Kuku: herbs held together by egg.
      { eggs: ['four'], liquid: ['none'], filling: ['herbs'], season: ['persian'], cook: ['flip', 'crustless'] },
      // Chawanmushi: stock that just sets.
      { eggs: ['three'], liquid: ['dashi', 'stock'], filling: ['shrimp', 'chicken'], season: ['soy'], cook: ['steam'] },
    ],
    // Bacon and feta are both too salty to share a pan.
    not: [{ filling: 'bacon', season: 'feta' }],
  },
  versions: [
    { id: 'simple', name: 'Simple spinach quiche', cuisines: [], picks: { eggs: 'four', liquid: 'half', filling: 'spinach', season: 'gruyere', cook: 'crust' }, about: 'The one to learn first.', recipe: { title: 'Spinach Quiche', by: 'Baker by Nature', url: 'https://bakerbynature.com/spinach-quiche/' } },
    { id: 'lorraine', name: 'Quiche Lorraine', dish: 'quiche', cuisines: ['french-cuisine'], picks: { eggs: 'four', liquid: 'cream', filling: 'bacon', season: 'gruyere', cook: 'crust' }, about: 'The same ratio, with cream and bacon. Plenty of cooks in France leave out the cheese.', recipe: { title: 'Classic French Quiche Lorraine', by: 'Pardon Your French', url: 'https://www.pardonyourfrench.com/quiche-lorraine/' }, video: { title: 'The Only Quiche Lorraine Recipe You’ll Ever Need', by: 'French Cooking Academy', url: 'https://www.youtube.com/watch?v=-9roYEyakLM' } },
    { id: 'frittata', name: 'Frittata', dish: 'frittata', cuisines: ['italian-cuisine'], picks: { eggs: 'eight', liquid: 'splash', filling: 'peppers', season: 'feta', cook: 'skillet' }, about: 'Take away the crust and nearly all the liquid, and double the eggs. Dinner in half an hour.', recipe: { title: 'Easy Vegetable Frittata', by: 'Unicorns in the Kitchen', url: 'https://www.unicornsinthekitchen.com/vegetable-frittata/' }, video: { title: 'Frittata', by: 'J. Kenji López-Alt', url: 'https://www.youtube.com/watch?v=vaJCT7XbnFM' } },
    { id: 'tortilla', name: 'Spanish tortilla', dish: 'spanish-omelette', cuisines: ['spanish-cuisine'], picks: { eggs: 'eight', liquid: 'none', filling: 'potato', season: 'plain', cook: 'flip' }, about: 'No liquid at all, and twice as much potato as egg. The softness comes from stewing the potatoes in oil.', recipe: { title: 'Spanish Tortilla', by: 'RecipeTin Eats', url: 'https://www.recipetineats.com/spanish-tortilla-omelette/' } },
    { id: 'kuku-sabzi', name: 'Kuku sabzi', cuisines: ['iranian-cuisine'], picks: { eggs: 'four', liquid: 'none', filling: 'herbs', season: 'persian', cook: 'flip' }, about: 'Herbs by the cupful, with just enough egg to hold them.', recipe: { title: 'Kuku Sabzi', by: 'Unicorns in the Kitchen', url: 'https://www.unicornsinthekitchen.com/kuku-sabzi-persian-herb-frittata/' } },
    { id: 'chawanmushi', name: 'Chawanmushi', cuisines: ['japanese-cuisine'], picks: { eggs: 'three', liquid: 'dashi', filling: 'shrimp', season: 'soy', cook: 'steam' }, about: 'The other end of the ratio. Three parts dashi to one of egg, steamed in cups until it only just holds.', recipe: { title: 'Authentic Chawanmushi', by: 'Sudachi', url: 'https://sudachirecipes.com/authentic-chawanmushi/' }, video: { title: 'Chawanmushi Recipe for Beginners', by: 'Just One Cookbook', url: 'https://www.youtube.com/watch?v=pEQuzwmacRs' } },
  ],
  cues: ['The edge is set and the middle wobbles like jelly, not like soup.', 'The center reads 160°F (71°C).', 'A knife near the middle comes out clean, or nearly.', 'It isn’t puffed up and cracked. That’s too far.'],
  fixes: [
    { problem: 'The bottom is soggy.', fix: 'Bake the crust longer before you fill it, and dry the filling well.' },
    { problem: 'It’s full of holes and weeping water.', fix: 'It got too hot. Lower the oven next time and take it out while the middle still wobbles.' },
    { problem: 'It won’t set.', fix: 'Too much liquid for the eggs, or a wet filling. Give it 10 more minutes, then let it cool: it firms up.' },
    { problem: 'It’s bland.', fix: 'Custard needs more salt than you think. Season the filling as well as the eggs.' },
    { problem: 'The crust shrank.', fix: 'It was too warm going in. Chill the lined dish for half an hour first.' },
  ],
  related: [
    { name: 'Baked custard', note: 'The same egg and milk, on its own.', href: `${R}custard/` },
    { name: 'Pie dough', note: 'Three parts flour, two butter, one water.', href: `${R}pie-dough/` },
    { name: 'Scrambling eggs', note: 'What happens with no waiting.', href: `${T}scrambling-eggs/` },
    { name: 'Steaming', note: 'How to keep the heat gentle.', href: `${T}steaming/` },
  ],
  sources: [wp('Quiche'), wp('Frittata')],
};
