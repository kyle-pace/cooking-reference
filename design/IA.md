# Information architecture

How the reference is arranged, decided with Kyle on 2026-12-06 ("lets do it"), after the home page had grown into a long contents list that felt overwhelming. The principle: **the home page asks one question and answers it; the sections carry the detail.**

## Home: search first

- One question as the heading ("What do you want to cook, make or do?") and one large search box, the page's bold element. It ranks every entry in the reference with the same matching the MCP server uses (`src/lib/search-core.ts`), so "how do I braise" finds the same thing in a browser and in an assistant. The entries come from `/search.json`, fetched on the first keystroke.
- Under the box, example asks in the words someone would type. Each fills the box.
- Matches are a ruled list: name, what kind of thing it is, its one-line summary. Enter opens the first one.
- Below: the "Start here" path for someone new, and the contents as one line per section with its count. Without JavaScript the box stays hidden and the page is that contents list.
- Events: "Searched Reference" (`result_count`, `matched_all`; sent once typing stops, never the text) and "Opened Search Result" (`kind`, `position`, `result_count`).

## Header: six tabs, then seven

| Tab | Holds | Status |
| --- | --- | --- |
| Techniques | Knife work, prep, the cooking methods, **Coffee** and **Fermentation** as the last two groups | Done 2026-12-06. `/coffee/` and `/fermentation/` stay as shorter indexes; their pages keep their paths. |
| Meals | How a typical meal is built in a cuisine | Becomes **Cuisines** in step 2: a page per cuisine with its meal guide, techniques, blends and ratio variations, and links to Recipe Aha's cuisine page and the globe. |
| Ratios | The proportions, with the calculator | Unchanged |
| Blends and sauces | | Unchanged |
| Equipment | | Unchanged |
| Learn from | Teachers and courses | Unchanged |
| Ingredients | New in step 3: a page per ingredient the reference names in two or more entries, with what it is (Wikipedia and Wikidata), the techniques, ratios and blends that use it, and what it goes well with on Recipe Aha | Not started |

Section indexes keep their filter box; the home page is the only place that searches everything.

## The world cuisine globe stays on Recipe Aha

Kyle asked (2026-12-06) whether the globe should move here with the cuisine pages. It stays at `recipeaha.com/explore/globe/` because it is a 16 MB vendored explorer (globe.gl, force-graph, data for about 670 cuisines), far over this site's 50 KB JavaScript budget, and it is wired to Recipe Aha's recipe links, its weekly sync of cuisine data, its R2 image bucket and the live Wikipedia host approved for that site. The cuisine pages here will link to it ("See it on the globe", `#<cuisine-slug>`) and to Recipe Aha's cuisine pages, and its cuisine list (with Wikidata ids) can seed the cuisines here.

## Order of work

1. Home and header (done).
2. Cuisines.
3. Ingredients.
4. `foundations.json`, the MCP server and Henwood learn the two new kinds (`get_cuisine`, `get_ingredient`).
