# Information architecture

How the reference is arranged, decided with Kyle on 2026-12-06 ("lets do it"), after the home page had grown into a long contents list that felt overwhelming. The principle: **the home page asks one question and answers it; the sections carry the detail.**

## Home: search first

- One question as the heading ("What do you want to cook, make or do?") and one large search box, the page's bold element. It ranks every entry in the reference with the same matching the MCP server uses (`src/lib/search-core.ts`), so "how do I braise" finds the same thing in a browser and in an assistant. The entries come from `/search.json`, fetched on the first keystroke.
- Under the box, example asks in the words someone would type. Each fills the box.
- Matches are a ruled list: name, what kind of thing it is, its one-line summary. Enter opens the first one.
- Below: the "Start here" path for someone new, and the contents as one line per section with its count. Without JavaScript the box stays hidden and the page is that contents list.
- The one paragraph about the site (how many entries, what they are, that every fact says where it comes from) is not on the page: it sits in a native dialog behind a quiet "What is this?" button at the end of the Try line (Kyle, 2026-12-07: the line under the box had to go; "that sort of thing should be in an inviting modal"). Esc, the Got it button, a click on the dimmed page or a link inside close it. Event: "Opened Home Note" (`opened_from: home`).
- Events: "Searched Reference" (`result_count`, `matched_all`; sent once typing stops, never the text) and "Opened Search Result" (`kind`, `position`, `result_count`).

## Header: six tabs, then seven

| Tab | Holds | Status |
| --- | --- | --- |
| Techniques | Knife work, prep, the cooking methods, **Coffee** and **Fermentation** as the last two groups | Done 2026-12-06. `/coffee/` and `/fermentation/` stay as shorter indexes; their pages keep their paths. |
| Cuisines | 592 cuisines seeded from the globe's data (Kyle, 2026-12-06: "all sourced"), each with its Wikipedia article and Wikidata item, family, meal guide, techniques, blends, ratio versions, globe and recipe links. The meal guides keep `/meals/` and light this tab. | Done 2026-12-06; photos with credits from the globe's Commons set the same evening (Kyle: "these pages are full without imagery"). The index leads each continent with the cuisines that have something here and folds the rest since the same evening (Kyle: too dense), and 426 pages gained their dishes, key ingredients, recipe sites and cookbooks from the globe's data (Kyle: most were thin, with no linked sites). Still to write: a paragraph per cuisine in our own words; a cuisine with nothing of the reference's own is `noindex` until then. |
| Ratios | The proportions, with the calculator | Unchanged |
| Blends and sauces | | Unchanged |
| Equipment | | Unchanged |
| Learn from | Teachers and courses | Unchanged |
| Ingredients | A page per ingredient the reference names (150), keyed by KitchenCatalog id so it is the same item across Kyle's kitchen apps, with the catalog's names, what it is (Wikipedia and Wikidata), its photo, the techniques, ratios and blends that use it, and its recipes, pairings and globe spot on Recipe Aha | Done 2026-12-06 (Kyle: "also missing an ingredient index so far"). Every named ingredient has a page, not only those in two or more entries: the one-entry pages are short but true, and the count sorts them. The Obsidian index is still to compare from a laptop session. |

Section indexes keep their filter box; the home page is the only place that searches everything. The home search box is 60rem wide at most, wider than the reading measure (Kyle, 2026-12-06: 44rem read as too narrow).

## The world cuisine globe stays on Recipe Aha, for now

Kyle asked (2026-12-06) whether the globe should move here with the cuisine pages. It stays at `recipeaha.com/explore/globe/` because it is a 16 MB vendored explorer (globe.gl, force-graph, data for about 670 cuisines), far over this site's 50 KB JavaScript budget, and it is wired to Recipe Aha's recipe links, its weekly sync of cuisine data, its R2 image bucket and the live Wikipedia host approved for that site. The cuisine pages here will link to it ("See it on the globe", `#<cuisine-slug>`) and to Recipe Aha's cuisine pages, and its cuisine list (with Wikidata ids) seeds the cuisines here.

Kyle (2026-12-06) thinks the globe probably belongs here in the end, since it is more reference than recipe search, and is open to waiting. Moving it would mean: a JavaScript budget line for `/cuisines/globe/` only (the explorer is about 16 MB with its libraries and data), the weekly sync workflow and the `vendor/explore/` copy moved or shared, the Wikimedia photos' R2 bucket and the live Wikipedia host approved for this site in `.agents/allowed-hosts.txt`, and the explorer's dish and ingredient pages given a home (they would become the Ingredients section's seed). Recipe Aha's cuisine pages would then link here for the globe. A separate step, after Ingredients.

## Order of work

1. Home and header (done).
2. Cuisines (done).
3. Ingredients (done 2026-12-06, from the entries' own ingredient ids and KitchenCatalog). Kyle also wants to compare it with the ingredient index in his Obsidian vault; read it from a laptop session for anything the list or the shape is missing (the vault is not reachable from a cloud session; see the Confluence page).
4. `foundations.json`, the MCP server and Henwood learn the two new kinds (`get_cuisine`, `get_ingredient`).
