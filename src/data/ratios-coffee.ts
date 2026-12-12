// Coffee ratios: pour over, French press and espresso. They're ratio entries (the same page,
// bar and calculator as bread dough), listed in the Coffee section and living at
// /coffee/<slug>/. Written in our own words; the people whose methods are widely
// used are credited in `resources`, and their steps are summarized, not copied.
import { C, type Ratio } from './types';

export const coffee: Ratio[] = [
  {
    kind: 'ratio',
    slug: 'pour-over',
    name: 'Pour over',
    summary: 'Coffee and water by weight for a cone or flat-bottom dripper, with the strength on a slider.',
    group: 'coffee',
    measure: 'weight',
    parts: [
      { key: 'coffee', name: 'coffee', per: 1 },
      { key: 'water', name: 'water', per: 16.7, range: [14, 18], step: 0.1, liquid: true },
    ],
    said: 'For every gram of ground coffee, about 16.7 g of water: 60 g of coffee to a litre',
    start: { amount: 30, unit: 'g', of: 'coffee' },
    adjust: {
      label: 'Grams of water for every gram of coffee',
      hint: 'Less water makes a stronger, heavier cup. More makes it lighter and easier to drink. Change the grind before you change this.',
      presets: [
        { name: 'Strong and heavy', per: 15 },
        { name: 'Balanced, 60 g to a litre', per: 16.7 },
        { name: 'Light and tea-like', per: 17.5 },
      ],
    },
    extras: [],
    note: 'Wet grounds keep about twice their weight in water, so 500 g of water gives about 440 g in the cup. 30 g of coffee makes two mugs.',
    why: [
      'The ratio sets strength: how much coffee ends up in the water. The grind sets extraction: how much of each ground gets dissolved. Keep the ratio steady and change the grind first, because a sour cup and a bitter cup can both come from the right ratio.',
      'Water just off the boil pulls flavor out of light roasts that cooler water leaves behind. Darker roasts give up flavor more easily, so a few degrees cooler keeps them from turning harsh.',
      'The first small pour, the bloom, lets the fresh grounds release their carbon dioxide. Without it, the gas pushes water away and the coffee brews unevenly.',
    ],
    method: [
      'Heat the water to just off the boil. Rinse the paper filter with hot water to wash out the paper taste and warm the brewer, then pour that water away.',
      'Grind medium-fine, about like table salt, add it to the filter and make a small well in the middle.',
      'Bloom: pour about twice the coffee’s weight in water (60 g for 30 g of coffee), swirl so every ground is wet, and wait 30 to 45 seconds.',
      'Pour the rest in steady circles, avoiding the paper. Pour to about 60% of the total in the first 30 seconds after the bloom, then the rest more gently over the next 30.',
      'Give the brewer a gentle swirl to flatten the bed and let it drain. It should finish at about 3 to 3½ minutes. Much slower, grind coarser next time; much faster, grind finer.',
    ],
    swapRows: ['Grind', 'How it pours', 'Tastes'],
    swaps: [
      { style: 'Cone, like a V60', values: ['medium-fine', 'fast; your pouring decides the speed', 'bright and clear'] },
      { style: 'Flat-bottom, like a Kalita Wave', values: ['medium, a little coarser', 'slower and more forgiving; pour in a few pulses', 'rounder and sweeter'] },
      { style: 'Thick paper, like a Chemex', values: ['medium-coarse', 'slow, through heavy paper', 'very clean, lighter body'] },
    ],
    related: [
      { name: 'French press', note: 'The same coffee steeped instead of poured through, for more body.', href: `${C}french-press/` },
      { name: 'Espresso', note: 'Where the ratio is coffee to finished drink, not coffee to water.', href: `${C}espresso/` },
    ],
    reading: [
      { title: 'How to Make the Best Coffee at Home', author: 'James Hoffmann' },
      { title: 'The World Atlas of Coffee', author: 'James Hoffmann' },
    ],
    resources: [
      {
        title: 'The Ultimate V60 Technique',
        by: 'James Hoffmann',
        url: 'https://www.youtube.com/watch?v=AI4ynXzkSQo',
        kind: 'Video',
        note: 'The most-followed pour-over method there is, explained step by step with the reasons behind each one.',
      },
      {
        title: 'James Hoffmann’s Ultimate V60 Technique, written out',
        by: 'Hario USA',
        url: 'https://www.hario-usa.com/blogs/recipes-and-more-from-friends/james-hoffmann-uitimate-v60-technique',
        kind: 'Guide',
        note: 'The same method as a page with times, for when you’re at the kettle and can’t watch a video.',
      },
    ],
  },
  {
    kind: 'ratio',
    slug: 'french-press',
    name: 'French press',
    summary: 'A long, hands-off steep for a heavy cup without the sludge, by weight.',
    group: 'coffee',
    measure: 'weight',
    parts: [
      { key: 'coffee', name: 'coffee', per: 1 },
      { key: 'water', name: 'water', per: 16, range: [12, 18], step: 0.5, liquid: true },
    ],
    said: 'For every gram of ground coffee, 16 g of water',
    start: { amount: 30, unit: 'g', of: 'coffee' },
    adjust: {
      label: 'Grams of water for every gram of coffee',
      hint: 'A press is forgiving: less water for a richer cup, more for a lighter one.',
      presets: [
        { name: 'Rich', per: 14 },
        { name: 'Everyday', per: 16 },
        { name: 'Light', per: 17.5 },
      ],
    },
    extras: [],
    note: 'The grounds keep some water back, so 480 g of water gives about 420 g of coffee. A standard 8-cup press holds about a litre.',
    why: [
      'Every ground sits in all the water for the whole brew, so the press is about time, not pouring. That makes it the most forgiving way to make coffee.',
      'The fine bits are what make a press cup muddy and bitter. Waiting after the first steep lets them sink to the bottom, and pressing only to the top of the liquid leaves them there.',
    ],
    method: [
      'Grind medium, a little finer than most press guides say, since the long wait does the rest.',
      'Add the coffee, pour in all the water just off the boil, and leave it for 4 minutes.',
      'Stir the crust on top so the grounds sink, then spoon off the foam and floating bits.',
      'Wait another 5 to 8 minutes. Most of the fine sediment settles to the bottom.',
      'Put the lid on and press the plunger down only until it touches the coffee, then pour slowly and leave the last bit in the press.',
    ],
    swapRows: ['Grind', 'Steep', 'Tastes'],
    swaps: [
      { style: 'Long settle (the method here)', values: ['medium', '4 minutes, then 5 to 8 to settle', 'heavy, clean and sweet'] },
      { style: 'Classic', values: ['coarse', '4 minutes, then press to the bottom', 'heavier, with sediment'] },
      { style: 'Cold brew in the press', values: ['coarse', '12 to 18 hours in the fridge at about 1 : 8, then dilute', 'smooth, low acid, a concentrate'] },
    ],
    related: [
      { name: 'Pour over', note: 'Lighter and clearer, with more hands-on pouring.', href: `${C}pour-over/` },
    ],
    reading: [{ title: 'How to Make the Best Coffee at Home', author: 'James Hoffmann' }],
    resources: [
      {
        title: 'The Ultimate French Press Technique',
        by: 'James Hoffmann',
        url: 'https://youtu.be/st571DYYTR8',
        kind: 'Video',
        note: 'Where the long-settle method comes from, and why waiting beats pressing hard.',
      },
    ],
  },
  {
    kind: 'ratio',
    slug: 'espresso',
    name: 'Espresso',
    summary: 'Ground coffee in to espresso out, by weight, and how to dial in a shot from there.',
    group: 'coffee',
    measure: 'weight',
    parts: [
      { key: 'coffee', name: 'ground coffee', per: 1 },
      { key: 'shot', name: 'espresso in the cup', per: 2, range: [1, 3], step: 0.1 },
    ],
    said: 'For every gram of ground coffee in the basket, 2 g of espresso in the cup',
    start: { amount: 18, unit: 'g', of: 'coffee' },
    adjust: {
      label: 'Grams of espresso out for every gram in',
      hint: 'A shorter shot is thicker and more intense. A longer one is lighter, clearer and a little more bitter.',
      presets: [
        { name: 'Ristretto', per: 1.5 },
        { name: 'Standard shot', per: 2 },
        { name: 'Lungo', per: 2.5 },
        { name: 'Long and light, for light roasts', per: 3 },
      ],
    },
    extras: [],
    note: 'Weigh the shot in the cup, not by volume: the crema makes it look bigger than it is. Most double baskets hold 16 to 20 g.',
    why: [
      'The ratio is the recipe; the grind is how you hit it. Pick a ratio, then change only the grind until the shot reaches its weight in about 25 to 30 seconds from when the pump starts.',
      'Taste tells you which way to go. Sour, thin and quick means the water ran through too fast and left the sweetness behind: grind finer. Bitter, dry and slow means it ran too long: grind coarser.',
      'The time is a guide, not a rule. Once the shot tastes good, the numbers that made it are your recipe for that coffee, until the bag changes.',
    ],
    method: [
      'Weigh the dose into the basket, settle it level, and tamp firmly and flat. The same tamp every time matters more than how hard it is.',
      'Put the cup on a scale under the spout, start the shot and a timer together, and stop at the target weight.',
      'Note the time and taste it. Fast and sour: a little finer. Slow and bitter: a little coarser. Change the grind in small steps, with the grinder running.',
      'Change one thing at a time. When the grind is right, try a slightly longer or shorter ratio to taste.',
    ],
    swapRows: ['Ratio', 'Time', 'Tastes'],
    swaps: [
      { style: 'Ristretto', values: ['1 : 1.5', 'about 20 to 25 seconds', 'syrupy and intense'] },
      { style: 'Standard shot', values: ['1 : 2', 'about 25 to 30 seconds', 'balanced; the place to start'] },
      { style: 'Lungo', values: ['1 : 2.5 to 3', 'about 30 to 35 seconds', 'lighter, more bitter edges'] },
    ],
    related: [
      { name: 'Steaming milk for a latte', note: 'The other half of a latte or cappuccino.', href: `${C}steaming-milk/` },
      { name: 'Pour over', note: 'Coffee to water instead of coffee to drink.', href: `${C}pour-over/` },
    ],
    reading: [{ title: 'How to Make the Best Coffee at Home', author: 'James Hoffmann' }],
    resources: [
      {
        title: 'How to Dial In Your Espresso Grinder',
        by: 'Clive Coffee',
        url: 'https://clivecoffee.com/blogs/learn/how-to-dial-in-your-espresso-grinder-clive-coffee',
        kind: 'Guide',
        note: 'A calm walk through dialing in from a 1 : 2 starting point, with what to change when.',
      },
      {
        title: 'How to Dial In Your Espresso Grind Size',
        by: 'Seattle Coffee Gear',
        url: 'https://www.seattlecoffeegear.com/blogs/learning-center/how-to-dial-in-espresso-grind-size',
        kind: 'Guide',
        note: 'Practical targets and fixes from a Seattle shop that works on home machines every day.',
      },
    ],
  },
];
