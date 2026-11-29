# Design plan: Cooking reference

Cooking reference is a lab at cooking.kylepace.net/ (cooking.kylepace.net-reference/ until
2026-11-29). kp-design's `LabLayout` gives it the lab bar; under that it has its own header. The tokens live in `src/styles/theme.css`.

## Subject and audience

Kyle's public, shareable cooking reference: how to do things well, not what to cook. Techniques
(knife work first), coffee and espresso, what goes with what (pairings drawn from the recipes
Findish searches), the ratios behind the classics, and spice blends, pastes and sauces. For home cooks who already
cook a bit and want to understand why things work, so they can improvise.

## Concept

The reference chart taped inside a kitchen cupboard door: a printed sheet on pale card stock,
ruled lines, one strong ink color for the numbers that matter, a second for links. Dark mode is
the same chart under a dim kitchen light: dark green-black paper, pale ink.

## The one bold element

Proportion bars. On the pairings list, a beet bar shows how strong each pairing is. On a ratio
page, one wide bar split into parts ("3 parts oil", "1 part acid") is the biggest thing on the
page, labeled in text so it never relies on color. Everything else is plain ruled lists.

A ratio can have any number of parts (pie dough is three, bread dough four). The bar gets one
segment for each, as wide as its share; the first is solid beet and the rest are the pale beet
wash. A part too thin for its name, like the salt in bread dough, stays as an unlabeled sliver:
how small it is is the point, and the sentence beside the figures names every part. The bar is
hidden from screen readers, which get that sentence.

## Color

Carried over from the Flavor pairings test page (November 2026), which Kyle has already seen.

| Name | Light | Dark | Use |
| --- | --- | --- | --- |
| Paper | #f2f5f1 | #131917 | Page |
| Sheet | #ffffff | #1b2320 | Inputs and raised panels |
| Ink | #1b2420 | #e8eee9 | Text |
| Quiet | #55625b | #a3b1a9 | Secondary text (5.9:1 light, 7.4:1 dark) |
| Rule | #c9d3cc | #35423c | Decorative lines only |
| Beet | #8a1f4f | #ee8db4 | The bars and the current section |
| Leek | #2f6240 | #93cfa3 | Links and focus rings |

## Type

Atkinson Hyperlegible Next throughout. Page titles at step 3; the ratio itself ("3 : 1") at
step 4, the largest type in the lab, in beet. A ratio of four or more parts ("100 : 65 : 2 : 1")
drops to step 3 so it fits a phone. Numbers use tabular figures.

## Layout

```
phone                          wide
+----------------------+       +---------------------------------------------+
| < More labs   About  |       | < More labs                          About  |
| Cooking reference    |       | Cooking reference                           |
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
- Each ratio's row ends with its figures in beet, so the index reads as a chart on its own.
- A plain line of links jumps to each group. A filter box narrows the rows by name, summary or
  ingredient; it only appears when JavaScript runs.
- The third section is named "Blends and sauces" now that it holds pastes and sauces too.

## Checked against the generated defaults

- No headline over a muted lede: one line of title, then the section links, then the tool.
- Section links are plain words with a beet rule under the current one, not pills or tabs.
- Lists are ruled rows, not card grids. The Ratios and the Blends and sauces indexes are ruled
  lists too, in groups; the group links are plain underlined words, not pills.
- No small labels above headings, no decorative dots, no middle-dot meta lines, no monospace.
- Two corner radii at most (2px on inputs, none on bars).

## The November 29 redesign: a reference, not a lab

What was wrong: the site opened on an empty pairings tool with no sense of what else was there;
detail pages ran one narrow column with half
of a wide screen empty, and every section had the same weight, so nothing led.

### Same chart, now with a contents page

The cupboard-door chart stays (palette, ruled lines, beet for the numbers). What changes:

- **Its own header.** A small proportion-bar mark (three beet segments, the bold element in
  miniature) and "Cooking reference" as the wordmark, the five sections as plain words with the
  beet rule under the current one, and "Kyle Pace" at the far end linking to kylepace.net. On a
  phone the sections wrap under the wordmark.
- **A contents page at /.** Like the index at the back of a cookbook, not a landing
  page: one line saying what the reference is, a filter that narrows every entry at once, then
  each section as a ruled block with its name and count in the left margin (the chart's row
  labels) and its entries in columns. Techniques and Coffee show a one-line summary per entry;
  Ratios show their figures in beet; Blends and sauces are names only, grouped by region, so the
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
| ▮▮▯ Cooking reference|       | ▮▮▯ Cooking reference   Techniques Coffee   |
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

## The home-cook pass (2026-11-29, afternoon)

Kyle asked for a pass outside the earlier constraints, for the home cook, with more trusted creators.
References looked at on Mobbin: Julienne (big numbered steps, a cook action), Blue Apron's recipe
card (tick-off steps, tools first), Noom's library (short learning paths by topic) and a few
directory pages (Base44, Meetup: a filter row over a list of people).

- **Start here** on the contents page: five numbered techniques in order for someone new, on a
  raised sheet with a beet top rule. Long sections show their first nine; searching shows all.
- **Learn from** (`/learn/`): the trusted teachers as ruled rows in two columns: name (their own
  link), what kind of source and who, why they're worth it, what they're good for, and the best
  first thing to open. Square-cornered topic buttons above, like the tabs of a recipe card file;
  the pressed one is filled beet.
- **Guide pages for use at the stove:** level and time up front, a Cook mode button (ink fill,
  beet when on), a "Rather watch?" link, and steps that tick off: big beet numbers, the whole step
  is the tap target, a ticked step fades to the muted ink (not struck through, so it can still be re-read).
