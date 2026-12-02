# Design plan: Cooking reference

Cooking reference is its own site at cooking.kylepace.net/ (a lab on kylepace.dev until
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
  miniature) and "Cooking reference" as the wordmark, the five sections as plain words with the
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
