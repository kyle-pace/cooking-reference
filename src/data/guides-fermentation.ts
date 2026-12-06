// Fermentation: salt, vegetables and time. Written in our own words. Every salt amount,
// temperature and safety sign here was checked on 2026-11-29 against the National Center for
// Home Food Preservation and university extension guides (Illinois, Oregon State), which are
// linked in `resources`. Don't loosen a salt amount or a discard rule without a tested source.
// Kyle's own ferment logs stay private, in kyle-pace/cooking-fundamentals' projects/ folder.
import { F, R, T, wp, type Guide } from './types';

const nchfp = {
  title: 'Sauerkraut',
  by: 'National Center for Home Food Preservation',
  url: 'https://nchfp.uga.edu/how/ferment/recipes/sauerkraut',
  kind: 'Guide' as const,
  note: 'The tested USDA method, with the salt amount and the temperatures and times to go by.',
};

export const fermentationGuides: Guide[] = [
  {
    kind: 'guide',
    slug: 'fermenting-vegetables',
    level: 'Start here',
    section: 'fermentation',
    group: 'Vegetables',
    name: 'Fermenting vegetables in salt',
    summary: 'How salt, a jar and a few weeks turn vegetables sour and keep them, and how to tell good from bad.',
    about: [
      'Vegetables carry the bacteria that ferment them. Add the right amount of salt and keep out the air, and those bacteria turn the vegetables’ sugars into lactic acid. The acid sours them, keeps them, and crowds out the microbes that would spoil them.',
      'It works two ways. Shredded or chopped vegetables get salt straight on, which pulls out their own juice to make the brine (sauerkraut, kimchi). Whole or large pieces sit in salt water you mix (pickles, carrot sticks, chiles). The rules below cover both.',
    ],
    time: '20 minutes, then 1 to 4 weeks on the counter',
    gear: [
      'A kitchen scale',
      'A clean glass jar or crock',
      'A weight that fits inside: a glass fermenting weight, a small jar, or a zip bag of brine',
      'Canning or pickling salt, or any salt with no iodine or anti-caking agents',
    ],
    steps: [
      { lead: 'Weigh the salt.', text: 'Salt is the safety margin, so weigh it rather than spooning it. For a brine, mix 3% salt for shredded vegetables (27 g per liter, about a quart, of water) and 5% for whole or large pieces (45 g per liter). For dry-salted shreds, follow a tested recipe’s amount.' },
      { lead: 'Prepare the vegetables.', text: 'Rinse them lightly; a hard scrub washes off the bacteria you want. Trim bruised parts. Shred, slice or leave whole.' },
      { lead: 'Salt or brine them.', text: 'Toss shreds with their salt and squeeze until juice pools, 10 minutes or so. Pack whole pieces into the jar and pour brine over.' },
      { lead: 'Keep everything under.', text: 'Press down until liquid covers the vegetables, then add a weight so they stay 1 to 2 inches below the surface. Air is what lets mold grow. Leave a few inches of space at the top for bubbling.' },
      { lead: 'Cover loosely and wait.', text: 'Use an airlock lid, a loose lid or a cloth, so gas can get out. Keep it somewhere around 68 to 75°F (20 to 24°C), out of the sun, on a plate to catch overflow.' },
      { lead: 'Check it every day or two.', text: 'Press anything that floated back under, skim any white film, and top up with brine of the same strength if the level drops.' },
      { lead: 'Taste, then chill.', text: 'When it tastes sour enough, put a lid on and move it to the fridge, which all but stops it. It keeps for months there.' },
    ],
    cues: [
      'Bubbles rise within a few days, and the brine turns cloudy.',
      'It smells sour and clean, like pickles, not rotten.',
      'The vegetables stay crisp and the color dulls a little.',
      'It tastes sharper each time you check.',
    ],
    why: [
      'Salt holds back spoilage microbes and mold while the lactic acid bacteria, which tolerate it, take over. As they make acid, the jar becomes too sour for almost anything else to grow. Too little salt and the wrong microbes get a head start; too much and the good ones stall.',
      'Temperature sets the pace. Cooler is slower and often tastier; much below 60°F (16°C) it may not ferment at all, and above about 75°F (24°C) vegetables can turn soft.',
    ],
    mistakes: [
      { problem: 'A white film on top.', fix: 'A thin, flat white layer is usually harmless yeast. Skim it off and push the vegetables back under.' },
      { problem: 'Fuzzy or colored mold, slime, or a rotten smell.', fix: 'Throw it out, wash and sanitize the jar, and start again. Don’t try to rescue it.' },
      { problem: 'Vegetables floating above the brine.', fix: 'Use a heavier or better-fitting weight. Anything exposed to air is where problems start.' },
      { problem: 'Mushy pickles.', fix: 'Usually too warm or too little salt. Find a cooler spot and weigh the salt next time.' },
      { problem: 'Cutting the salt to make it healthier.', fix: 'Keep the amount. Rinse or dilute the finished ferment if it’s too salty to eat.' },
    ],
    resources: [
      {
        title: 'Fermenting',
        by: 'University of Illinois Extension',
        url: 'https://extension.illinois.edu/food-preservation/fermenting',
        kind: 'Guide',
        note: 'The brine strengths by weight, the right salt and gear, and when to throw a batch out.',
      },
      {
        title: 'Fermenting Vegetables with Sandor Katz',
        by: 'Sandor Katz',
        url: 'https://www.youtube.com/watch?v=i77hU3zR-fQ',
        kind: 'Video',
        note: 'The best-known teacher of home fermentation, showing how little it takes to start.',
      },
      nchfp,
    ],
    sources: [wp('Fermentation in food processing', 'Q6950796'), wp('Lactic acid fermentation', 'Q43017')],
    related: [
      { name: 'Sauerkraut', note: 'The first ferment to make: just cabbage and salt.', href: F + 'sauerkraut/' },
      { name: 'Quick pickles', note: 'Sour in an hour with vinegar, when you can’t wait weeks.', href: R + 'quick-pickle/' },
    ],
  },
  {
    kind: 'guide',
    slug: 'sauerkraut',
    level: 'Start here',
    section: 'fermentation',
    group: 'Vegetables',
    name: 'Sauerkraut',
    summary: 'Cabbage and salt, packed into a jar until it sours: the easiest ferment to start with.',
    about: [
      'Sauerkraut is shredded cabbage fermented in its own salty juice. Nothing else is needed, which makes it the best first ferment: you learn how salt, weight and temperature work with one vegetable.',
      'The amount here is for one quart jar. The salt follows the tested USDA ratio, about 2.4% of the cabbage’s weight, scaled down. Don’t lower it.',
    ],
    time: '30 minutes, then 1 to 3 weeks',
    gear: [
      'A kitchen scale',
      'A wide-mouth quart jar',
      'A weight that fits through the mouth, or a small zip bag of brine',
      'A large bowl and a sharp knife or mandoline',
      '1¼ lb (about 570 g) of firm green cabbage',
      '2¼ tsp (about 13 g) of canning or pickling salt',
    ],
    steps: [
      { lead: 'Shred the cabbage.', text: 'Pull off the outer leaves and keep one clean one. Quarter, core and slice thin, about the thickness of a coin.' },
      { lead: 'Salt and squeeze.', text: 'Weigh the cabbage and toss it with the salt in the bowl. Let it sit 15 minutes, then squeeze and knead it until it’s limp and there’s juice in the bowl.' },
      { lead: 'Pack the jar.', text: 'Press it in a handful at a time, tamping hard each time, until the juice rises over the cabbage. Pour in what’s left in the bowl. Leave 3 to 4 inches of space at the top.' },
      { lead: 'Weigh it down.', text: 'Tuck the saved leaf over the top and set the weight on it, so the cabbage stays under the juice. If the juice doesn’t cover it after a day, top up with brine: 1⅛ tsp salt dissolved in 1 cup of water.' },
      { lead: 'Let it ferment.', text: 'Cover loosely and keep it at 70 to 75°F (21 to 24°C), on a plate. A small batch like this is ready in about 1 to 2 weeks there, 2 to 3 weeks at 60 to 65°F (16 to 18°C).' },
      { lead: 'Check it daily.', text: 'Press it back under, skim any white film, and start tasting after a week.' },
      { lead: 'Chill it.', text: 'When it tastes like sauerkraut rather than salty cabbage, lid it and refrigerate.' },
    ],
    cues: [
      'Bubbles within two or three days.',
      'It smells sour and clean, not like wine or rot.',
      'The cabbage turns from bright green to pale gold and stays crunchy.',
      'It tastes tangy all the way through, not just salty.',
    ],
    why: [
      'Shredding and salting break the cabbage’s cells so it gives up enough juice to cover itself. That juice is the brine, already at the right strength.',
      'The tested ratio is a safety line, not a taste choice: it is what keeps spoilage bacteria back long enough for the acid to build.',
    ],
    mistakes: [
      { problem: 'Not enough juice to cover it.', fix: 'Squeeze longer, pack harder, and give it a day. If it’s still dry, top up with the brine above.' },
      { problem: 'Soft, slimy kraut.', fix: 'Too warm or too little salt. Throw a slimy batch out; next time weigh the salt and ferment somewhere cooler.' },
      { problem: 'Pink or dark patches.', fix: 'Usually uneven salt or cabbage left above the brine. Discard anything with fuzzy or colored mold.' },
      { problem: 'Iodized table salt.', fix: 'It can darken the kraut and slow the fermentation. Use canning or pickling salt.' },
    ],
    resources: [
      {
        title: 'Small-batch sauerkraut tips',
        by: 'Oregon State University Extension',
        url: 'https://extension.oregonstate.edu/food/preservation/small-batch-sauerkraut-tips-sp-50-1009',
        kind: 'Guide',
        note: 'The jar-sized amounts and times this page uses, from a tested source.',
      },
      nchfp,
      {
        title: 'Making Sauerkraut',
        by: 'Sandor Katz',
        url: 'https://www.wildfermentation.com/making-sauerkraut-2/',
        kind: 'Article',
        note: 'Katz’s own method, with years of readers’ questions answered in the comments.',
      },
    ],
    sources: [wp('Sauerkraut', 'Q154166'), wp('Lactic acid fermentation', 'Q43017')],
    related: [
      { name: 'Fermenting vegetables in salt', note: 'The rules behind every vegetable ferment.', href: F + 'fermenting-vegetables/' },
      { name: 'Holding a knife', note: 'A good grip makes fine shredding quick.', href: T + 'holding-a-knife/' },
    ],
  },
];
