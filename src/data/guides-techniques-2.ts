// More techniques, added 2026-12-06 from a scan of what the reference was missing: the knife cuts
// a recipe names without explaining (julienne, brunoise, chiffonade), getting set up before you
// cook, opening up a bird or a thick cut, zest, basting and resting, and the pantry fats
// (clarified butter, ghee, rendered fat). Written in our own words from common kitchen knowledge;
// each one's Wikipedia article and Wikidata item are its `sources`, so what the thing is can be
// checked, and a number is given only where it is common knowledge or the article gives it.
import { T, R, wp, type Guide } from './types';

const g = (x: Omit<Guide, 'kind' | 'section' | 'resources'> & { resources?: Guide['resources'] }): Guide => ({
  kind: 'guide',
  section: 'techniques',
  resources: [],
  ...x,
});

/** Prep techniques, listed under Prep with dicing an onion and mincing garlic. */
const prepUnordered: Guide[] = [
  g({
    slug: 'julienne-and-brunoise',
    level: 'Next step',
    group: 'Prep',
    name: 'Julienne and brunoise',
    summary: 'Matchsticks, and the tiny dice you get by cutting the matchsticks across.',
    aliases: ['matchstick cut', 'allumette', 'fine dice'],
    about: [
      'Julienne is the matchstick cut: long, thin, square-sided strips, all the same size, so they cook at the same rate and look neat raw. Brunoise is what you get when you line up the matchsticks and cut across them: tiny, even cubes. Wikipedia puts a standard julienne at about 3 mm square and 4 to 5 cm long, and a brunoise at about 3 mm on each side.',
      'You meet them in slaws and salads, in garnishes for a clear soup, and anywhere a vegetable has to melt into a sauce fast. The cut is the same idea as dicing an onion, done with a squared-off block instead of the onion’s own layers.',
    ],
    time: '5 minutes for a carrot once it feels natural',
    gear: ['A sharp chef’s knife', 'A board that doesn’t slide', 'A peeler'],
    steps: [
      { lead: 'Square it off.', text: 'Peel, then cut the vegetable into lengths about as long as you want the sticks. Trim a thin slice off each side so you have a block with flat faces. The offcuts go in stock.' },
      { lead: 'Slice into planks.', text: 'Lay the block flat and cut it into even slices as thick as you want the final sticks. Keep the knife tip on the board and let the blade fall through.' },
      { lead: 'Stack and cut into sticks.', text: 'Stack two or three planks, line up their edges, and cut them lengthwise into strips the same width as their thickness. Now they are square in section: that is julienne.' },
      { lead: 'For brunoise, cut across.', text: 'Gather the sticks into a tidy bundle, hold them with a claw grip, and cut across at the same spacing. Each cut drops a row of little cubes.' },
      { lead: 'Keep the size honest.', text: 'Check a handful against each other. The point is that they match, not that they hit a number.' },
    ],
    cues: [
      'A stick stood on end is square, not a flat ribbon.',
      'Sticks in a pile all look the same length and width.',
      'Brunoise cubes roll instead of lying flat, and you cannot pick out a big one.',
    ],
    why: [
      'Even pieces cook evenly: a thick stick is still raw when a thin one has gone soft. Squaring the block first is what makes the rest of the cuts even, so it is worth the offcuts.',
      'Brunoise has a lot of surface for its size, which is why it gives up flavor quickly in a stock or a sauce and why Wikipedia lists it as a garnish for clear soups.',
    ],
    mistakes: [
      { problem: 'Skipping the squaring, so the first and last planks are rounded.', fix: 'Trim the sides first. The offcuts are not waste; they are tomorrow’s stock.' },
      { problem: 'Stacking too many planks, so the stack slides.', fix: 'Two or three at a time, edges lined up, fingertips curled back.' },
      { problem: 'The sticks come out as flat ribbons.', fix: 'Your planks are thinner than your strips are wide. Match the two.' },
    ],
    resources: [
      { title: 'How to Julienne Carrots Like a Pro', by: 'America’s Test Kitchen', url: 'https://www.americastestkitchen.com/articles/6754-how-to-julienne-carrots-like-a-pro', kind: 'Article', note: 'A quicker route to matchsticks: slice on the bias, fan the slices out, cut across.' },
    ],
    related: [
      { name: 'Dicing an onion', note: 'The same idea, using the onion’s own layers.', href: `${T}dicing-an-onion/` },
      { name: 'Holding a knife', note: 'The grip and the claw that keep this safe.', href: `${T}holding-a-knife/` },
      { name: 'Sharpening a knife on a whetstone', note: 'Fine cuts need a sharp edge.', href: `${T}sharpening-a-knife/` },
    ],
    sources: [wp('Julienning', 'Q142100472'), wp('Brunoise', 'Q994029'), wp('Dicing', 'Q5272569')],
  }),
  g({
    slug: 'chiffonade',
    level: 'Start here',
    group: 'Prep',
    name: 'Chiffonade',
    summary: 'Roll leafy herbs or greens and slice them into fine ribbons.',
    aliases: ['ribbon cut', 'shredding basil'],
    about: [
      'Chiffonade is how you cut basil, mint, spinach or chard into thin ribbons without bruising them: stack the leaves, roll them up tight, and slice across the roll. The name is French for little rags, and in English it has come to mean the ribbons themselves.',
      'It only works on leaves with a flat face big enough to roll. Small or feathery herbs like parsley, cilantro, thyme and rosemary get chopped instead.',
    ],
    time: '1 minute',
    gear: ['A sharp chef’s knife', 'A board'],
    steps: [
      { lead: 'Pick and dry the leaves.', text: 'Pull the leaves off their stems and pat them dry. Wet leaves stick to the knife and tear.' },
      { lead: 'Stack them.', text: 'Lay the biggest leaf down and stack the rest on top, all facing the same way, five to ten at a time.' },
      { lead: 'Roll them tight.', text: 'Roll the stack from one long edge into a tight cigar. The tighter the roll, the finer the ribbons.' },
      { lead: 'Slice across.', text: 'Hold the roll with a claw grip and slice across it thinly, letting the blade do the work. Shake the ribbons loose with your fingertips.' },
      { lead: 'Use them soon.', text: 'Cut edges darken, basil especially. Chiffonade right before it goes on the plate.' },
    ],
    cues: [
      'The ribbons unroll into long, even curls, not torn shreds.',
      'The cut edges are clean and green, not dark and wet.',
    ],
    why: [
      'A sharp slice through a tight roll cuts each leaf once. Chopping loose leaves hits them again and again, crushing the cells, which is what turns basil black and bitter.',
    ],
    mistakes: [
      { problem: 'The leaves bruise and blacken.', fix: 'Sharper knife, drier leaves, fewer cuts. Slice, don’t chop.' },
      { problem: 'Ribbons of all widths.', fix: 'Roll tighter and keep the cuts evenly spaced.' },
      { problem: 'Trying it on parsley or cilantro.', fix: 'Those are too small to roll. Bunch them and chop.' },
    ],
    related: [
      { name: 'Julienne and brunoise', note: 'The other fine cuts a recipe names without explaining.', href: `${T}julienne-and-brunoise/` },
      { name: 'Holding a knife', note: 'The claw grip that holds the roll.', href: `${T}holding-a-knife/` },
      { name: 'Pesto', note: 'Where a lot of basil ends up.', href: '/blends/pesto/' },
    ],
    sources: [wp('Chiffonade', 'Q866459')],
  }),
  g({
    slug: 'mise-en-place',
    level: 'Start here',
    group: 'Prep',
    name: 'Mise en place',
    summary: 'Get everything cut, measured and within reach before the heat goes on.',
    aliases: ['prep', 'getting set up', 'meez'],
    about: [
      'Mise en place is French for putting in place: the habit, from professional kitchens, of having everything you need ready and arranged before you start cooking. For a home cook it means the onion is diced, the garlic minced, the spices measured and the pan out before anything hits the heat.',
      'It matters most for fast cooking. A stir-fry takes three minutes once the wok is hot; there is no time to find the soy sauce. It also makes a long braise calmer, because nothing is a surprise.',
    ],
    time: '10 to 20 minutes before most weeknight dinners',
    gear: ['Small bowls or a tray for the cut ingredients', 'A board and a knife', 'A bowl for scraps'],
    steps: [
      { lead: 'Read the whole recipe.', text: 'Before you cut anything, read it through once and picture the order things go in. Notice what has to be ready at the same moment.' },
      { lead: 'Get the slow things going.', text: 'Water for pasta, an oven preheating, rice in the cooker, meat coming to room temperature: start these first, since they run while you prep.' },
      { lead: 'Cut and measure in the order of use.', text: 'Work through the ingredients and put each one, cut and measured, in its own bowl or in a group on a tray. Things that go in together can share a bowl.' },
      { lead: 'Set the station.', text: 'Line the bowls up in the order they go in. Put the pan, the oil, the salt and a spoon within reach, and a scrap bowl by the board.' },
      { lead: 'Clear, then cook.', text: 'Wipe the board, put the knife away, then turn on the heat. Now the cooking is only cooking.' },
    ],
    cues: [
      'When the pan is hot, the next thing to go in is already in your hand.',
      'You never leave the stove to look for something.',
      'The board is clean before the first ingredient goes in the pan.',
    ],
    why: [
      'Heat does not wait. Most burnt garlic and overcooked vegetables happen while the cook is still chopping the next ingredient. Moving every decision to before the heat goes on means nothing is rushed at the stove.',
    ],
    mistakes: [
      { problem: 'Prepping while something is already in the pan.', fix: 'Turn the heat off or pull the pan, finish the prep, then go back. A minute off the heat costs less than a burnt base.' },
      { problem: 'Forgetting the slow starters.', fix: 'Oven, water and rice first, every time, before the knife comes out.' },
      { problem: 'A bowl for every single item, so the counter fills up.', fix: 'Group what goes in together. Garlic and ginger that hit the pan at the same time share a bowl.' },
    ],
    resources: [
      { title: 'A Messy Cook’s Guide to Staying Organized in the Kitchen', by: 'America’s Test Kitchen', url: 'https://www.americastestkitchen.com/articles/1589-a-messy-cook-s-guide-to-staying-organized-in-the-kitchen', kind: 'Article', note: 'Mise en place for people who aren’t tidy by nature: sheet pans, bowls and a bench scraper.' },
    ],
    related: [
      { name: 'Stir-frying', note: 'The cooking that most needs everything ready first.', href: `${T}stir-frying/` },
      { name: 'Dicing an onion', note: 'Usually the first job on the board.', href: `${T}dicing-an-onion/` },
      { name: 'Tempering spices', note: 'Seconds matter here too.', href: `${T}tempering-spices/` },
    ],
    sources: [wp('Mise en place', 'Q1938786')],
  }),
  g({
    slug: 'butterflying-and-spatchcocking',
    level: 'Next step',
    group: 'Prep',
    name: 'Butterflying and spatchcocking',
    summary: 'Open a thick piece of meat, or a whole bird, into one flat piece that cooks fast and evenly.',
    aliases: ['spatchcock', 'butterfly a chicken breast', 'flattening a chicken'],
    about: [
      'Butterflying is cutting a piece of meat, fish or poultry almost in two and opening it out like a book, so it is half as thick and twice as wide. Done to a chicken breast it gives an even cutlet that cooks in minutes; done to a leg of lamb it gives a flat piece to grill or roll around a stuffing.',
      'Spatchcocking is the whole-bird version: the backbone comes out and the bird is pressed flat, so the legs and breast finish at the same time on a grill or in a hot oven. Both are about evenness, and both are easier than they look.',
    ],
    time: '2 minutes for a breast, 5 for a whole chicken',
    gear: ['A sharp knife, or sturdy kitchen shears for a bird', 'A board you can wash well', 'Paper towels'],
    steps: [
      { lead: 'To butterfly a breast or a thick cut, set your hand flat on top.', text: 'Hold the meat down with your palm flat and your fingers up out of the way. Keep the knife parallel to the board.' },
      { lead: 'Cut almost through.', text: 'Slice into the thick side, keeping the blade level, and stop a finger’s width short of the far edge so the two halves stay joined.' },
      { lead: 'Open it like a book.', text: 'Fold the top half over. If it is still uneven, cover it and press or pound it gently to one thickness.' },
      { lead: 'To spatchcock a bird, cut out the backbone.', text: 'Set the bird breast side down. With shears, cut along one side of the backbone from tail to neck, then the other side, and lift the backbone out. Save it for stock.' },
      { lead: 'Press it flat.', text: 'Turn the bird over, set your palms on the breast and press hard until you feel the breastbone give and the bird lies flat. Tuck the wing tips behind the shoulders.' },
      { lead: 'Dry it before it cooks.', text: 'Pat the skin or the cut surface dry. A flat, dry piece browns well and cooks quickly, so watch it: it is done sooner than the whole cut would be.' },
    ],
    cues: [
      'A butterflied cutlet is the same thickness end to end and lies flat without curling.',
      'A spatchcocked bird lies flat on its own, legs splayed, with the skin in one unbroken sheet.',
      'Thighs and breast are done at the same time.',
    ],
    why: [
      'Heat has to travel from the outside in. Halve the thickness and the middle is done in a fraction of the time, before the outside dries out. A flat bird also puts all of its skin facing the heat, so all of it crisps.',
    ],
    mistakes: [
      { problem: 'Cutting all the way through a breast, so you have two thin pieces.', fix: 'Stop short of the edge. Two pieces still cook fine, but they are harder to stuff or turn.' },
      { problem: 'The knife drifts down, so one half is thick and the other is a flap.', fix: 'Keep the blade level with the board and go slowly. Your flat hand on top is the guide.' },
      { problem: 'The bird will not lie flat.', fix: 'Press harder on the breastbone, right between the two breasts, until it cracks.' },
    ],
    resources: [
      { title: 'Butterfly a Chicken to Roast It Over the Rest of the Meal', by: 'America’s Test Kitchen', url: 'https://www.americastestkitchen.com/articles/7691-how-to-butterfly-a-chicken-to-roast-it-over-the-rest-of-the-meal', kind: 'Article', note: 'Snip out the backbone, press it flat, then roast it over potatoes or bread that catch the drippings.' },
    ],
    related: [
      { name: 'Roasting', note: 'The usual next step for a spatchcocked bird.', href: `${T}roasting/` },
      { name: 'Grilling and broiling', note: 'Where a flat bird shines.', href: `${T}grilling-and-broiling/` },
      { name: 'Pan-frying', note: 'For a butterflied cutlet.', href: `${T}pan-frying/` },
      { name: 'Stock', note: 'What the backbone is for.', href: `${R}stock/` },
    ],
    sources: [wp('Butterflying', 'Q2246157')],
  }),
  g({
    slug: 'zesting-citrus',
    level: 'Start here',
    group: 'Prep',
    name: 'Zesting citrus',
    summary: 'Take the fragrant colored skin off a lemon or orange and leave the bitter white behind.',
    aliases: ['lemon zest', 'orange zest', 'citrus peel'],
    about: [
      'Zest is the thin colored outer layer of a citrus peel, where the oils and most of the aroma live. Under it is the white pith, which is bitter. Zesting is taking the one without the other.',
      'It is the quickest way to make a dish taste of lemon or orange without making it sour: into a cake batter, over pasta, rubbed into sugar, or in a strip dropped into a braise.',
    ],
    time: 'A minute per fruit',
    gear: ['A fine grater or rasp, or a zester, peeler or sharp paring knife', 'Unwaxed fruit, or a scrub under hot water'],
    steps: [
      { lead: 'Wash and dry the fruit.', text: 'Shop fruit is often waxed. Scrub it under hot water and dry it so the grater bites the skin, not the wax.' },
      { lead: 'Grate only the color.', text: 'Draw the fruit across a fine grater in one direction, turning it as the color comes off. Stop the moment you see white: the pith is bitter and worth leaving.' },
      { lead: 'For strips, use a peeler or knife.', text: 'Take off wide ribbons of skin with a peeler, then lay them flat and shave away any white left on the back with a knife. Cut them to size.' },
      { lead: 'Zest before you juice.', text: 'A whole fruit is firm and easy to hold. A squeezed half is not.' },
      { lead: 'Use it fresh.', text: 'The oils fade fast. Zest right before it goes in, and rub it into sugar or salt with your fingertips if you want the most from it.' },
    ],
    cues: [
      'The fruit looks pale yellow or orange where you have been, not white.',
      'The zest is bright and dry, not wet shreds of pith.',
      'Your fingers smell strongly of the fruit.',
    ],
    why: [
      'The flavor is in oils held in the colored skin, which is why a scrape of zest tastes more of lemon than a spoon of juice does, and why rubbing it into sugar brings so much out. The pith has none of that, only bitterness.',
    ],
    mistakes: [
      { problem: 'Grating into the white.', fix: 'Keep turning the fruit so each stroke hits fresh color, and stop at the first white.' },
      { problem: 'Zest that tastes of nothing.', fix: 'It was done too early, or the fruit was waxed. Zest last, onto washed fruit.' },
      { problem: 'Grated knuckles.', fix: 'Grate away from your fingers and stop before the fruit gets small.' },
    ],
    resources: [
      { title: 'The Right Way to Zest a Lemon', by: 'King Arthur Baking', url: 'https://www.kingarthurbaking.com/blog/2025/04/16/how-to-zest-a-lemon', kind: 'Article', note: 'Hold the rasp teeth-down on the fruit so you can see when you reach the pith.' },
      { title: 'Why You Should Zest Your Citrus Upside-Down', by: 'America’s Test Kitchen', url: 'https://www.americastestkitchen.com/articles/6347-why-you-should-zest-your-citrus-upside-down', kind: 'Article', note: 'Keep the fruit still and move the grater, and the zest piles up where you can measure it.' },
    ],
    related: [
      { name: 'Gremolata', note: 'Zest, garlic and parsley over a braise.', href: '/blends/gremolata/' },
      { name: 'Pound cake', note: 'One place a spoon of zest goes a long way.', href: `${R}pound-cake/` },
      { name: 'Quick pickle', note: 'A strip of zest in the brine.', href: `${R}quick-pickle/` },
    ],
    sources: [wp('Zest (ingredient)', 'Q196819')],
  }),
];

/** Prep, with getting set up first, then the cuts, then the two bigger jobs. */
const PREP_ORDER = ['mise-en-place', 'julienne-and-brunoise', 'chiffonade', 'zesting-citrus', 'butterflying-and-spatchcocking'];
export const prep: Guide[] = PREP_ORDER.map((slug) => prepUnordered.find((x) => x.slug === slug)!);

/** More cooking methods, grouped with the ones in guides-methods.ts by METHOD_GROUPS. */
export const moreMethods: Guide[] = [
  g({
    slug: 'basting',
    level: 'Next step',
    group: 'Dry heat',
    name: 'Basting',
    summary: 'Spoon the pan juices, butter or a sauce back over meat as it roasts or grills.',
    aliases: ['butter basting'],
    about: [
      'Basting is spooning or brushing liquid back over food while it cooks: its own juices, melted butter, a marinade or a sauce. It is done to meat that spends a long time over dry heat, roasting or grilling, to keep the surface from drying and to layer on flavor.',
      'It also has a fast version at the stove: tipping a hot pan and spooning foaming butter over a steak or a fish fillet in its last minute. Wikipedia points out the catch: basting from an oven means opening the door, which lets heat and moisture out, so it can dry the meat it was meant to protect.',
    ],
    time: 'A few seconds, every 20 to 30 minutes of a roast, or the last minute of a steak',
    gear: ['A large spoon, a brush or a bulb baster', 'Oven mitts', 'A pan with a little depth to catch the juices'],
    steps: [
      { lead: 'Give it something to baste with.', text: 'A little stock, wine or water in the roasting pan, or butter and aromatics in the skillet, so there is liquid to spoon rather than just fat and scorch.' },
      { lead: 'Wait for the surface to set.', text: 'Let the meat brown before the first baste. Wetting a raw surface slows the browning.' },
      { lead: 'Baste quickly.', text: 'Pull the pan toward you, spoon the liquid over the top in a few passes, and get it back in the heat. Keep the oven door open as little as you can.' },
      { lead: 'At the stove, tilt the pan.', text: 'Drop in butter in the last minute, tip the pan so it pools, and spoon it over the food again and again until the butter smells nutty.' },
      { lead: 'Stop basting with sweet sauces too early.', text: 'Anything with sugar goes on near the end, or it burns before the inside is cooked.' },
    ],
    cues: [
      'The surface stays glossy and deepens in color each time instead of going dull and dry.',
      'Pan juices are brown and sticky, not black.',
      'Butter in the skillet is foaming and golden, not dark.',
    ],
    why: [
      'Fat and juices on the surface slow its drying and carry flavor from the pan back onto the meat. The browned bits that collect in the liquid are the same ones that make a pan sauce, so each baste returns them.',
      'Opening the oven costs heat, so each baste has to earn its place. A short, confident baste every so often beats a slow one every few minutes.',
    ],
    mistakes: [
      { problem: 'Basting so often the roast never gets back up to heat.', fix: 'Fewer, faster bastes. Set a timer so you are not tempted to peek.' },
      { problem: 'Basting a raw surface, so it steams instead of browning.', fix: 'Brown first, then baste.' },
      { problem: 'Butter in the skillet goes black.', fix: 'Lower the heat before the butter goes in, and keep it moving with the spoon.' },
    ],
    resources: [
      { title: 'How to Butter-Baste Steak', by: 'America’s Test Kitchen', url: 'https://www.americastestkitchen.com/cooksillustrated/articles/6721-how-to-butter-baste-steak', kind: 'Article', note: 'Tilting the pan and spooning foaming butter over a steak.' },
    ],
    related: [
      { name: 'Roasting', note: 'Where basting most often happens.', href: `${T}roasting/` },
      { name: 'Searing', note: 'Brown first; a butter baste finishes it.', href: `${T}searing/` },
      { name: 'Pan sauce', note: 'What to do with the juices afterward.', href: `${R}pan-sauce/` },
      { name: 'Resting meat', note: 'The last step after the heat.', href: `${T}resting-meat/` },
    ],
    sources: [wp('Basting (cooking)', 'Q2425803')],
  }),
  g({
    slug: 'resting-meat',
    level: 'Start here',
    group: 'Dry heat',
    name: 'Resting meat',
    summary: 'Pull it early and let the heat already inside finish the job.',
    aliases: ['carryover cooking', 'carry-over', 'letting a roast rest'],
    about: [
      'When meat comes off the heat it keeps cooking. The outside is hotter than the middle, and that heat keeps moving inward for several minutes, so the center’s temperature goes on rising after the pan is off. Cooks call this carryover, and planning for it is what resting is: take the meat off a little before it reads done, and let it get there on its own.',
      'Wikipedia gives the rise as somewhere between about 3 and 14 °C (5 to 25 °F), more for a big dense roast and less for a thin steak, over a rest of about 5 to 20 minutes. It also notes that the old reason for resting, that the juices need time to settle, is now doubted; the firmer reason is control over the final temperature.',
    ],
    time: '5 minutes for a steak, up to 20 for a large roast',
    gear: ['A probe thermometer', 'A board or warm plate', 'Foil, loosely, if the kitchen is cold'],
    steps: [
      { lead: 'Decide the finish, then subtract.', text: 'Know the temperature you want to eat it at. Plan to pull it a few degrees under for a steak and more for a roast, since the bigger piece climbs further.' },
      { lead: 'Check the center.', text: 'Put the probe into the thickest part, away from bone, and pull the meat when it reads your lower number.' },
      { lead: 'Move it off the hot pan.', text: 'A hot pan or tray keeps cooking the bottom. Set the meat on a board or a rack.' },
      { lead: 'Leave it alone.', text: 'A steak needs about five minutes, a chicken ten, a big roast fifteen to twenty. Tenting foil loosely keeps it warm without steaming the crust.' },
      { lead: 'Check again, then carve.', text: 'The probe should now read your target. Carve across the grain and pour any board juices back over.' },
    ],
    cues: [
      'The reading keeps climbing for the first few minutes after it comes off, then levels.',
      'The surface stops hissing and the meat relaxes; it is easier to carve cleanly.',
      'Cut slices are evenly colored edge to edge, not gray outside and raw inside.',
    ],
    why: [
      'Heat flows from hot to cold. The outer part of a roast is well above the final temperature when it comes out, and that heat drains into the cooler center. A larger or denser piece holds more of it, so it climbs further; this is why a thin steak barely moves and a big roast can overshoot by a lot.',
    ],
    mistakes: [
      { problem: 'Cooking to the final temperature in the oven, then resting.', fix: 'Pull it early. The rest finishes it.' },
      { problem: 'Wrapping it tightly in foil.', fix: 'Loose tent or nothing. A tight wrap steams the crust soft.' },
      { problem: 'Resting on the hot pan.', fix: 'Move it to a board; the pan is still cooking it.' },
    ],
    resources: [
      { title: 'Resting Meat Is Worth It', by: 'America’s Test Kitchen', url: 'https://www.americastestkitchen.com/articles/5710-resting-meat-is-worth-it-and-we-ve-got-the-data-to-prove-it', kind: 'Article', note: 'They weighed what ran onto the board from pork loins cut straight away and after a rest.' },
    ],
    related: [
      { name: 'Roasting', note: 'Where carryover is biggest.', href: `${T}roasting/` },
      { name: 'Searing', note: 'Thin cuts barely carry over.', href: `${T}searing/` },
      { name: 'Grilling and broiling', note: 'Rest off the grate.', href: `${T}grilling-and-broiling/` },
      { name: 'Basting', note: 'What to do while it is still on the heat.', href: `${T}basting/` },
    ],
    sources: [wp('Carryover cooking', 'Q5046806'), wp('Doneness', 'Q1361459')],
  }),
  g({
    slug: 'creaming-butter-and-sugar',
    level: 'Start here',
    group: 'Dough and baking',
    name: 'Creaming butter and sugar',
    summary: 'Beat soft butter with sugar until it is pale and fluffy, so the cake rises.',
    aliases: ['creaming method'],
    about: [
      'Creaming is beating softened butter with sugar until the mix turns paler and lighter. The sugar crystals cut thousands of tiny air pockets into the fat; in the oven those pockets expand, so the batter rises and the crumb comes out tender. It is the first step of most butter cakes, cookies and buttercreams.',
      'The word also means cooking something in a creamy sauce, as in creamed spinach. This page is the baking sense.',
    ],
    time: '3 to 5 minutes with a mixer',
    gear: ['A stand or hand mixer, or a wooden spoon and patience', 'A bowl', 'A spatula'],
    steps: [
      { lead: 'Soften the butter.', text: 'It should give to a finger without being greasy or melting: cool room temperature. Cut it into pieces and leave it out, rather than microwaving it.' },
      { lead: 'Beat the butter alone first.', text: 'A short beat on its own gets it smooth and even before the sugar goes in.' },
      { lead: 'Add the sugar and beat.', text: 'Add the sugar and beat on medium. Scrape the bowl once or twice so none hides at the bottom.' },
      { lead: 'Watch the color, not the clock.', text: 'It goes from yellow and grainy to pale, almost white, and fluffy, with a noticeably bigger volume. That is the moment.' },
      { lead: 'Then the eggs, one at a time.', text: 'Beat each in fully before the next, so the mixture stays smooth rather than curdling.' },
    ],
    cues: [
      'The color lightens from butter-yellow to nearly cream.',
      'The texture goes from a paste to something fluffy that holds soft peaks off the beater.',
      'Rubbed between fingers, the sugar still feels slightly grainy, but the mass is light.',
    ],
    why: [
      'Fat holds air; sugar’s sharp crystals are what beat the air in. Too cold and the butter will not take air; too warm and it cannot hold it, so the bubbles collapse and the cake bakes dense. The pale color is the air itself, scattering light.',
    ],
    mistakes: [
      { problem: 'Butter that is too cold, so it stays lumpy.', fix: 'Wait. Pieces soften in half an hour on the counter.' },
      { problem: 'Butter that has melted, so the mix is glossy and slack.', fix: 'Chill the bowl ten minutes and beat again; if it is truly melted, start over.' },
      { problem: 'Stopping after a minute because it looks mixed.', fix: 'Mixed is not creamed. Go until it is pale and has grown.' },
    ],
    resources: [
      { title: 'Creaming Butter and Sugar: How to Get It Right', by: 'King Arthur Baking', url: 'https://www.kingarthurbaking.com/blog/2015/04/27/creaming-butter-and-sugar', kind: 'Article', note: 'Photos of under-, well- and over-creamed butter, and what butter that’s too cold or too warm does.' },
    ],
    related: [
      { name: 'Pound cake', note: 'The classic creamed cake.', href: `${R}pound-cake/` },
      { name: 'Shortbread', note: 'Creaming, then flour, then nothing else.', href: `${R}shortbread/` },
      { name: 'Kneading', note: 'The other way a dough gets its structure.', href: `${T}kneading/` },
    ],
    sources: [wp('Creaming (cooking)', 'Q5183387')],
  }),
  g({
    slug: 'clarified-butter-and-ghee',
    level: 'Next step',
    group: 'Pantry',
    name: 'Clarified butter and ghee',
    summary: 'Melt butter, take off the milk solids, and keep the pure fat that can take a hard sear.',
    aliases: ['ghee', 'drawn butter', 'beurre clarifié'],
    about: [
      'Butter is fat plus water plus milk solids. Melt it slowly and the three separate: the water steams off, the solids rise as foam and sink as a sludge, and what is left is clear golden fat. That is clarified butter. Because the solids are what burn, it can go much hotter than whole butter: Wikipedia gives a smoke point around 250 °C against roughly 165 to 190 °C for butter. It also keeps far longer.',
      'Ghee, from South Asia, is the same thing taken further: the butter simmers until the solids on the bottom turn brown and the fat picks up their nutty, toasted flavor. Both are pantry staples: for searing, for hollandaise, for dal and rice, and for a tin on the shelf that does not spoil.',
    ],
    time: '15 to 25 minutes',
    gear: ['A heavy, light-colored saucepan so you can see the color', 'A spoon', 'A fine strainer or cheesecloth', 'A clean, dry jar'],
    steps: [
      { lead: 'Melt it gently.', text: 'Cut the butter into pieces in the pan and set it over low heat. Let it melt without stirring. It will foam as the water boils off.' },
      { lead: 'Let it separate.', text: 'Keep it at a gentle bubble. The foam on top is milk solids; more solids sink to the bottom. The fat between them turns clear.' },
      { lead: 'For clarified butter, stop here.', text: 'Once the bubbling slows and the fat is clear, skim the foam and pour the fat off the solids through a strainer into the jar, leaving the sludge behind.' },
      { lead: 'For ghee, keep going.', text: 'Leave it on the low heat. The solids on the bottom go from white to golden to light brown and the kitchen smells of toasted butter. Pull it before they go dark.' },
      { lead: 'Strain and store.', text: 'Pour through a fine strainer or cheesecloth into a dry jar. It sets soft and pale as it cools. Lidded, it keeps for weeks in a cupboard and months in the fridge.' },
    ],
    cues: [
      'The bubbling quiets and goes from a rolling foam to small, lazy bubbles: the water is gone.',
      'You can see the bottom of the pan through clear fat.',
      'For ghee: the bits on the bottom are the color of toast and the smell is nutty, like popcorn.',
    ],
    why: [
      'Water boils off first, which is the loud foaming stage. Once it is gone the temperature can climb, and the milk solids start to brown. Stop before that and the fat is clean and neutral; let them brown and their flavor goes into the fat, which is ghee. Without water or solids, there is nothing left to go rancid quickly or to burn in a hot pan.',
    ],
    mistakes: [
      { problem: 'Heat too high, so the solids scorch black and the fat tastes bitter.', fix: 'Low heat, a pale pan so you can see, and pull it at light brown.' },
      { problem: 'Pouring off before the water is gone, so it spits in the pan later and spoils sooner.', fix: 'Wait for the foam to settle and the bubbles to slow.' },
      { problem: 'A wet jar.', fix: 'Dry it completely. Water in the jar is what lets it spoil.' },
    ],
    resources: [
      { title: 'How to Make Clarified Butter', by: 'America’s Test Kitchen', url: 'https://www.americastestkitchen.com/how-tos/9430-how-to-make-clarified-butter', kind: 'Article', note: 'Melt, skim, then chill so the fat sets and the water underneath pours off.' },
    ],
    related: [
      { name: 'Searing', note: 'Where a fat that takes heat earns its place.', href: `${T}searing/` },
      { name: 'Tempering spices', note: 'Ghee is the classic fat for tadka.', href: `${T}tempering-spices/` },
      { name: 'Rendering fat', note: 'The same idea with pork, chicken or beef fat.', href: `${T}rendering-fat/` },
      { name: 'Emulsifying', note: 'Hollandaise is built on clarified butter.', href: `${T}emulsifying/` },
    ],
    sources: [wp('Clarified butter', 'Q2789594'), wp('Ghee', 'Q323225')],
  }),
  g({
    slug: 'rendering-fat',
    level: 'Next step',
    group: 'Pantry',
    name: 'Rendering fat',
    summary: 'Melt the fat out of trimmings slowly and save it for cooking.',
    aliases: ['lard', 'tallow', 'schmaltz', 'rendering'],
    about: [
      'Rendering is melting fat out of animal tissue so you can keep the clean fat and discard, or eat, the crisp bits left behind. Pork fat gives lard, beef fat gives tallow, chicken fat gives schmaltz, and the trimmings from a roast or a packet of skin give a jar of cooking fat for nothing.',
      'The kitchen version is the same as the industrial one Wikipedia describes, only small: low heat, time, and a strain at the end. A little water at the start keeps the fat from browning before it melts, which is the wet method; skipping it is the dry method and gives a more toasted flavor.',
    ],
    time: '30 to 90 minutes, mostly unattended',
    gear: ['A heavy pot', 'A sharp knife', 'A fine strainer or cheesecloth', 'A clean, dry jar'],
    steps: [
      { lead: 'Cut the fat small.', text: 'Trim off meat and cut the fat into small, even pieces. Cold fat cuts cleanly; half-frozen is easiest. Smaller pieces give up their fat faster.' },
      { lead: 'Start low, with a splash of water.', text: 'Put the pieces in the pot with a few spoons of water and set it over low heat. The water keeps the bottom from scorching while the first fat melts; it boils away on its own.' },
      { lead: 'Let it go.', text: 'Stir now and then. The pieces shrink, the liquid fat rises, and the bits turn from pale to golden over the better part of an hour. Keep it below a sizzle: a gentle bubble, never a fry.' },
      { lead: 'Stop at golden.', text: 'When the bits are crisp and light brown and the fat is clear, take it off. Darker means a stronger, more roasted flavor, and black means bitter.' },
      { lead: 'Strain and store.', text: 'Pour through a strainer into a dry jar. The crisp bits are cracklings; salt them and eat them. The fat sets white and keeps for weeks in the fridge or months in the freezer.' },
    ],
    cues: [
      'Clear liquid fat with small, shrunken, crisp pieces floating in it.',
      'The bubbling is slow and quiet, not a roar.',
      'The fat sets opaque and white or pale yellow once cold, and smells clean.',
    ],
    why: [
      'Fat is held in cells and connective tissue. Gentle heat melts it out and dries the tissue around it; too much heat browns that tissue before the fat is out, and the flavor goes into the fat. Straining out every solid is what makes it keep, since the fat alone has nothing in it to spoil quickly.',
    ],
    mistakes: [
      { problem: 'Heat too high, so the fat smokes and tastes burnt.', fix: 'Low heat and patience. Rendering is slow by design.' },
      { problem: 'Pieces too big, so the middles never give up their fat.', fix: 'Cut small and even, from cold.' },
      { problem: 'Leaving bits in the jar.', fix: 'Strain through cheesecloth. Solids are what go off.' },
    ],
    resources: [
      { title: 'Schmaltz and Cracklings', by: 'America’s Test Kitchen', url: 'https://www.americastestkitchen.com/recipes/15478-schmaltz-and-cracklings', kind: 'Guide', note: 'Chicken skin and fat rendered slowly over medium-low heat, with crisp cracklings left at the end.' },
    ],
    related: [
      { name: 'Clarified butter and ghee', note: 'Rendering, for butter.', href: `${T}clarified-butter-and-ghee/` },
      { name: 'Confit', note: 'Cooking in the fat you rendered.', href: `${T}confit/` },
      { name: 'Deep frying', note: 'Lard and tallow were the frying fats for centuries.', href: `${T}deep-frying/` },
      { name: 'Pie dough', note: 'Lard makes a flaky crust.', href: `${R}pie-dough/` },
    ],
    sources: [wp('Rendering (animal products)', 'Q1751632')],
  }),
];
