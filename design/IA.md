# Information architecture

How the reference is arranged, decided with Kyle on 2026-12-06 ("lets do it"), after the home page had grown into a long contents list that felt overwhelming. The principle: **the home page asks one question and answers it; the sections carry the detail.**

## Home: search first

- One question as the heading ("What do you want to cook, make or do?") and one large search box, the page's bold element. It ranks every entry in the reference with the same matching the MCP server uses (`src/lib/search-core.ts`), so "how do I braise" finds the same thing in a browser and in an assistant. The entries come from `/search.json`, fetched on the first keystroke, and since 2026-12-08 every cuisine, ingredient and dish from `/search-more.json`, fetched beside it (a mock test found "japanese", "fennel" and "pad thai" answered by none of their pages). The MCP server doesn't search those yet.
- Under the box, example asks in the words someone would type. Each fills the box.
- Matches are a ruled list: name, what kind of thing it is, its one-line summary. Enter opens the first one.
- Below: the "Start here" path for someone new, and the contents as one line per section with its count. Without JavaScript the box stays hidden and the page is that contents list.
- The one paragraph about the site (how many entries, what they are, that every fact says where it comes from) is not on the page: it sits in a native dialog behind a quiet "What is this?" button at the end of the Try line (Kyle, 2026-12-07: the line under the box had to go; "that sort of thing should be in an inviting modal"). Esc, the Start exploring button, a click on the dimmed page or a link inside close it. Event: "Opened Home Note" (`opened_from: home`).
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

## The world cuisine globe lives here (since 2026-12-06)

Kyle asked (2026-12-06) whether the globe should move here with the cuisine pages, first leaving it on Recipe Aha (`recipeaha.com/explore/globe/`) until Ingredients was done, then moving it the same day: it is more reference than recipe search. It is at `/globe/` and lights the Cuisines tab; the cuisine and ingredient pages link to it (`/globe/#<cuisine-slug>`), and their dish and ingredient links go to its page browser when the reference has no page of its own. No redirects from the old addresses (Kyle: "so few people use that, it can just move over"); Recipe Aha's globe page was removed and its links point here, while Recipe Aha keeps its recipes, Browse, About sections and the data its app reads. The JavaScript budget is kept by the frame: `/globe/` ships a few lines, and globe.gl and its data load only inside it. Its photos are served from this site (`/globe/img/`), and the live Wikipedia intros it asked for are switched off, so the only outside host is Recipe Aha's covers. Still open: how recipes link to cuisines now (Kyle: "we can figure that out"), and whether the explorer's dish pages become pages of the reference's own.

## Order of work

1. Home and header (done).
2. Cuisines (done).
3. Ingredients (done 2026-12-06, from the entries' own ingredient ids and KitchenCatalog). Kyle also wants to compare it with the ingredient index in his Obsidian vault; read it from a laptop session for anything the list or the shape is missing (the vault is not reachable from a cloud session; see the Confluence page).
4. `foundations.json`, the MCP server and Henwood learn the two new kinds (`get_cuisine`, `get_ingredient`).
