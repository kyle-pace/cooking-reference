// The everyday basics Kyle picked on 2026-12-06 ("add some basic equipment and how to use it"):
// chef's knife, cutting board, cast-iron skillet, stainless skillet, Dutch oven, sheet pan,
// instant-read thermometer and kitchen scale. No brands and no shop links. What to look for comes
// from America's Test Kitchen's tests (linked under "Learn it from", each page confirmed on
// 2026-12-06) and the Wikipedia articles under Sources, written in our own words.
import { wp } from './types';
import type { Gear } from './equipment';

const T = '/techniques/';
const ATK = "America's Test Kitchen";

export const basics: Gear[] = [
  {
    kind: 'gear',
    slug: 'chefs-knife',
    name: 'Chef’s knife',
    group: 'Knives and boards',
    aliases: ['chef knife', 'cook’s knife', 'kitchen knife', 'gyuto'],
    summary: 'One sharp knife about 8 inches long, with a gently curved edge and a handle you can grip when it’s wet.',
    about: [
      'The chef’s knife does most of the cutting in a kitchen: chopping onions, slicing meat, mincing garlic and herbs. If you buy one good knife, make it this one; a paring knife and a serrated bread knife cover most of what it can’t.',
      'How it feels in your hand matters more than the price or the name on the blade, so hold one before you buy if you can.',
    ],
    short: ['About 8 inches (20 cm) long', 'A gently curved edge for rocking', 'A handle that doesn’t slip when wet', 'Room for your knuckles under the heel', 'Keep it sharp, and hone it often'],
    use: [
      { lead: 'Pinch the blade.', text: 'Hold the handle with three fingers and pinch the base of the blade between your thumb and the side of your index finger. It gives far more control than wrapping your whole hand around the handle.' },
      { lead: 'Claw the food.', text: 'Curl the fingertips of your other hand under and rest your knuckles against the side of the blade. The knife can then only meet knuckle, not fingertip, and your knuckles set the width of each cut.' },
      { lead: 'Push or pull, don’t chop straight down.', text: 'Slide the blade forward and down through the food, or draw it back. For small things, keep the tip on the board and rock the heel up and down; for big things, lift the whole blade to start each cut.' },
      { lead: 'Mince in two passes.', text: 'Chop roughly first, then gather the pile, rest your other hand flat on the spine near the tip and rock the blade back and forth across it.' },
      { lead: 'Scrape with the spine.', text: 'Turn the knife over to move chopped food across the board. Scraping with the edge dulls it fast.' },
    ],
    lookFor: [
      { lead: 'About 8 inches long.', text: 'Long enough for a melon or a big pile of greens, short enough to stay nimble. A 6-inch knife suits small hands and small kitchens; a 10-inch one is for big jobs.' },
      { lead: 'A gently curved edge.', text: 'A modest curve lets you rock the blade. A very round belly makes your wrist work harder; a nearly flat edge is for push-cutting.' },
      { lead: 'A thin, sharp edge out of the box.', text: 'Edges ground at a narrow angle, about 13 to 16 degrees a side, feel sharper. The edge should be smooth and even, with no chips.' },
      { lead: 'A grippy, rounded handle.', text: 'It should fill your hand without hard corners, and not get slick when wet or oily.' },
      { lead: 'Clearance for your knuckles.', text: 'The heel of the blade should be tall enough that your knuckles don’t hit the board when you cut down.' },
      { lead: 'A weight you like.', text: 'Some cooks like a heavy knife doing the work; others want a light one that doesn’t tire the hand. Neither is wrong.' },
    ],
    skip: [
      { what: 'Big block sets.', why: 'You pay for knives you won’t use. One good chef’s knife plus a paring knife and a bread knife does more.' },
      { what: 'Glass, stone or metal cutting boards.', why: 'They dull an edge quickly. Use wood or plastic.' },
      { what: 'The dishwasher.', why: 'Heat, detergent and knocking against other things dull the edge and can damage the handle. Wash it by hand and dry it straight away.' },
    ],
    care: [
      'Hone the edge with a steel every few uses to straighten it, and sharpen it on a stone (or have it sharpened) when honing no longer brings it back. A sharp knife is safer than a dull one: it goes where you aim it instead of skidding off the food.',
      'Store it in a block, on a magnetic strip or in a sleeve, not loose in a drawer where the edge knocks against other tools.',
    ],
    resources: [
      { title: 'A Guide to Using Your Chef’s Knife', by: ATK, url: 'https://www.americastestkitchen.com/articles/1362-a-guide-to-using-your-chef-s-knife', kind: 'Guide', note: 'The grips, the claw and the cutting motions, with pictures of each.' },
      { title: 'The Best Chef’s Knives', by: ATK, url: 'https://www.americastestkitchen.com/equipment-reviews/1433-chefs-knives', kind: 'Guide', note: 'Their test: length, edge angle, handle and knuckle room, and the knives that did best.' },
    ],
    related: [
      { name: 'Holding a knife', note: 'The pinch grip and the claw, step by step.', href: `${T}holding-a-knife/` },
      { name: 'Dicing an onion', note: 'The first thing to practice.', href: `${T}dicing-an-onion/` },
      { name: 'Mincing garlic', note: 'Rocking the blade through a small pile.', href: `${T}mincing-garlic/` },
      { name: 'Honing a knife', note: 'Keep the edge straight between sharpenings.', href: `${T}honing-a-knife/` },
      { name: 'Sharpening a knife', note: 'When honing no longer helps.', href: `${T}sharpening-a-knife/` },
    ],
    sources: [wp("Chef's knife")],
  },
  {
    kind: 'gear',
    slug: 'cutting-board',
    name: 'Cutting board',
    group: 'Knives and boards',
    aliases: ['chopping board', 'wood cutting board', 'plastic cutting board'],
    summary: 'The biggest wood or plastic board your counter holds, kept from sliding with a damp towel underneath.',
    about: [
      'A good board makes knife work faster and safer: room to cut and push things aside, a surface that’s kind to the edge, and nothing sliding about. Wood and plastic both do the job; there’s no single best.',
    ],
    short: ['Wood, bamboo or plastic', 'As big as your counter allows, about 15 by 20 inches', 'A damp towel underneath so it can’t slide', 'A plastic one for raw meat if you like to use the dishwasher'],
    use: [
      { lead: 'Stop it sliding.', text: 'Lay a damp towel or paper towel flat under the board. A board that shifts while you cut is how knives slip.' },
      { lead: 'Keep a clear patch.', text: 'Push what you’ve cut to one side, or into a bowl, so the middle stays free for the next thing.' },
      { lead: 'Raw meat last, or on its own board.', text: 'Cut vegetables first and meat after, or keep a separate board for raw meat, poultry and fish, then wash it in hot soapy water straight away.' },
      { lead: 'Wash it soon.', text: 'Scrub with hot, soapy water and stand it up to dry so both sides get air.' },
    ],
    lookFor: [
      { lead: 'Big enough.', text: 'At least 15 by 20 inches if your counter has room. A small board means food spilling off and cutting in batches.' },
      { lead: 'Wood or bamboo for a board that lasts.', text: 'Looked after, they last for years. They’re heavier and need oiling and hand washing.' },
      { lead: 'Plastic for an easy-care board.', text: 'Cheaper, lighter, and it can go in the dishwasher, which helps after raw meat. Replace it when it’s deeply scored.' },
      { lead: 'Thick and steady.', text: 'A thick board with feet or a non-slip edge stays put and raises the work for taller cooks.' },
    ],
    skip: [
      { what: 'Glass, marble, slate and metal boards.', why: 'They’re hard on knives and dull an edge fast.' },
      { what: 'Cleavers on a good wood board.', why: 'Heavy chopping can crack any board; use a plastic one for butchering.' },
    ],
    care: [
      'Wood and bamboo boards are as safe as plastic when they’re scrubbed with hot, soapy water. Don’t soak them or put them in the dishwasher; they warp and split. Rub them with food-safe mineral oil now and then, more often when new, so they don’t dry out and crack.',
    ],
    resources: [
      { title: 'Which Cutting Board Is Right for You?', by: ATK, url: 'https://www.americastestkitchen.com/articles/2489-which-cutting-board-is-right-for-you', kind: 'Guide', note: 'Wood against plastic, size, care and safety, from boards they tested.' },
    ],
    related: [
      { name: 'Mise en place', note: 'Set the board up before you start cooking.', href: `${T}mise-en-place/` },
      { name: 'Holding a knife', note: 'Safe cutting on a steady board.', href: `${T}holding-a-knife/` },
    ],
    sources: [wp('Cutting board')],
  },
  {
    kind: 'gear',
    slug: 'cast-iron-skillet',
    name: 'Cast-iron skillet',
    group: 'Pans and pots',
    aliases: ['cast iron pan', 'cast iron frying pan', 'skillet'],
    summary: 'A 12-inch preseasoned cast-iron skillet: cheap, close to indestructible, and the pan for a hard sear.',
    about: [
      'Cast iron heats slowly but holds a lot of heat, so a steak or a pile of potatoes doesn’t cool it down. That makes it the pan for searing, shallow frying and anything that goes from the stove into the oven. Its seasoning, a layer of oil baked onto the iron, keeps food from sticking and the pan from rusting, and it gets better the more you cook in it.',
    ],
    short: ['12 inches (30 cm) across', 'Sold preseasoned', 'Sides about 2 inches tall', 'A smooth or lightly pebbled surface', 'A long handle and a loop opposite'],
    use: [
      { lead: 'Heat it slowly and fully.', text: 'Give it several minutes over medium heat before turning it up; iron heats unevenly, and a short, fierce preheat leaves hot and cold spots.' },
      { lead: 'Add fat, then food.', text: 'Once it’s hot, add a little oil and let it shimmer before the food goes in. Leave food alone until it browns and lets go by itself.' },
      { lead: 'Grab the handle with a towel or mitt.', text: 'The whole pan gets hot, handle included, and stays hot a long time after it comes off the heat.' },
      { lead: 'Use it in the oven too.', text: 'Sear on the stove and finish in the oven, roast vegetables or bake cornbread in it. It can take any oven heat.' },
      { lead: 'Acid in short spells only.', text: 'A quick pan sauce with wine or tomatoes is fine. A long simmer of something acidic can strip the seasoning and taste metallic.' },
    ],
    lookFor: [
      { lead: '12 inches across.', text: 'The most useful size for most cooks. A 10-inch suits two people or a small kitchen.' },
      { lead: 'Preseasoned.', text: 'Almost all are now, so you can cook in it the day it arrives.' },
      { lead: 'Weight that holds heat.', text: 'A heavier pan browns more evenly; thin, light ones get hot spots.' },
      { lead: 'Tall enough sides.', text: 'About 2 inches keeps hot oil in when you shallow fry.' },
      { lead: 'A smooth or gently pebbled surface.', text: 'Very rough casting catches lint and food. It smooths out with use either way.' },
      { lead: 'Handles you can hold.', text: 'A long, rounded handle and a wide loop opposite make a heavy pan easier to lift with an oven mitt.' },
    ],
    skip: [
      { what: 'The dishwasher and long soaks.', why: 'Both strip the seasoning and bring on rust.' },
      { what: 'Dragging it on a glass stovetop.', why: 'It’s heavy enough to scratch; lift it instead.' },
      { what: 'Thick coats of oil.', why: 'Too much oil turns sticky and gummy instead of hardening into seasoning. Wipe it thin.' },
    ],
    care: [
      'Wash it while it’s warm with hot water, a brush or scrubber, and a little mild soap if you like: soap doesn’t hurt a well-seasoned pan. Dry it completely, ideally on a low burner for a minute.',
      'Then wipe in about half a teaspoon of oil, rub it off until the pan looks almost dry, and heat it until it just smokes. If it ever rusts or gets gummy, scrub it back with steel wool and season it again.',
    ],
    resources: [
      { title: 'The Best Cast-Iron Skillets', by: ATK, url: 'https://www.americastestkitchen.com/equipment-reviews/2338-cast-iron-skillets', kind: 'Guide', note: 'What to look for, the pans that did best, and how they oil the pan after each use.' },
    ],
    related: [
      { name: 'Searing', note: 'What cast iron does best.', href: `${T}searing/` },
      { name: 'Pan-frying', note: 'Steady heat for a crisp crust.', href: `${T}pan-frying/` },
      { name: 'Roasting', note: 'From the stove into the oven.', href: `${T}roasting/` },
      { name: 'Basting', note: 'Spooning hot butter over a steak.', href: `${T}basting/` },
    ],
    sources: [wp('Cast-iron cookware')],
  },
  {
    kind: 'gear',
    slug: 'stainless-steel-skillet',
    name: 'Stainless-steel skillet',
    group: 'Pans and pots',
    aliases: ['stainless pan', 'tri-ply skillet', 'clad skillet', 'frying pan', 'saute pan'],
    summary: 'A fully clad 12-inch stainless skillet with low, flared sides: the everyday pan for browning and pan sauces.',
    about: [
      'A clad stainless skillet heats quickly and evenly, shrugs off metal tools, acid and the dishwasher, and leaves browned bits (fond) on the bottom that turn into a pan sauce. Food only sticks when the pan isn’t hot enough, and that’s easy to learn to see.',
    ],
    short: ['Fully clad, about 3 mm thick', '12 inches (30 cm) across', 'Low, flared sides', 'About 3 pounds', 'A handle that stays cool and doesn’t twist'],
    use: [
      { lead: 'Preheat it empty.', text: 'Heat the dry pan over medium for 2 to 4 minutes.' },
      { lead: 'Test it with water.', text: 'Flick in a few drops. If they sit and sizzle, it isn’t hot enough. If they vanish at once, it’s too hot: lower the heat a little. When they bead into balls and skate around, it’s ready.' },
      { lead: 'Then fat, then food.', text: 'Add the oil, let it shimmer, then add the food. At that heat a layer of steam forms under the food and keeps it from grabbing the metal.' },
      { lead: 'Wait for it to let go.', text: 'Meat and fish stick at first and release once a crust forms. Pulling early tears them.' },
      { lead: 'Deglaze the fond.', text: 'Pour in a splash of wine, stock or water and scrape up the brown bits for a quick sauce, which also starts the cleanup.' },
    ],
    lookFor: [
      { lead: 'Fully clad.', text: 'Layers of steel and aluminum (or copper) bonded all the way up the sides heat evenly. Cladding about 3 mm thick resists warping.' },
      { lead: '12 inches across.', text: 'Room to brown without crowding. A 10-inch suits small households, and an 8-inch is for toasting nuts and single eggs.' },
      { lead: 'Low, flared sides.', text: 'Steam escapes so food browns, a spatula gets in, and sauces pour off cleanly. Tall straight sides trap steam.' },
      { lead: 'About 3 pounds.', text: 'Heavy enough not to warp, light enough to lift and tip one-handed.' },
      { lead: 'A comfortable handle.', text: 'Angled, not too narrow, cool on the stove and not prone to twisting in a greasy hand.' },
    ],
    skip: [
      { what: 'Disk-bottom pans.', why: 'A thick plate under a thin pan heats the bottom but not the sides, and food scorches at the edge.' },
      { what: 'Thin, light pans.', why: 'They warp and get hot spots.' },
      { what: 'Adding food to a cold pan.', why: 'That’s what makes stainless stick. Heat it first.' },
    ],
    care: [
      'Soak stubborn bits in hot water, then scrub; a paste of a powdered stainless cleaner takes off the rainbow tint and brown stains. It can go in the dishwasher, though hand washing keeps it looking better.',
    ],
    resources: [
      { title: 'How to Make Your Stainless-Steel Skillet Nonstick', by: ATK, url: 'https://www.americastestkitchen.com/articles/8156-how-to-make-stainless-steel-nonstick', kind: 'Guide', note: 'The water-drop test, and why a hot enough pan stops food sticking.' },
      { title: 'The Best Stainless-Steel Skillets', by: ATK, url: 'https://www.americastestkitchen.com/equipment_reviews/1466-traditional-skillets', kind: 'Guide', note: 'What to look for, from cladding to handles, and the pans that did best.' },
    ],
    related: [
      { name: 'Sautéing', note: 'Quick cooking in a hot, wide pan.', href: `${T}sauteing/` },
      { name: 'Searing', note: 'A crust, and fond for a sauce.', href: `${T}searing/` },
      { name: 'Deglazing', note: 'Turn the brown bits into a sauce.', href: `${T}deglazing/` },
      { name: 'Reducing', note: 'Simmer a pan sauce down.', href: `${T}reducing/` },
    ],
    sources: [wp('Frying pan')],
  },
  {
    kind: 'gear',
    slug: 'dutch-oven',
    name: 'Dutch oven',
    group: 'Pans and pots',
    aliases: ['cocotte', 'french oven', 'casserole', 'enameled cast iron', 'stock pot'],
    summary: 'A heavy enameled cast-iron pot of about 7 quarts with a tight lid, for braises, stews, soups, beans and bread.',
    about: [
      'A Dutch oven is a heavy pot with a close-fitting lid. It browns meat on the stove, then simmers it for hours on the stove or in the oven without hot spots, so it’s the pot for braises, stews, soups, beans, rice and no-knead bread. Enameled cast iron is the common kind today: it doesn’t need seasoning and doesn’t mind acid.',
    ],
    short: ['About 7 quarts (6.5 litres)', 'Enameled cast iron', 'A tight, simple lid', 'Big loop handles', 'A light interior, so you can see the browning'],
    use: [
      { lead: 'Brown in batches.', text: 'Heat it over medium for a few minutes with a little oil, then brown meat in a single layer with space around each piece. Crowding steams it.' },
      { lead: 'Lift the fond.', text: 'Cook the onions and aromatics in the fat left behind, then add liquid and scrape the browned bottom loose.' },
      { lead: 'Simmer low with the lid on.', text: 'Bring it to a bare simmer and keep it there on low heat or in a low oven. The heavy walls and lid hold an even, gentle heat.' },
      { lead: 'Take the lid off to thicken.', text: 'Uncover for the last part of cooking to let the liquid reduce.' },
      { lead: 'Mind the heat.', text: 'Medium is plenty on the stove: enamel can crack or scorch on high heat when the pot is empty.' },
    ],
    lookFor: [
      { lead: 'About 7 quarts.', text: 'Big enough to brown a few pounds of meat and hold a stew for six. A 5- to 6-quart pot is smaller and cheaper.' },
      { lead: 'Enameled cast iron.', text: 'It holds heat and lasts for decades. Ceramic pots are too fragile for daily use.' },
      { lead: 'Weight you can lift.', text: 'Full, it gets heavy; a moderately heavy pot is easier to lift out of the oven and wash.' },
      { lead: 'A simple, tight lid.', text: 'A smooth lid is easiest to clean. Spikes and ridges underneath add washing more than flavor.' },
      { lead: 'Big loop handles.', text: 'Easier to grab with oven mitts than small tabs.' },
      { lead: 'A light inside.', text: 'You can see the fond and the browning. A dark inside hides stains and browns bread a bit more.' },
    ],
    skip: [
      { what: 'Metal tools that scrape hard.', why: 'They can chip the enamel; use wood or silicone.' },
      { what: 'Cold water in a hot pot.', why: 'A sudden change in temperature can crack the enamel. Let it cool first.' },
    ],
    care: [
      'Let it cool, then wash with hot soapy water. Soak burnt bits loose rather than scouring; a paste of baking soda and water helps with stains. Dry it before putting the lid back on.',
    ],
    resources: [
      { title: 'The Best Dutch Ovens', by: ATK, url: 'https://www.americastestkitchen.com/equipment-reviews/1905', kind: 'Guide', note: 'Size, weight, lids, handles and interiors, and the pots that did best.' },
    ],
    related: [
      { name: 'Braising', note: 'What the Dutch oven is made for.', href: `${T}braising/` },
      { name: 'Stewing', note: 'Small pieces, long and slow.', href: `${T}stewing/` },
      { name: 'Boiling and simmering', note: 'Soups, beans and stocks.', href: `${T}boiling-and-simmering/` },
      { name: 'Deep frying', note: 'Tall heavy walls hold the oil and its heat.', href: `${T}deep-frying/` },
    ],
    sources: [wp('Dutch oven')],
  },
  {
    kind: 'gear',
    slug: 'sheet-pan',
    name: 'Sheet pan',
    group: 'For the oven',
    aliases: ['rimmed baking sheet', 'half sheet pan', 'baking tray', 'sheet tray', 'wire rack'],
    summary: 'Two heavy aluminum half-sheet pans with 1-inch rims, and a wire rack that fits inside.',
    about: [
      'A rimmed sheet pan roasts vegetables, chicken and fish, bakes cookies, toasts nuts, and holds things while you prep. The half sheet, about 18 by 13 inches, fits a home oven and does almost everything. A wire rack set inside lets hot air reach underneath, for crisp roasts and for resting fried or breaded food.',
    ],
    short: ['Half sheet, about 18 by 13 inches', 'Rims about 1 inch tall', 'Heavy-gauge aluminum', 'Two of them', 'A wire rack that fits inside'],
    use: [
      { lead: 'Don’t crowd it.', text: 'Spread food in one layer with space around each piece, or it steams instead of browning. Use two pans if you need to.' },
      { lead: 'Preheat it for crisp edges.', text: 'Put the empty pan in the oven while it heats, then add oiled vegetables to the hot pan.' },
      { lead: 'Line it for sticky things.', text: 'Parchment or foil saves scrubbing for glazes and cheese. For a deep brown, roast straight on the metal.' },
      { lead: 'Turn it halfway.', text: 'Most ovens run hotter at the back; rotate the pan halfway through for even color.' },
      { lead: 'Use the rack.', text: 'Set the rack inside for roasting, cooling cookies, draining fried food, or holding breaded food before it goes in the pan.' },
    ],
    lookFor: [
      { lead: 'Half-sheet size.', text: 'The all-purpose size for a home oven. Quarter sheets are handy for small jobs and toaster ovens.' },
      { lead: 'Straight sides at least 1 inch tall.', text: 'They hold in juices and give you something to grip.' },
      { lead: 'Light enough to lift with one hand.', text: 'About 2 pounds or under.' },
      { lead: 'Aluminum.', text: 'Cheap, light and an even conductor. Stainless steel stands up to acid but costs more and weighs more.' },
    ],
    skip: [
      { what: 'Low, sloped or textured sides.', why: 'They spill and leave marks on baking.' },
      { what: 'Dark nonstick sheets.', why: 'The dark color over-browns the bottoms of baked things, and the coating can’t take the high heat of roasting or metal tools.' },
    ],
    care: [
      'Aluminum darkens with use, which doesn’t matter. Wash by hand: the dishwasher dulls and stains it. A paste of baking soda and a little water lifts baked-on bits.',
    ],
    resources: [
      { title: 'The Best Rimmed Baking Sheets', by: ATK, url: 'https://www.americastestkitchen.com/cooksillustrated/buying-guides/472-why-we-love-rimmed-baking-sheets', kind: 'Guide', note: 'Sizes, rims and materials, and the dozen jobs a sheet pan does.' },
    ],
    related: [
      { name: 'Roasting', note: 'Vegetables, chicken and fish on one pan.', href: `${T}roasting/` },
      { name: 'Butterflying and spatchcocking', note: 'A flattened chicken roasts fast on a sheet pan.', href: `${T}butterflying-and-spatchcocking/` },
      { name: 'Dry roasting', note: 'Toasting nuts and seeds.', href: `${T}dry-roasting/` },
    ],
    sources: [wp('Sheet pan')],
  },
  {
    kind: 'gear',
    slug: 'instant-read-thermometer',
    name: 'Instant-read thermometer',
    group: 'Measuring',
    aliases: ['meat thermometer', 'digital thermometer', 'probe thermometer', 'food thermometer'],
    summary: 'A digital thermometer that reads in a few seconds, so you know when meat is done instead of guessing.',
    about: [
      'An instant-read thermometer takes the worry out of meat, fish, bread, custards and frying oil: you check the middle and know. It’s the cheapest way to stop overcooking a roast or undercooking chicken.',
    ],
    short: ['Digital, reads in 1 to 3 seconds', 'Accurate to within a degree', 'A probe at least 4 inches long', 'A display you can read at an angle'],
    use: [
      { lead: 'Go to the thickest part.', text: 'Push the tip into the centre of the thickest piece, away from bone, which reads hotter.' },
      { lead: 'Check from the side for thin cuts.', text: 'For a chop, a burger or a fillet, slide the probe in from the side so the tip sits in the middle.' },
      { lead: 'Take out a few degrees early.', text: 'Big pieces keep cooking as they rest, so take them off the heat a little short of where you want them.' },
      { lead: 'Check it in ice water.', text: 'Now and then, stir a glass of ice and water and dip the probe in: it should read 32 °F (0 °C). Many can be recalibrated if not.' },
      { lead: 'Wipe it between readings.', text: 'Especially between raw and cooked meat.' },
    ],
    lookFor: [
      { lead: 'Fast.', text: 'Good ones read in 1 to 3 seconds, so the oven door isn’t open long.' },
      { lead: 'Accurate.', text: 'Within a degree of the true temperature.' },
      { lead: 'A long probe.', text: 'At least 4 inches, to reach the middle of a roast and keep your hand away from the heat.' },
      { lead: 'An easy display.', text: 'Big numbers, ideally one that rotates or lights up, and a handle that’s comfortable to hold.' },
    ],
    skip: [
      { what: 'Dial thermometers.', why: 'They read slowly and drift out of true.' },
      { what: 'Pop-up timers.', why: 'They aren’t reliable on their own.' },
    ],
    care: [
      'Wash the probe by hand, never submerge the body unless it says it’s waterproof, and keep a spare battery.',
    ],
    resources: [
      { title: 'The Best Instant-Read Thermometers', by: ATK, url: 'https://www.americastestkitchen.com/equipment-reviews/1891', kind: 'Guide', note: 'Speed, accuracy and probe length, and the thermometers that did best.' },
    ],
    related: [
      { name: 'Resting meat', note: 'Take it off early, let it finish.', href: `${T}resting-meat/` },
      { name: 'Roasting', note: 'Know when the middle is done.', href: `${T}roasting/` },
      { name: 'Deep frying', note: 'Keep the oil at the right heat.', href: `${T}deep-frying/` },
      { name: 'Searing', note: 'Thick steaks and chops.', href: `${T}searing/` },
    ],
    sources: [wp('Meat thermometer')],
  },
  {
    kind: 'gear',
    slug: 'kitchen-scale',
    name: 'Kitchen scale',
    group: 'Measuring',
    aliases: ['digital scale', 'food scale', 'coffee scale', 'weighing scale'],
    summary: 'A flat digital scale that weighs in grams and resets to zero, for baking, ratios and coffee.',
    about: [
      'Weighing is faster and more accurate than cups and spoons, and leaves fewer things to wash: set the bowl on the scale, zero it, and add each ingredient in turn. Every ratio in this reference works by weight, and so does good coffee.',
    ],
    short: ['Digital, in grams and ounces', 'A tare button that resets to zero', 'Holds at least 5 kg (11 lb)', 'A display you can see past a big bowl'],
    use: [
      { lead: 'Bowl on, then zero.', text: 'Put the empty bowl on the scale and press tare so it reads zero.' },
      { lead: 'Add, zero, add.', text: 'Pour in the first ingredient to its weight, press tare again, and add the next. One bowl, no measuring cups.' },
      { lead: 'Work in grams.', text: 'Grams are small enough to be exact and easy to scale up or down.' },
      { lead: 'Weigh liquids too.', text: 'A millilitre of water weighs a gram, so you can weigh water, stock or milk straight into the bowl.' },
    ],
    lookFor: [
      { lead: 'Enough capacity.', text: 'At least 5 kg (11 lb), so a big bowl full of dough doesn’t max it out.' },
      { lead: 'Steps of 1 gram.', text: 'Fine for cooking and baking. For espresso and pour over, a scale that reads to a tenth of a gram helps.' },
      { lead: 'Tare and easy units.', text: 'One button to zero, and an easy switch between grams and ounces.' },
      { lead: 'A clear display.', text: 'Big numbers that a wide bowl won’t hide; some displays pull out for that reason.' },
      { lead: 'Flat and steady.', text: 'A flat platform that wipes clean, or lifts off to wash.' },
    ],
    skip: [
      { what: 'Spring scales with a dial.', why: 'They’re hard to read closely and lose accuracy.' },
      { what: 'Scales that switch off too quickly.', why: 'An auto-off of a minute or so can wipe your place mid-recipe.' },
    ],
    resources: [
      { title: 'The Best Digital Scales', by: ATK, url: 'https://www.americastestkitchen.com/equipment-reviews/695-digital-scales', kind: 'Guide', note: 'Capacity, accuracy, tare and display, and the scales that did best.' },
    ],
    related: [
      { name: 'Bread dough', note: 'Flour, water, salt and yeast by weight.', href: '/ratios/bread-dough/' },
      { name: 'Pour over', note: 'Coffee and water by weight.', href: '/coffee/pour-over/' },
      { name: 'Espresso', note: 'A tenth of a gram makes a difference.', href: '/coffee/espresso/' },
    ],
    sources: [wp('Weighing scale')],
  },
];
