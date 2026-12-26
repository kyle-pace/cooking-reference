# Design plan: Cooking Reference

Cooking Reference is its own site at cooking.kylepace.net/ (a lab on kylepace.dev until
2026-11-29). kp-design's `LabLayout` gives it the lab bar; under that it has its own header. The tokens live in `src/styles/theme.css`.

## Subject and audience

Kyle's public, shareable cooking reference: how to do things well, not what to cook. Techniques
(knife work first), coffee and espresso, fermentation, the ratios behind the classics, and spice blends, pastes and sauces. For home cooks who already
cook a bit and want to understand why things work, so they can improvise.

## Concept

finDish's palette (2026-11-29). Kyle found the plain black and white version (earlier the same
day) too minimal, and wants this site and finDish to move toward one shared look, since they
sit in the same world. So the reference now wears finDish's "Tomato and basil": a warm cream
page, brown-black ink, tomato for links, focus, the current section, ratio figures and bars.
Structure stays as it was: ruled lists, type sizes and whitespace, no cards or decoration.
The shared look is meant to move into kp-design later, so both sites take it from one place.

## The one bold element

Proportion bars. (Pairings, which also used them, moved to finDish on 2026-11-29.) On a ratio
page, one wide bar split into parts ("3 parts oil", "1 part acid") is the biggest thing on the
page, labeled in text so it never relies on color. Everything else is plain ruled lists.

A ratio can have any number of parts (pie dough is three, bread dough four). The bar gets one
segment for each, as wide as its share; the first is solid tomato and the rest are the pale tomato wash. A part too thin for its name, like the salt in bread dough, stays as an unlabeled sliver:
how small it is is the point, and the sentence beside the figures names every part. The bar is
hidden from screen readers, which get that sentence.

## Color

The same values as finDish (kyle-pace/recipe-search, `src/styles/theme.css`), checked for AA
there. Keep the two in step.

| Name | Light | Dark | Use |
| --- | --- | --- | --- |
| Cream (page) | #FBF5EC | #1D1714 | Background |
| Raised | #FFFDF9 | #251E1A | Inputs |
| Ink | #2A1712 | #F1E6DF | Text, buttons |
| Muted | #6E5249 | #B8A49B | Secondary text |
| Tomato | #C23B22 (links #B8341C) | #F2593C | Links, focus, the current section, ratio figures, the solid part of a bar |
| Tomato wash | #F3C9BC | #5A2C22 | The pale part of a bar |
| Line | #EFE2D6 | #332924 | Dividers |

## Type

Atkinson Hyperlegible Next throughout. Page titles at step 3; the ratio itself ("3 : 1") at
step 4, the largest type on the site. A ratio of four or more parts ("100 : 65 : 2 : 1")
drops to step 3 so it fits a phone. Numbers use tabular figures.

## Layout

The sketches below are history from before 2026-11-29; the Pairings page they show has moved to finDish's ingredient pages.

```
phone                          wide
+----------------------+       +---------------------------------------------+
| < More labs   About  |       | < More labs                          About  |
| Cooking Reference    |       | Cooking Reference                           |
| Pairings Ratios Blends|      | Pairings   Ratios   Blends and sauces       |
| [find an ingredient] |       | [search, picks,  | Goes with pork           |
| Goes with pork       |       |  cuisine view]   | Strong  ===== soy sauce  |
| ==== soy sauce       |       |                  | Good    ===   ginger     |
+----------------------+       +---------------------------------------------+
```

Ratio pages: name, the ratio in big type, the proportion bar, then the calculator, why it works,
method, swaps table, related links. Blend pages: name, what it is, amounts table, method, how it
varies, make or buy, uses.

The calculator works in the ratio's own measure: spoons and cups (ml, tbsp, cups) for sauces and
grains, a scale (g, oz, lb) for doughs, brines and cures. Weights show the reading that helps
most beside the grams: ounces, millilitres for liquids, teaspoons for salt and yeast, a count
for eggs. A ratio with one part a cook adjusts (the water in bread, the salt in a brine) has a
slider for it and, where there are well-known settings, a "Make it for" list of them.

### The indexes (added November 2026, when the lab grew to dozens of entries)

```
phone                          wide
+----------------------+       +---------------------------------------------+
| Ratios               |       | Find a ratio [            ]                 |
| Find a ratio [     ] |       | Doughs  Pastry  Sauces  Brines  Grains ...  |
| Doughs  Pastry  ...  |       | ============  ============================== |
| Bread and pasta      |       | Bread and     Bread dough    100 : 65 : 2 : 1|
| Bread dough          |       | pasta doughs  A plain loaf by weight...     |
|      100 : 65 : 2 : 1|       |               ----------------------------- |
| A plain loaf...      |       |               Fresh egg pasta      100 : 55 |
+----------------------+       +---------------------------------------------+
```

- Ratios are grouped by what they make; blends and sauces by where they come from.
- Still ruled lists. On a wide screen the group's name moves into the left margin, like the row
  labels of a chart, under a heavy ink rule, and the rows run in two columns that share rules.
- Each ratio's row ends with its figures in ink, so the index reads as a chart on its own.
- A plain line of links jumps to each group. A filter box narrows the rows by name, summary or
  ingredient; it only appears when JavaScript runs.
- The third section is named "Blends and sauces" now that it holds pastes and sauces too.

## Checked against the generated defaults

- No headline over a muted lede: one line of title, then the section links, then the tool.
- Section links are plain words with an ink rule under the current one, not pills or tabs.
- Lists are ruled rows, not card grids. The Ratios and the Blends and sauces indexes are ruled
  lists too, in groups; the group links are plain underlined words, not pills.
- No small labels above headings, no decorative dots, no middle-dot meta lines, no monospace.
- Two corner radii at most (2px on inputs, none on bars).

## The November 29 redesign: a reference, not a lab

What was wrong: the site opened on an empty pairings tool with no sense of what else was there;
detail pages ran one narrow column with half
of a wide screen empty, and every section had the same weight, so nothing led.

### Same chart, now with a contents page

The cupboard-door chart stays (palette, ruled lines, beet for the numbers; replaced by the minimal look on 2026-11-29). What changes:

- **Its own header.** A small proportion-bar mark (three segments, the bold element in
  miniature) and "Cooking Reference" as the wordmark, the five sections as plain words with the
  ink rule under the current one, and "Kyle Pace" at the far end linking to kylepace.net. On a
  phone the sections wrap under the wordmark.
- **A contents page at /.** Like the index at the back of a cookbook, not a landing
  page: one line saying what the reference is, a filter that narrows every entry at once, then
  each section as a ruled block with its name and count in the left margin (the chart's row
  labels) and its entries in columns. Techniques and Coffee show a one-line summary per entry;
  Ratios show their figures in ink; Blends and sauces are names only, grouped by region, so the
  whole reference fits on a few screens. Pairings is a single row with a search that jumps into
  the tool.
- **Two columns on wide screens.** Detail pages put the reading (why, method, steps) in a column
  of about 70 characters and a side column for what a cook glances at while working: the
  calculator on a ratio page, the gear and the cues on a technique page. The side column sticks
  while the reading scrolls. On a phone it falls back into the flow, calculator first.
- **Technique and coffee guide pages** follow one shape: what it is, what you need, the steps
  (numbered, each with a short bold lead), how you know it's right (cues), why it works, common
  mistakes as problem and fix, then "Learn it from": the best outside videos, articles and
  classes, each credited with who made it and one line on why it's worth the time. Links go out
  to the creator; nothing is embedded (an embed would load YouTube's scripts, which needs Kyle's
  OK first).

```
phone                          wide
+----------------------+       +---------------------------------------------+
| ▮▮▯ Cooking Reference|       | ▮▮▯ Cooking Reference   Techniques Coffee   |
| Techniques Coffee    |       |   Ratios Blends Pairings          Kyle Pace |
| Ratios Blends ...    |       |---------------------------------------------|
|----------------------|       | Sharpening a knife                          |
| Sharpening a knife   |       | Steps            ...      | You'll need     |
| You'll need          |       | 1 Soak the stone ...      | Cues            |
| Steps 1 2 3          |       | Why it works              | (sticky)        |
| Learn it from        |       | Learn it from             |                 |
+----------------------+       +---------------------------------------------+
```

### Checked against the generated defaults (redesign)

- The contents page has no hero, no big headline over a muted sentence, no buttons: one line of
  title and one sentence, then the index itself.
- Sections are ruled blocks with labels in the margin, not a grid of identical cards.
- Resource links are ruled rows with the creator's name in plain text, not cards with icons;
  the kind (video, article, class) is a word in the row, not a colored badge.

## Equipment (2026-12-02)

Kyle asked for equipment recommendations, starting with The Woks of Life's wok-buying video. An
equipment page uses the guide page's shape, so nothing new to learn: the summary and "Rather
watch?" up top, "The short version" in the sticky side column (what to buy, in a few words
each, for glancing at while shopping), then what to look for as a numbered list with bold
leads, what to skip in the mistakes style (problem, then why), looking after it, "Learn it
from" with the pick first, what to cook with it, and Sources. No cards, no product photos, no
shop buttons. The share card's one bold element is the wok's profile drawn as a tomato curve.

## The home-cook pass (2026-11-29, afternoon)

Kyle asked for a pass outside the earlier constraints, for the home cook, with more trusted creators.
References looked at on Mobbin: Julienne (big numbered steps, a cook action), Blue Apron's recipe
card (tick-off steps, tools first), Noom's library (short learning paths by topic) and a few
directory pages (Base44, Meetup: a filter row over a list of people).

- **Start here** on the contents page: five numbered techniques in order for someone new, on a
  thin ink rule above it. Long sections show their first nine; searching shows all.
- **Learn from** (`/learn/`): the trusted teachers as ruled rows in two columns: name (their own
  link), what kind of source and who, why they're worth it, what they're good for, and the best
  first thing to open. Square-cornered topic buttons above, like the tabs of a recipe card file;
  the pressed one is filled ink.
- **Guide pages for use at the stove:** level and time up front, a Cook mode button (ink fill,
  ink when on), a "Rather watch?" link, and steps that tick off: big numbers, the whole step
  is the tap target, a ticked step fades to the muted ink (not struck through, so it can still be re-read).

## Flour and bay (2026-12-06): calmer, and its own site

Kyle, looking at the live site: the colors and the little bar logo were hard on the eyes, the
header shouldn't send people to kylepace.net, and the site should stand more on its own.

References on Mobbin: Julienne's web app (a wordmark, then plain section links in one row, ink
on near-white, a near-black dark mode, the only color in one small button), Tripadvisor's
article pages (a quiet second row of section words under the brand, the current one underlined
in ink), Substack's reader (nothing in the header but the wordmark; the reading carries the
page). None of the calm reading sites uses a saturated accent, and none in dark mode.

### What changed

- **Palette.** Tomato is gone. The page is a soft off-white ("flour") or a near-black, the ink
  is a neutral near-black, and the one accent is a deep bay-leaf green, kept for links, focus,
  the ratio figures and the solid part of a bar. Low chroma in both modes, so nothing glows.
  finDish keeps its tomato; the two sites no longer share values (Kyle's call wins over the
  2026-11-29 note above).
- **Header.** The wordmark in ink, then the sections as plain words. Ink only: the current
  section is marked by weight and an ink rule, not by color. No mark, and no name or link off
  the site. On a wide screen the sections sit at the end of the wordmark's line; on a phone they
  wrap under it. The footer keeps "Made by Kyle Pace" and About, Privacy and Accessibility.
- **The bars** (still the one bold element) are bay with a sage wash, so a ratio page still
  reads as a chart, in a color that sits still.
- **Share cards and favicon** take the same values. The favicon (favicon-v3.svg, Kyle's pick on
  2026-12-06) is a flour-colored bay leaf with a bay midrib on a bay-green rounded tile; in dark
  mode the tile is the light bay and the leaf the near-black page. The solid tile keeps it readable
  at 16 px and lets it double as an app icon. It replaced the three-bar mark, which read as
  nothing in a tab. Each change gets a new file name so search engines drop the old one.

| Name | Light | Dark | Use |
| --- | --- | --- | --- |
| Flour (page) | #F6F3EC | #191B19 | Background |
| Raised | #FFFEFB | #222522 | Inputs |
| Cast iron (ink) | #232420 | #EBE8E1 | Text, buttons, the current section |
| Muted | #5C5B55 | #AEABA3 | Secondary text, section links at rest |
| Bay | #2F5B44 (links #2A523D) | #9FC5A7 (links #A9CDB0) | Links, focus, ratio figures, the solid part of a bar |
| Sage wash | #D3DFD3 | #2D3B31 | The pale part of a bar |
| Line | #E2DED5 | #2D302D | Dividers |

Checked: ink on page 14:1 both modes; muted 6.2:1 light, 7.6:1 dark; links 8:1 light, 9.9:1
dark; bay against sage (the two parts of a bar) 5.7:1 and 6.2:1; white on bay (filled buttons)
7.8:1.

```
phone                          wide
+----------------------+       +---------------------------------------------+
| Cooking Reference    |       | Cooking Reference    Techniques Meals Coffee|
| Techniques Meals     |       |              Fermentation Ratios Blends ... |
| Coffee Fermentation  |       |---------------------------------------------|
| Ratios Blends ...    |       | Béchamel and roux                           |
|----------------------|       | 8 : 1 : 1  [====bay=====|sage|sage]         |
+----------------------+       +---------------------------------------------+
```

### Checked against the generated defaults

- Still no hero, no pills, no cards. The header is two kinds of plain text.
- One accent, spent on the bars and links; the header has none.

## Play (2026-12-06): Dish drop and Name the cuisine

Kyle asked to bring back his cuisine guessing game. Dish drop was a prototype in
kyle-pace/world-cuisines (drop.html, 2026-11-10, never linked); it now lives here at
`/play/dish-drop/`, with a multiple-choice sibling at `/play/name-the-cuisine/` (Kyle picked
"Dish drop plus Name the cuisine" on 2026-12-06). `/play/` lists the two.

**Subject and who it's for.** Curious eaters, not trivia experts: five dishes a day, the same for
everyone, and every answer leads to the dish's and the cuisine's pages here.

**The one bold element: the order ticket**, kept from the prototype. The dish arrives on a paper
kitchen ticket (square corners, torn bottom edge, "Order 2 of 5"); at the reveal it fills in like
a filled order, and at the end it becomes the check, listing all five. In Name the cuisine the
ticket sits in the page column; in Dish drop it is clipped over the globe. Everything around it
stays quiet.

**Colors.** The ticket is paper in both modes: Raised (#fffefb) with Cast iron ink (#232420),
Muted (#5c5b55, 6.6:1) and Bay links (#2a523d, 8.6:1). Dish drop's stage is the globe's own dark
(as on `/globe/`): sea #0b0d10, land #353b36, land under the pointer #4a544b, the arc and the
answer's pin in light bay (#9fc5a7, 9.9:1 on the sea), your pin in paper (#fffefb). Pins carry
their label ("Your pin", the cuisine's name), so color is never the only cue. Choices in Name the
cuisine are full-width buttons ruled like the site's lists; after you answer, the right one says
"Right answer" and a wrong pick says "Your pick", in words beside the color.

**Layout**

```
Dish drop, desktop                        Name the cuisine, any width
+ header -----------------------------+   + header --------------+
| +---------+                         |   | Name the cuisine      |
| | TICKET  |        globe            |   | +------------------+  |
| | photo   |                         |   | | TICKET  photo    |  |
| +--/\/\---+                         |   | | Which cuisine?   |  |
|        [ Or type a country ][Lock]  |   | | [ choice ] x 4   |  |
+-------------------------------------+   | +--/\/\/\/\/\/\----+  |
```

**Checked against the generated defaults:** no hero over a pill button, no card grid on `/play/`
(two ruled entries, like the home page's contents), no dots, no small labels over headings.

## Usability pass with mock visitors (2026-12-08)

Kyle asked for another Mobbin pass and some mock user testing. Five made-up visitors walked a
local build on a phone (390 px) and a laptop:

1. A new cook sent a link to Dicing an onion, cooking with the phone propped up. Worked well:
   level and time up front, tick-off steps, Cook mode. No change.
2. Someone brining chicken who types "brine chicken" on the home page. Found Brining and Wet
   brine first; the calculator answered the amount. No change.
3. Someone back from Japan who types "japanese", then "pad thai". **Nothing about Japanese
   cuisine or any dish came up**, though the site has a page for each (the box searched only the
   techniques, ratios, blends and teachers). On the Japanese cuisine page, a 900-character
   Wikipedia quotation filled the first phone screen before anything of the reference's own.
4. Someone with fennel left over who types "fennel". Only three blends that contain it; the
   Fennel seed page and its "Goes well with" never showed. On that page, "Find recipes with
   fennel Seed": the grocery list's Title Case leaking into a sentence.
5. Someone typing fast: "bra" found nothing until the word was whole, and "garm masala" put
   Chaat masala first.

References on Mobbin: Erewhon's and DoorDash's search (results from the first letters, names
first), Airbnb's and Klook's listings (a long description cut after a few lines with "Show
more"), Klook's section tabs under a listing's top, and A to Z lists with a letter row (Rover,
Klook; the Ingredients index already has one).

What changed:

- The home box finds every cuisine, ingredient and dish too (`/search-more.json`), a little below
  the reference's own entries when they tie. The placeholder says "Dish, cuisine or technique".
- Matching forgives a half-typed word and one wrong letter, against names only.
- Long Wikipedia openings show their first sentences, then "Read the rest" (native `<details>`).
- Cuisine pages with two or more sections get an "On this page" row of plain links under the
  opening (a plain row of words like the index's group links, not tabs or pills).
- Ingredient names are in sentence case, like every other name here.

Followed up the same evening (Kyle: "Let's do the fixes"):

- The catalog's Eggs page described duck eggs: the explorer maps several egg articles to the
  catalog's `eggs` and the first one won. It now points at Wikipedia's "Eggs as food" (pinned in
  `scripts/ingredient-titles.json` so the next `npm run ingredients` keeps it), and five unused
  catalog items with the same kind of slip were pinned too (bread, dried pasta, fresh herbs,
  cooking oil, Asian greens).
- A dish's ingredient list names each thing once: singular and plural, or with and without
  Wikipedia's bracketed note, are one item, and the bracket is left off ("Lime", not "Lime
  (fruit)"). Different things stay apart (Potato and Sweet potato; Bean sprouts and Mung bean sprout).
- "Goes well with" names read in sentence case too.
- The display-settings button already tucks away while the page scrolls down (kp-design); the
  overlap seen in the first pass was a still, full-page screenshot. No change.
## Cookbook (2026-12-10): less generated, more printed

Kyle: the site still looked a bit AI generated. He approved six directions: a real serif for
headings, a warmer paper palette with one food color, fewer rounded boxes, real photos, a more
editorial voice and a few uneven layouts. What was already true stayed (no cards, no pills, one
accent, ruled lists); this pass is about type, photos and a few breaks in the grid.

- **Type.** Newsreader (OFL, self-hosted from `@fontsource-variable/newsreader`, the weight axis
  only: 58 KB, italic 65 KB) for the wordmark, page titles, section headings and a few set
  pieces: the italic kicker under a title, dish names under photos and
  the pull quote. Everything people read or cook from stays in Atkinson Hyperlegible Next:
  paragraphs, steps, amounts, labels, list rows, buttons. This is a project exception to the
  principles' "Atkinson for all text", at Kyle's request; the device-font setting still swaps the
  serif out (it sets `--font-display`).
- **Palette.** The same Flour and bay, warmed slightly: a little yellow in the page, a little
  brown in the ink, warmer rules. Bay stays the one color.
- **Links** are ink with a bay underline, like a printed cross-reference, instead of bay text,
  so a page full of links doesn't turn green. The underline is what marks a link; hover brings
  the bay up.
- **Square corners.** `--radius` is 0 and inputs keep a 2 px hairline. Photos, the search box,
  its button and the dialog are square.
- **Section headings** in the reading column sit on a thin ink rule, a size up, in the serif.
  Headings that only label a row or the side column stay in Atkinson.
- **The opener (uneven layout).** Cuisine, ingredient and dish pages open like a cookbook
  chapter: the photo on the left at the size it's stored (500 px, so it's never blown up), the
  name set large beside it on the photo's lower edge, an italic line under it, and a 3 px ink
  rule under both. On a phone the photo runs edge to edge above the name. Without a photo it's
  just the title.
- **Plates.** A cuisine page shows its first four dishes with photos as a row of plates (photo,
  italic name, the "Made with" line), the rest as the list. The home page has "Dishes this
  week": three dishes with photos, one large and two under it, picked by the week's number
  (`dishesOfTheWeek()` in `src/data/explorer.ts`) from dishes with a cuisine page here and
  recipes to find. Credits fold under one small "Photo credits" line below the plates (since 2026-12-26,
  Kyle: they "dont need to be so big"), each naming the photographer and licence and linking
  the Commons file.
- **Recipe plates.** "Recipes to try" uses the same plate (added later on 2026-12-10, Kyle:
  richer previews): the recipe site's own photo at 4:3, square, the recipe's name in the serif
  (upright, not italic: recipe names run long) with the bay underline, and the site and time
  muted under it. Two across on a phone, three in the reading column. No credits line: each
  photo is the cook's own, on a link to the cook's own page. A missing photo is an empty plate
  drawn in CSS on the line color.
- **Pull quotes.** Technique, coffee and fermentation pages lift the first sentence of "Why it
  works" into a large italic quote on a short bay rule between the steps and the reading. It
  repeats a sentence that follows, so it's hidden from screen readers, and Cook mode hides it.
- **Editorial voice.** Not written in this pass: the notes should be Kyle's own opinions, not
  generated ones. The pull quotes use the reference's own words.

Contrast (light / dark): ink on page 14.5 / 14.3; muted 6.2 / 7.8; bay links 7.8 / 10.1; bay
figures 6.8 / 9.2; page color on a bay button 6.8 / 9.2.

| Name | Light | Dark |
| --- | --- | --- |
| Flour (page) | #F5F0E6 | #1A1916 |
| Raised | #FFFDF8 | #24221E |
| Cast iron (ink) | #221F1A | #EDE7DC |
| Muted | #5E584F | #B2ACA1 |
| Line | #DDD5C6 | #36322B |
| Bay, sage | unchanged | unchanged |

### Checked against the generated defaults

- The big headline is a serif question over a search box, not a muted sentence and a pill.
- One corner radius: none. No cards: plates are photos with names, no box or shadow.
- No small labels above headings: the kicker goes under the title.
- Boldness is spent on the openers and plates; the lists stay quiet.

Followed up the same evening (Kyle): the numbered "New to cooking? Start here" row left the home
page, which didn't have room for it beside the contents and the plates; the same five pages are
now one sentence under the Techniques lead. The "Try" asks under the search box change on each
visit (six from a pool of 32). The name is written "Cooking Reference", both words capitalized.

## Spice drawer (2026-12-12): a color for each section

Kyle: "the whole site is pretty plain and not very colorful." Three directions were mocked up on
the home page, Japanese cuisine and Braising, in light, dark and on a phone: A, a food color for
each section; B, one tomato-red band across the top of every page with saffron; C, the page
itself painted butter yellow (aubergine at night). Kyle picked A. Mockups are in the project's
files, `color-2026-12-12/`.

The idea comes from cookbooks with colored chapter tabs: you can tell where you are at a glance,
and the colors teach themselves because the header and the home page's contents are the key.

- **Where the color goes.** Each section's pages set its color as `--accent` and `--accent-ink`
  and its pale tint as `--beet-wash` and `--sec-wash` (on `.cr[data-section]`, set from `current`
  in `Page.astro`). So the bars, ratio figures, step numbers, link underlines, focus ring, pull
  quote, the opener's rule, the rules over section headings and the page title all follow. The
  header sits on the section's pale band, full width, ruled in its color.
- **Where it doesn't.** Reading text and links stay ink, so long pages stay calm. Home, About
  and Play keep bay; the home page gets paprika for its search button and links, with a saffron
  offset behind the box.
- **The key.** The header's section words are plain ink; only the current one is bold, in its
  color, with a thick rule on the band's thinner one (every word on its own colored rule was
  tried first; Kyle found eight rules at once read as noise). The home page's contents keeps plain ink rows with
  each name underlined in its section's color (it first had a colored bar, a wash and colored
  names; Kyle found that hard to read, so the underline is the only color left). Color is never the only signal: the current
  section is also bold, and every row is named.
- **Phones.** When the header's sections wrap, the current one keeps a thinner rule of its own
  above the band's rule.

| Section | Color | Light | Dark | Wash light | Wash dark |
| --- | --- | --- | --- | --- | --- |
| Techniques (coffee, fermentation) | Paprika | #A3401F | #F2A07F | #F6DFD2 | #3A2219 |
| Cuisines (meals, dishes) | Saffron | #8A5600 | #F0C35C | #F6E6C2 | #362A12 |
| Ingredients | Herb | #2E6A39 | #8FD19B | #DCEBD8 | #1D2F20 |
| Ratios | Beet | #7D2B5C | #E8A4CC | #F1DBE7 | #341D2B |
| Charts | Enamel blue | #1E5A8C | #9CC7EF | #D9E6F2 | #172636 |
| Blends and sauces | Chili | #A02A2C | #F39B97 | #F5D9D6 | #3A1B1B |
| Equipment | Verdigris | #28625F | #8BD0CC | #D6EAE8 | #162D2C |
| Learn from | Aubergine | #5B3C8C | #C4AEF0 | #E5DDF2 | #271F37 |

Contrast, every section: its color on the page 5.4 to 7.8 light, 8.3 to 10.6 dark; on its own
wash 5.0 to 6.8 light, 7.1 to 8.7 dark; ink on the wash 12.3 or more; the page color on the
color (filled buttons) the same as the color on the page. All AA for text.

### Checked against the generated defaults

- Eight colors, but each spends itself in the same few places (band, rules, title, figures), so
  no page has more than its own color plus the header's key.
- No colored dots or squares: the color sits on rules and words that already carry meaning.

## More photos (2026-12-24)

Kyle: the site is "lacking visuals like images right now". The credited photos were already here
(about 2,470 dishes and ingredients) but only showed on their own pages.

- Technique, blend, meal and equipment pages open like the cuisine pages: photo left, name and
  summary beside it, the rule in the section's color. On a phone the photo runs edge to edge
  first. Ratios keep their figures and bar first, with the photo under them.
- List rows carry one small photo at the end, never at the start: names keep one straight left
  edge, and a row without a photo just runs wider instead of leaving a hole.
- Long A to Z lists stay names. Dishes and Ingredients get a short shelf of plates above them.
- The home page's contents stay plain ink (Kyle's call on 2026-12-12); its photos stay in one
  place, "Dishes this week", now five instead of three.
- No generic food photos: a photo is of a dish made this way and says which one it is. Since
  2026-12-26 technique and equipment pages show the step or the tool itself where Commons has a
  good picture of it (kneading hands, a knife on a whetstone, a cast-iron pan).
