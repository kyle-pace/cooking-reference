// Techniques: how to do the basics well. Each guide is written in our own words from common
// kitchen knowledge; the people who teach it best are credited and linked in `resources`,
// never copied. As Kyle practices a technique in his cooking year, its page here gets his
// settled version.
import { T, C, R, type Guide } from './types';

export const techniques: Guide[] = [
  {
    kind: 'guide',
    slug: 'sharpening-a-knife',
    level: 'Next step',
    section: 'techniques',
    group: 'Knives',
    name: 'Sharpening a knife on a whetstone',
    summary: 'Grind a new edge on a dull knife with a two-sided stone, and know when you’re done.',
    about: [
      'A knife goes dull because its edge wears away and rolls over in use. Sharpening grinds the two sides back until they meet in a clean, thin line again. A whetstone does it with the least metal lost and works on almost any straight-edged kitchen knife.',
      'It takes practice, but not much: the first knife is slow, the third feels natural. A sharp knife is safer than a dull one, because it goes where you aim it instead of skidding.',
    ],
    time: '20 to 30 minutes the first time, 10 after that',
    gear: [
      'A two-sided whetstone, a coarse side around 1000 grit and a fine side around 3000 to 6000',
      'Something to hold it still: its own base, or a damp towel',
      'Water',
      'A permanent marker',
      'A sheet of paper or a tomato, to test',
    ],
    steps: [
      { lead: 'Get the stone ready.', text: 'Soaking stones sit in water until they stop bubbling, about 10 minutes. Splash-and-go stones only need water on top. Set it coarse side up on its base or a damp towel so it can’t move.' },
      { lead: 'Color the edge.', text: 'Run the marker along the bevel, the narrow strip at the very edge, on both sides. Where the ink disappears is where you’re grinding, so it shows you if your angle is right.' },
      { lead: 'Find the angle.', text: 'Most Western chef’s knives want about 15 to 20 degrees; many Japanese knives a little lower. Two stacked coins under the spine is a fair start. Hold that angle with a locked wrist and move from the shoulder.' },
      { lead: 'Raise a burr.', text: 'Work the edge in sections, heel, middle and tip, with light, even strokes across the coarse side, keeping the stone wet. Keep going on one side until you can feel a tiny rough lip, the burr, on the other side along the whole length.' },
      { lead: 'Do the other side.', text: 'Turn the knife over and repeat until the burr moves back. Now both sides meet in a new edge.' },
      { lead: 'Refine on the fine side.', text: 'Flip the stone and repeat with lighter pressure and fewer strokes, swapping sides more often. This polishes away the scratches the coarse side left.' },
      { lead: 'Take off the burr and test.', text: 'Finish with a few feather-light strokes on each side, or draw the edge backward over newspaper or cardboard. It should slice paper cleanly without catching.' },
      { lead: 'Clean up.', text: 'Rinse and dry the knife and stone. Let a soaking stone dry fully before you put it away, and flatten it now and then as it wears a dip.' },
    ],
    cues: [
      'The marker comes off right down to the edge, evenly from heel to tip.',
      'You can feel the burr along the whole length before you switch sides.',
      'Looking straight down at the edge under a light, you see no bright glints. Shiny spots are dull spots.',
      'Paper slices with a quiet hiss instead of tearing.',
    ],
    why: [
      'Sharp means two flat sides meeting at a fine point. The burr is the proof you got there: it only forms once you’ve ground all the way through to the other side.',
      'The coarse side does the work of making that new edge; the fine side makes it smooth and long-lasting. Going to the fine side too early just polishes a dull edge.',
    ],
    mistakes: [
      { problem: 'The angle wobbles, so the edge comes out rounded.', fix: 'Lock your wrist, slow down, and check the marker after a few strokes.' },
      { problem: 'There’s no burr, so the knife isn’t sharper.', fix: 'Stay on the coarse side longer. It can take a hundred strokes on a very dull knife.' },
      { problem: 'The tip stays dull.', fix: 'Lift the handle slightly as you reach the curve so the tip touches the stone, and give it its own strokes.' },
      { problem: 'Pressing hard on the fine side.', fix: 'Pressure is for the coarse stone. On the fine side, let the knife’s weight do it.' },
    ],
    resources: [
      {
        title: 'The Basic Movements of Sharpening',
        by: 'Japanese Knife Imports',
        url: 'https://www.youtube.com/watch?v=SKeSRDMRpY0',
        kind: 'Video',
        note: 'A sharpener’s close-up of the grip and strokes; slow enough to copy along with.',
      },
      {
        title: 'How to Use a Whetstone',
        by: 'America’s Test Kitchen',
        url: 'https://www.americastestkitchen.com/articles/275-how-to-use-a-whetstone',
        kind: 'Article',
        note: 'A short step-by-step with photos, good to have open beside the stone.',
      },
      {
        title: 'Knife Sharpening',
        by: 'ChefSteps',
        url: 'https://www.chefsteps.com/classes/knife-sharpening',
        kind: 'Class',
        note: 'A free online class that goes further into stones, angles and stropping.',
      },
      {
        title: 'Knife sharpening classes',
        by: 'The Pantry, Seattle',
        url: 'https://www.thepantryseattle.com/knife-sharpening',
        kind: 'Class',
        note: 'In person in Ballard, for anyone in Seattle who wants someone to check their angle.',
      },
    ],
    related: [
      { name: 'Honing a knife', note: 'The quick weekly upkeep that makes sharpening rarer.', href: `${T}honing-a-knife/` },
      { name: 'Holding a knife', note: 'The grip that lets a sharp knife do the work.', href: `${T}holding-a-knife/` },
    ],
  },
  {
    kind: 'guide',
    slug: 'honing-a-knife',
    level: 'Start here',
    section: 'techniques',
    group: 'Knives',
    name: 'Honing a knife',
    summary: 'Straighten a knife’s edge on a steel or ceramic rod between sharpenings.',
    about: [
      'The rod that comes in a knife block is a honing rod, not a sharpener. In use, a thin edge bends a little to one side; honing pushes it back into line. It takes a few seconds and keeps a knife cutting well for weeks between sharpenings.',
      'Honing can’t bring back an edge that has worn away. When honing stops helping, it’s time to sharpen.',
    ],
    time: 'Under a minute',
    gear: ['A honing rod at least as long as the blade (ceramic for hard Japanese knives)', 'A folded towel'],
    steps: [
      { lead: 'Stand the rod up.', text: 'Hold it straight up with its tip on a towel on the counter. This is slower than honing in the air, and much safer.' },
      { lead: 'Set the angle.', text: 'Put the heel of the blade against the top of the rod at about the same angle the edge was sharpened at, around 15 to 20 degrees.' },
      { lead: 'Draw down and back.', text: 'With light pressure, pull the knife down the rod and back toward you so the whole edge, heel to tip, touches it in one smooth stroke.' },
      { lead: 'Swap sides.', text: 'Do the same on the other side of the rod. Four to six light strokes a side is plenty.' },
      { lead: 'Wipe the blade.', text: 'A ceramic rod leaves fine metal dust on the edge. Wipe it off before you cut food.' },
    ],
    cues: [
      'It makes a light, even ring, not a scrape.',
      'Afterward the knife bites into a tomato’s skin without sliding.',
    ],
    why: [
      'A kitchen knife’s edge is thin enough to bend. Honing bends it back to center, so the knife cuts like it did after its last sharpening.',
    ],
    mistakes: [
      { problem: 'Fast, flashy strokes in the air.', fix: 'Slow and vertical, with the rod on the counter. Speed adds nothing.' },
      { problem: 'Pressing hard.', fix: 'Light pressure. Hard strokes can bend the edge further.' },
      { problem: 'Honing a dull knife over and over.', fix: 'If a few strokes don’t help, the edge is worn, not bent. Sharpen it.' },
    ],
    resources: [
      {
        title: 'This Tool Does Not Actually Sharpen Your Knife',
        by: 'The Kitchn',
        url: 'https://www.thekitchn.com/did-you-know-this-steel-doesnt-actually-sharpen-knives-211855',
        kind: 'Article',
        note: 'A clear explanation of what a steel does and doesn’t do.',
      },
      {
        title: 'A Guide to Using Your Chef’s Knife',
        by: 'America’s Test Kitchen',
        url: 'https://www.americastestkitchen.com/articles/1362-a-guide-to-using-your-chef-s-knife',
        kind: 'Article',
        note: 'Grips, honing and care for the knife you use most, in one place.',
      },
    ],
    related: [
      { name: 'Sharpening a knife on a whetstone', note: 'For when honing stops helping.', href: `${T}sharpening-a-knife/` },
    ],
  },
  {
    kind: 'guide',
    slug: 'holding-a-knife',
    level: 'Start here',
    section: 'techniques',
    group: 'Knives',
    name: 'Holding a knife: the pinch grip and the claw',
    summary: 'The two grips that make cutting faster, more even and much safer.',
    about: [
      'Most cuts in the kitchen come down to two hands doing two jobs. The knife hand pinches the blade for control; the other hand curls into a claw that holds the food and guides the blade with its knuckles.',
      'Both feel awkward for a week and then become automatic. Everything else in knife work builds on them.',
    ],
    time: 'A few minutes a day for a week',
    gear: ['A chef’s knife', 'A cutting board on a damp towel so it can’t slide', 'Something cheap to practice on: an onion, a carrot, celery'],
    steps: [
      { lead: 'Pinch the blade.', text: 'Grip the blade just in front of the handle between the pad of your thumb and the side of your bent index finger. Wrap your other three fingers around the handle.' },
      { lead: 'Keep it relaxed.', text: 'Firm, not tight. The pinch puts your hand at the knife’s balance point, so small movements of your wrist move the tip exactly.' },
      { lead: 'Make a claw.', text: 'With your other hand, curl your fingertips under and rest them on the food, knuckles forward. Tuck your thumb behind your fingers.' },
      { lead: 'Let the knuckles guide.', text: 'Rest the flat of the blade against your front knuckles. The blade can touch them but can’t reach your fingertips.' },
      { lead: 'Cut and walk back.', text: 'Slice forward and down, or rock with the tip on the board, then move the claw back a little for the next cut. The claw sets the thickness.' },
    ],
    cues: [
      'Your fingertips are behind your knuckles the whole time.',
      'The knife moves forward as it goes down, rather than chopping straight down.',
      'Slices come out the same thickness without you thinking about it.',
    ],
    why: [
      'Holding the handle alone makes the blade a lever you steer from the far end. Pinching the blade puts your control where the cutting happens.',
      'The claw turns your knuckles into a fence. The knife has something to rest against, and your fingertips are always out of reach.',
    ],
    mistakes: [
      { problem: 'Index finger stretched along the top of the blade.', fix: 'Pinch the side of the blade instead. It gives more control and less wrist strain.' },
      { problem: 'Fingertips creeping forward.', fix: 'Slow down and check the claw before each cut until it sticks.' },
      { problem: 'Chopping straight down.', fix: 'Push forward as you cut; a sharp edge slices when it moves along its length.' },
    ],
    resources: [
      {
        title: 'A Guide to Using Your Chef’s Knife',
        by: 'America’s Test Kitchen',
        url: 'https://www.americastestkitchen.com/articles/1362-a-guide-to-using-your-chef-s-knife',
        kind: 'Article',
        note: 'Photos of the pinch grip and when you’d use the other grips.',
      },
      {
        title: 'How to hold a knife',
        by: 'Great British Chefs',
        url: 'https://www.greatbritishchefs.com/how-to-cook/how-to-hold-a-knife',
        kind: 'Guide',
        note: 'Both grips together, in a few short steps.',
      },
      {
        title: 'Technique videos',
        by: 'Jacques Pépin Foundation',
        url: 'https://jp.foundation/video/',
        kind: 'Video',
        note: 'Free videos from one of the best teachers of basic technique there has ever been.',
      },
    ],
    related: [
      { name: 'Dicing an onion', note: 'The best place to practice both grips.', href: `${T}dicing-an-onion/` },
      { name: 'Sharpening a knife on a whetstone', note: 'The grips only work with a sharp knife.', href: `${T}sharpening-a-knife/` },
    ],
  },
  {
    kind: 'guide',
    slug: 'dicing-an-onion',
    level: 'Start here',
    section: 'techniques',
    group: 'Prep',
    name: 'Dicing an onion',
    summary: 'Even pieces that cook evenly, using the onion’s own root to hold it together.',
    about: [
      'Nearly every savory cuisine starts with a cut onion, so it’s the cut worth getting good at first. The trick is the root: leave it on, and it holds the layers together while you cut.',
    ],
    time: 'About 2 minutes, once it’s familiar',
    gear: ['A sharp chef’s knife', 'A cutting board'],
    steps: [
      { lead: 'Trim and halve.', text: 'Cut off the stem end, not the root. Stand it on that flat end and cut down through the root, then peel off the skin.' },
      { lead: 'Lay it flat.', text: 'Put a half cut side down with the root facing away from you, holding it with a claw.' },
      { lead: 'Cut toward the root.', text: 'Make slices from the cut end toward the root, stopping just short of it. Angling them to follow the onion’s curve gives the most even pieces. Their spacing sets the size of the dice.' },
      { lead: 'Skip most horizontal cuts.', text: 'An onion is already in layers. One horizontal cut near the board is plenty for a large onion; none is fine for a small one.' },
      { lead: 'Cut across.', text: 'Slice across your first cuts, walking the claw back toward the root. The dice falls away as you go. Save the root for stock.' },
    ],
    cues: [
      'The half stays in one piece until the last cuts.',
      'The pieces are about the same size, so they’ll soften at the same rate.',
      'Your eyes sting less: a sharp knife crushes fewer cells than a dull one.',
    ],
    why: [
      'Pieces the same size cook in the same time, so nothing burns while the rest is still raw.',
      'Onion cells release their sting when they’re crushed. A sharp knife cuts cleanly through them; a dull one tears them open.',
    ],
    mistakes: [
      { problem: 'The onion falls apart while you cut.', fix: 'Stop your first cuts short of the root so it holds everything together.' },
      { problem: 'Several horizontal cuts and the onion slides.', fix: 'Make one, low, or none. The layers already do that job.' },
      { problem: 'Scraping the dice up with the edge.', fix: 'Turn the knife over and use the spine, or a bench scraper. The edge dulls on the board.' },
    ],
    resources: [
      {
        title: 'How to Dice an Onion',
        by: 'America’s Test Kitchen',
        url: 'https://www.americastestkitchen.com/cooksillustrated/articles/230-how-to-dice-an-onion',
        kind: 'Article',
        note: 'The classic method with clear photos of each cut.',
      },
      {
        title: 'The Absolute Best Way to Dice an Onion',
        by: 'Food52',
        url: 'https://food52.com/blog/23624-best-way-to-dice-an-onion',
        kind: 'Article',
        note: 'A test kitchen director’s no-fuss version, including when to skip the horizontal cut.',
      },
    ],
    related: [
      { name: 'Holding a knife', note: 'The grips this cut depends on.', href: `${T}holding-a-knife/` },
      { name: 'Mincing garlic', note: 'The other half of most aromatic bases.', href: `${T}mincing-garlic/` },
    ],
    findish: { label: 'Find onion recipes on Findish', query: 'q=onion' },
  },
  {
    kind: 'guide',
    slug: 'mincing-garlic',
    level: 'Start here',
    section: 'techniques',
    group: 'Prep',
    name: 'Mincing garlic',
    summary: 'Peel, mince and, when you want it smooth, mash garlic to a paste with just a knife.',
    about: [
      'How finely garlic is cut changes how it tastes. Its sharp, hot flavor forms when its cells are broken, so a fine mince or a paste is stronger than thin slices, and a whole crushed clove is gentlest of all.',
    ],
    time: 'A minute or two',
    gear: ['A chef’s knife', 'A cutting board', 'A pinch of coarse salt, for a paste'],
    steps: [
      { lead: 'Crush and peel.', text: 'Cut off the hard root end. Lay the flat of the blade on the clove, edge away from you, and press down with the heel of your hand until it cracks. The skin slips off.' },
      { lead: 'Slice it.', text: 'Slice the clove thinly, then turn the slices and cut across them.' },
      { lead: 'Rock-chop.', text: 'Rest the fingers of your free hand flat on the spine near the tip and rock the knife back and forth over the pile, gathering it with the blade now and then.' },
      { lead: 'Make a paste, if you want one.', text: 'Sprinkle a pinch of salt over the mince and drag the flat of the blade across it, pressing down, until it turns smooth. The salt grinds it.' },
    ],
    cues: [
      'The pieces are even and no bigger than a grain of rice.',
      'For a paste, it smears smooth with no bits left.',
    ],
    why: [
      'The more cells you break, the more of garlic’s sharp compound forms. A paste melts into dressings and marinades; slices stay mellow and sweet in a slow sauce.',
    ],
    mistakes: [
      { problem: 'Minced garlic burns in the pan.', fix: 'It cooks in seconds. Add it after onions have softened, or into oil that’s not yet smoking.' },
      { problem: 'Sticky garlic clings to the knife.', fix: 'Wipe the blade, or use the salt paste method, which keeps it from sticking.' },
    ],
    resources: [
      {
        title: 'How to Mince Garlic',
        by: 'America’s Test Kitchen',
        url: 'https://www.americastestkitchen.com/articles/271-how-to-mince-garlic',
        kind: 'Article',
        note: 'Peeling, mincing and the paste, in four photos.',
      },
      {
        title: 'How to Mince Garlic',
        by: 'Jessica Gavin',
        url: 'https://www.jessicagavin.com/how-to-mince-garlic/',
        kind: 'Guide',
        note: 'From a food scientist, with notes on the green sprout and how cut size changes flavor.',
      },
    ],
    related: [
      { name: 'Dicing an onion', note: 'Garlic’s usual partner.', href: `${T}dicing-an-onion/` },
      { name: 'Vinaigrette', note: 'Where a garlic paste disappears into the dressing.', href: `${R}vinaigrette/` },
    ],
    findish: { label: 'Find garlic recipes on Findish', query: 'q=garlic' },
  },
];

export const coffeeGuides: Guide[] = [
  {
    kind: 'guide',
    slug: 'steaming-milk',
    level: 'Next step',
    section: 'coffee',
    group: 'Milk',
    name: 'Steaming milk for a latte',
    summary: 'Silky, glossy milk on a home espresso machine’s steam wand, for lattes and cappuccinos.',
    about: [
      'Good latte milk is called microfoam: milk with air folded in as bubbles too small to see, so it looks like wet paint and pours in a smooth stream. It comes from two moves done in order, adding a little air while the milk is cold, then spinning it to fold that air in.',
    ],
    time: '30 to 60 seconds on a home machine',
    gear: [
      'An espresso machine with a steam wand',
      'A stainless steel pitcher, about 350 ml (12 oz) for one latte',
      'Cold whole milk, or an oat milk made for baristas',
      'A damp cloth',
      'A thermometer, until you can judge it by touch',
    ],
    steps: [
      { lead: 'Fill the pitcher.', text: 'Pour in cold milk to just below where the spout begins, about a third full. Cold milk gives you more time.' },
      { lead: 'Purge the wand.', text: 'Point it into the drip tray or a cloth and open it for a second to clear out water.' },
      { lead: 'Add the air.', text: 'Put the tip just under the surface, a little off center, and open the steam fully. Lower the pitcher slowly until you hear a soft, steady hiss like tearing paper. Do this only while the milk still feels cool, until it has grown by about a fifth for a latte, a bit more for a cappuccino.' },
      { lead: 'Spin it.', text: 'Raise the pitcher so the tip sits just below the surface and the milk spins in a whirlpool. The spin folds the bubbles in and makes them smaller.' },
      { lead: 'Stop at hot, not scalding.', text: 'When the pitcher is too hot to hold your hand on, about 55 to 65°C (130 to 150°F), close the steam, then lower the pitcher.' },
      { lead: 'Clean and finish.', text: 'Wipe the wand and purge it at once. Tap the pitcher on the counter to pop any big bubbles and swirl it until the milk is glossy, then pour soon.' },
    ],
    cues: [
      'A gentle tearing-paper hiss early on, then a quiet roll.',
      'The milk spins in a whirlpool rather than splashing.',
      'The surface looks like wet paint, with no bubbles you can see.',
    ],
    why: [
      'Milk proteins hold bubbles in place, but only while the milk is cool enough. Add air early, then spend the rest of the time heating and mixing.',
      'Past about 70°C (160°F) milk tastes cooked and the foam starts to break down, so stopping early keeps it sweet.',
    ],
    mistakes: [
      { problem: 'Big bubbles and a loud screech.', fix: 'The tip is too high. Raise the pitcher a little.' },
      { problem: 'Hot milk with no foam.', fix: 'The tip went too deep from the start. Begin right at the surface for those first seconds.' },
      { problem: 'Stiff, dry foam on top of thin milk.', fix: 'Too much air, not enough spin. Add air for a shorter time and find the whirlpool.' },
    ],
    resources: [
      {
        title: 'How to Steam Milk for Lattes and Cappuccinos at Home',
        by: 'Clive Coffee',
        url: 'https://clivecoffee.com/blogs/learn/how-to-steam-milk-for-lattes-and-cappuccinos-at-home-clive-coffee',
        kind: 'Guide',
        note: 'The mechanics in plain terms, and honest about how much a machine’s steam power matters.',
      },
      {
        title: 'Microfoam milk',
        by: 'Breville',
        url: 'https://breville.com/us/en/coffee-journey/tutorials/espresso-tutorials/microfoam-milk.html',
        kind: 'Video',
        note: 'A short tutorial on texture and temperature for home machines.',
      },
    ],
    related: [
      { name: 'Espresso', note: 'The shot the milk goes into.', href: `${C}espresso/` },
    ],
  },
];
