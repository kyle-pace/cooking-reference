# Cooking Reference

How to cook well without a recipe, for home cooks, at [cookreference.com](https://cookreference.com/). The home page is a search box over everything (the same matching the MCP server uses, see `design/IA.md`); the header has Techniques, Cuisines, Ingredients, Ratios, Charts, Blends and sauces, Equipment and Learn from. Its sections:

- **Techniques**: knife work (sharpening, honing, the pinch grip and the claw, dicing an onion, mincing garlic, julienne and brunoise, chiffonade), prep (mise en place, butterflying and spatchcocking, zesting citrus) and the cooking methods: braising, stewing, searing, roasting, steaming, stir-frying, deep frying, deglazing, tempering spices, velveting, red cooking, dum pukht, tempura, sous vide, smoking, brining, pickling, kneading, hot pot and more (about 50). Each has the steps, how you know it's right and common mistakes. Knife pages link the best outside videos and guides; method pages take their facts from Wikipedia (CC BY-SA) and Wikidata (CC0), cited under Sources, in our own words. Every other entry (knife and prep guides, ratios, blends) names its Wikipedia article and Wikidata item as background for what the thing is, and every entry page carries them in JSON-LD (`src/lib/structured-data.ts`).
- **Cuisines** (`/cuisines/`, added 2026-12-06): 592 cuisines seeded from the world cuisine explorer's list (kyle-pace/world-cuisines, from the copy in `vendor/explore/`), each with its Wikipedia article, Wikidata item and Wikidata's one-line description, where it sits (continent, region, parents, children), and what the reference holds about it: the meal guide, the techniques tagged to it, its blends and sauces, ratios with a version from it, and its recipes on Recipe Aha and place on the globe. A cuisine with nothing here yet is a page but asks not to be indexed. Most cuisine pages (474 of 592), and the ratios and blends whose Wikidata item the explorer has a photo for, show a freely licensed Wikimedia Commons photo with its credit, from the explorer's set served by this site's `/globe/img/` route (`npm run images`, see `src/data/images.ts`). Each also lists, from the explorer's data, its dishes, best first (`src/data/cuisine-dishes.ts` ranks them at build time with `src/lib/dish-rank.mjs`: dishes of this cuisine alone before shared ones, then by recipes named for them, a photo and a list of what goes in them, so sushi and ramen lead Japanese cooking; "Every Japanese dish" opens `/dishes/?q=Japanese`), the ingredients they lean on, and the recipe sites and cookbooks to learn it from (`npm run cuisine-more [path to a recipe-aha clone]` refreshes `src/data/cuisine-more.json` and ranks its dishes the same way). A quoted intro that isn't about food (a title Wikipedia redirects to the place, as Kenyan cuisine does to Culture of Kenya) is left off, and so is a Wikidata line that describes the place or people rather than the food. `npm run cuisines [path to a recipe-aha or world-cuisines clone]` refreshes `src/data/cuisines.json`; it refuses a thin list.
- **Ingredients** (`/ingredients/`, added 2026-12-06): one page per ingredient the reference names (150 so far), by its KitchenCatalog id, so it is the same item as on Recipe Aha, in Grocery Deals and in Henwood. Each has the catalog's name and a few other names (not recipe wording like "garlic cloves"), the opening of its Wikipedia article (or Wikidata's one-line description when there's none), its Wikipedia article and Wikidata item, the explorer's credited Commons photo when it has one, the blends and sauces, ratios and techniques here that use it, a "Goes well with" list (see below), links to its recipes on Recipe Aha, and its place on the globe here. `/ingredients/` opens with a short Everyday list before the A to Z. `npm run ingredients [recipe-aha clone] [kitchen-catalog clone]` refreshes `src/data/ingredient-facts.json` from the catalog (names, other names, section, and its reviewed `wikidata` id where set), the explorer's catalog links plus `scripts/ingredient-titles.json` (the article, until the catalog has the id) and Wikidata's SPARQL endpoint; it refuses a thin result and lists what it couldn't resolve.
- **The globe** (`/globe/`, moved here from Recipe Aha on 2026-12-06): Kyle's world cuisine explorer (kyle-pace/world-cuisines), framed under the reference's header, with a full-screen view and a page browser at `/globe/app/`. `vendor/explore/` is a word-for-word copy, refreshed every Monday by `.github/workflows/explore.yml` (`npm run sync-explore [world-cuisines clone]` by hand) and staged into `public/globe/app/` by `scripts/stage-explore.mjs` before every build. Its photos are served from an R2 bucket by `/globe/img/`, which every photo on the site uses.
- **Play** (`/play/`, added 2026-12-06): two daily games about where dishes come from, five dishes a day, the same for everyone. **Dish drop** (`/play/dish-drop/`) shows a dish photo and you drop a pin on the globe where it's from, or type a country (the common short names work too: USA, UK, England, Korea), scored by distance; it began as a prototype in kyle-pace/world-cuisines (`drop.html`). **Name the cuisine** (`/play/name-the-cuisine/`) gives four cuisines to choose from, one of them a near neighbour. Both read `/play/dishes.json`, the explorer's Dish drop pool (`vendor/explore/data/drop.json`) pointed at the pages here, with Wikipedia's brackets taken off the names ("Ageh (food)" reads "Ageh"); the end-of-game check links each dish to its page and its cuisine; the logic is `src/lib/play.ts` (tested in `scripts/play.test.mjs`) and results stay in the browser.
- **Dishes and every ingredient** (2026-12-06): a page for each of the globe's dishes (`/dishes/`) and ingredients (`/ingredients/`, A to Z or by part of the world at `/ingredients/world/`), built from the explorer's item pages in `vendor/explore/` by `scripts/explorer-pages.mjs` before every build: intro, photo, where it's cooked, what goes in it, recipe sites and cookbooks, where it's grown. `scripts/dish-names.json` is the hand list for dishes: pages the globe files as dishes that are restaurants, houses or shops (`notDishes`; "List of…" and "… restaurant" are caught by name) stay up but are off the lists, the cuisine pages and the games and not indexed; `same` merges duplicates (speculoos into speculaas); a quoted intro from another article (Torshi's saved intro is Pickling's) is dropped by a name check, along with its link and photo, with `introWrong` and `introRight` as overrides. `scripts/ingredient-names.json` does the same for ingredients, and folds obscure ones into a broader page (`foldInto`: intestine into offal); ones on one dish or none with nothing broader get no page unless listed in `keepPage`. `/_redirects` sends the removed addresses on. Dish names lose Wikipedia's brackets unless two would clash. `npm run recipe-links [recipe-aha clone, built]` refreshes which cuisines and dishes link to recipes (`src/data/recipe-links.json`).
- **Photos on the how-to pages and lists** (2026-12-24): 165 of the 171 technique, coffee, fermentation, ratio, blend, meal and equipment pages show a credited Wikimedia Commons photo of a dish made that way, or of the thing itself, picked by hand: 66 chosen for one page each (`src/data/page-photos.json`, since 2026-12-26), the rest from the photos the globe already keeps (`src/data/page-photos.ts`). The section lists show the same photos small, with the credits folded at the foot. The six with no honest match have none.
- **Recipes to try** (2026-12-10): technique, ratio, blend, equipment, meal, cuisine, ingredient and dish pages show up to six recipes that fit, each as a plate: the recipe site's own photo (loaded straight from that site, lazily and with no referrer, as Recipe Aha does), the name, and the site and time, linking to the original on the cook's own site, with a link to search for more. A recipe with no photo, or one that won't load, gets an empty plate drawn in CSS. `npm run recipe-picks [recipe-aha clone]` writes `src/data/recipe-picks.json` from the recipe search's index (`public/index.json`, built if missing): technique, ratio, blend and equipment pages by the words in `scripts/recipe-terms.json`, ingredients by KitchenCatalog id, cuisines by the recipe search's cuisine label (or, for a cuisine it has no label for, recipes named for the cuisine's dishes), dishes by name. A page's `not` words in `recipe-terms.json` keep near misses off it ("dry brined" on the wet brine page); `src/data/recipe-picks.ts` applies them too, so they work before the next run. Photos come from the index's `img` field and are kept only on hosts listed in `.agents/allowed-hosts.txt` (copied from Recipe Aha's list, comment and all); the script names any host it held back. Logic in `scripts/recipe-picks-lib.mjs`, tested against a saved slice of the real index. Pages with no fit (knife skills, coffee, measuring gear) show nothing.
- **Wikipedia intros**: cuisine and ingredient pages open with the start of their Wikipedia article, quoted and credited under CC BY-SA 4.0. `npm run intros [path to a recipe-aha clone]` refreshes `src/data/intros.json` from the explorer's extracts; it refuses a thin result. The article behind each of our own ingredient pages is read by hand when it opens on another name: `src/data/ingredient-article-check.json` lists the wrong ones (no quote, link or photo) and the reviewed ones, and `npm test` fails on one in neither.
- **Meals** (under Cuisines; the index stays at `/meals/`): how a typical meal is put together in a cuisine (a Japanese one soup, three dishes; a Korean table of rice, soup and banchan; an Indian thali; mezze; Italian and French courses; Thai, Vietnamese, Chinese, Filipino and Ethiopian meals), linked to the techniques, ratios and blends that make each part and to Findish's cuisine pages. Facts from Wikipedia, in our own words.
- **Coffee** (a group under Techniques since 2026-12-06, with its own index at `/coffee/`): pour over, French press and espresso by weight, each with a calculator, plus steaming milk for a latte.
- **Fermentation** (a group under Techniques, with its own index at `/fermentation/`): how vegetable ferments work and how to keep them safe, starting with sauerkraut. Salt amounts and safety signs are checked against tested sources, which each page links.
- **Ratios**: the proportions behind the classics, from bread dough to vinaigrette, each with a calculator that works by weight or by volume.
- **Charts** (`/charts/`, since 2026-12-12): five short pages of kitchen charts, `/charts/roasting/`, `/charts/braising-and-steaming/`, `/charts/temperatures/`, `/charts/conversions/` and `/charts/swaps/`, each a few plain tables with its sources at the foot (mostly the USDA and university extension services). The data is `src/data/charts.ts` (`CHART_PAGES`), drawn by `src/pages/charts/[slug].astro` and `ChartTable.astro`. A temperature converter and a pan switcher (`src/scripts/charts.ts`) show only with JavaScript on the conversions page. Method guides link to their charts under "How long, how hot" (`CHARTS_FOR_GUIDE`).
- **Blends and sauces**: spice blends, herb mixes, pastes and sauces from around the world, with amounts, a method and what to use them on.
- **Equipment**: the gear Kyle recommends, how to use it and what to look for when you buy it: a chef's knife, cutting board, cast-iron and stainless skillets, Dutch oven, wok, sheet pan, instant-read thermometer and kitchen scale, each with the best guide to learn from. Only gear he picks is listed; no shop links and no brand picks.
- **Learn from**: the cooks, bakers and baristas who teach these things best, by topic, each linking to their own work, and **Courses I recommend** (`/learn/courses/`): the structured courses Kyle picks, starting with Rouxbe.
- **What goes with what** (back here since 2026-12-06): each ingredient page has "Goes well with", up to 8 ingredients that turn up with it far more often than chance in Recipe Aha's recipes, counted by Recipe Aha's own scoring. `npm run pairings [recipe-aha clone]` (`scripts/pairings.mjs`, logic in `pairings-lib.mjs`, tested) builds the clone's index if needed and writes `src/data/pairings.json`; it refuses a thin result. The article behind each of our own ingredient pages is read by hand when it opens on another name: `src/data/ingredient-article-check.json` lists the wrong ones (no quote, link or photo) and the reviewed ones, and `npm test` fails on one in neither. Ratio, blend and technique pages link an ingredient to its list here, or to Recipe Aha's page when there's no list here.

- **For AI assistants**: an MCP server at `https://cookreference.com/mcp` answers from the same entries (see "The MCP server" below), with an Add to Claude button on the [About page](https://cookreference.com/about/#assistants).

- **Privacy and Accessibility** (`/privacy/` and `/accessibility/`, since 2026-12-12; the footer linked kylepace.dev's pages before): what the site counts and keeps in your browser, what loads from other sites, a switch that turns counting off (kp-design's own opt-out, `src/scripts/privacy.ts`), the accessibility goal, the display settings, where it falls short (the globe) and how to report a problem. Change them when what the site collects or loads changes.

It started as a lab in November 2026 at kylepace.dev/cooking-reference/ and became its own site at cooking.kylepace.net on 2026-11-29. Since 2026-12-10 its address is cookreference.com; the old address was turned off with no redirects.

## Working on it

```sh
npm install
npm run dev      # local site at localhost:4321/
npm run build    # must pass before pushing
npm run check    # accessibility, sideways scrolling, JavaScript weight, screenshots
npm run og       # re-render the share cards from design/og*.html
npm test         # the MCP server's answers, against the real data
npm run preview  # build, then serve the site and /mcp with Wrangler at localhost:8787
npm run try-mcp  # with preview running: call every MCP tool with the official client
npm run findish-pages # refresh which ingredients have a finDish page (needs ../recipe-search, built)
npm run ingredients  # refresh the Ingredients facts (needs a recipe-aha clone and KitchenCatalog beside this repo)
```

Adding a ratio is an entry in one of the `src/data/ratios-*.ts` files (coffee in `ratios-coffee.ts`) plus its background source in `sources.ts`, a blend or sauce in one of the `blends-*.ts` files (source in `sources.ts` too), a knife or prep technique or coffee skill in `guides-techniques.ts` or `guides-techniques-2.ts`, a cooking method in `guides-methods.ts`, `guides-methods-2.ts` or `guides-methods-3.ts` (facts from Wikipedia, cited in `sources`), a meal in `meals.ts`, a ferment in `guides-fermentation.ts` (check its numbers against a tested source first), a teacher in `creators.ts`, a course in `courses.ts` (only ones Kyle picks), and a piece of equipment in `equipment.ts` or `equipment-basics.ts` (only gear Kyle picks); its page, index line and links are built from that. `src/data/types.ts` says what an entry holds, and the build fails if one is put together wrong.

## The MCP server

`https://cookreference.com/mcp` lets an AI assistant (Claude, ChatGPT, anything that speaks MCP over Streamable HTTP) look things up here. Live since 2026-12-05. Read-only, no sign-in, no analytics, and nothing about the person asking is kept or logged. It follows Kyle's two other servers: Recipe Aha's `src/pages/mcp.ts` and Seattle Grocery Deals' `mcp/`.

| Tool | What it answers |
| --- | --- |
| `search` | Everything, by name, other names, ingredients and what it's about. Each result says which tool gives the whole entry. |
| `list_contents` | Every entry by section, as the contents page lists them. |
| `get_technique` | A technique, cooking method, coffee skill or ferment: steps, how you know it's right, why it works, common mistakes, the video to watch first and the guides to learn it from. Ferments add `safety`: the tested sources and when to throw a batch out. |
| `get_ratio` | A ratio, with the calculator's arithmetic: give an amount and unit of one part, plus a strength or named setting for the adjustable part, and every part is worked out. Weight ratios take g, oz, lb; volume ratios ml, tsp, tbsp, cup; the other kind is refused with a reason, since it would need each part's density. Coffee ratios too. |
| `get_blend` | A blend, paste or sauce: amounts, method, how it varies, make or buy, what to use it for. |
| `how_a_meal_is_built` | How a typical meal is put together in one cuisine ("japanese", "Korea", "thali"). |
| `get_equipment` | How to use a piece of gear Kyle recommends, and what to look for when you buy one. |
| `who_to_learn_from` | The Learn from teachers by topic or Seattle, and the courses Kyle recommends. |

Every answer about an entry has its page `url`, `sources` and `sources_are`: `facts` when the facts come from the Wikipedia articles (cooking methods, meals, equipment), `background` when the articles only say what the thing is and the amounts are the reference's own (ratios, blends). Wikipedia sources come with a licence line (CC BY-SA 4.0 for Wikipedia, CC0 for Wikidata), worded for which of the two it is, and `sources_note` says where the amounts come from. "Learn it from" links are credited to who made them. Ferments are passed on word for word and the server's instructions tell the assistant to repeat salt amounts, temperatures and discard signs exactly, naming the tested source. What goes with what isn't here: answers link each ingredient's Recipe Aha page (`goes_with`, only for ingredients that have one, the same rule as the pages) or point to Recipe Aha's ingredient list.

How it fits together:

- `src/mcp/reference.ts`: the answers, as plain functions over `src/data/` (the same entries the pages are built from, so an answer can't drift from its page) and `src/lib/ratio.ts` (the calculator's own arithmetic). No network, no MCP. Tests: `src/mcp/reference.test.mjs` (`npm test`).
- `src/pages/mcp.ts`: the endpoint (`prerender = false`, the only part of the site that runs on the server). It describes the tools and hands requests to `createMcpHandler` from Cloudflare's Agents SDK (`agents`) with MCP SDK v2 (`@modelcontextprotocol/server`) and `zod`; stateless, a fresh server per request. `nodejs_compat` in `wrangler.jsonc` is for it. A browser opening the address is sent to `/about/#assistants`. Bump `VERSION` there when tools, arguments or answers change.
- `src/lib/assistants.ts`: the address, the hosts it answers on and the Add to Claude link. If the server moves, change it there.
- `scripts/try-mcp.mjs`: connects with the official client and checks every tool (`npm run try-mcp -- https://cookreference.com/mcp` after a deploy).

It's on the same Worker and Custom Domain as the site, so it deploys with `main` and needed no DNS change.

## foundations.json

Every technique, coffee and fermentation guide, meal guide, ratio and blend, in one file for kitchen apps (Henwood bundles a copy), at [cookreference.com/foundations.json](https://cookreference.com/foundations.json). It's built with the site by `src/pages/foundations.json.ts`, so it always matches the pages.

```jsonc
{
  "version": 1,                 // bumped when a field changes meaning or is removed (new fields don't bump it)
  "site": "https://cookreference.com",
  "built": "2026-11-29",
  "license": "…",               // how the wording and facts may be used; credit the sources
  "counts": { "technique": 24, "ratio": 36, "blend": 40, "meal": 0, "coffee": 1, "fermentation": 2 },
  "entries": [
    {
      "slug": "braising",
      "name": "Braising",
      "kind": "technique",      // technique | coffee | fermentation | meal | ratio | blend
      "group": "Wet heat",      // technique group, ratio group, blend region or meal region
      "aliases": ["braise", "pot roasting"],
      "summary": "One sentence.",
      "about": ["Paragraphs."],
      "method": ["Brown it first. Dry the surface, then…"],   // guides, ratios and blends
      "cues": ["…"], "mistakes": [{ "problem": "…", "fix": "…" }], "why": ["…"],   // guides
      "ratio": { "measure": "weight", "said": "…", "parts": [{ "name": "Flour", "parts": 100, "id": "bread-flour" }], "extras": [] }, // ratios
      "amounts": [{ "amount": "2 tbsp", "name": "Cumin", "id": "cumin" }], "makes": "…", "uses": ["…"], "form": "dry", // blends
      "parts": [{ "name": "Rice", "what": "…", "links": [] }], "balance": ["…"], "recipes": "https://findish.now/cuisine/japanese/", // meals
      "ingredients": [{ "name": "Beef chuck", "id": "beef-chuck" }],   // id is a KitchenCatalog id, left off when the catalog has none
      "related": [{ "name": "Searing", "url": "https://cookreference.com/techniques/searing/" }],   // a guide's own links, then the guides that link to it (up to 8)
      "sources": [{ "title": "Braising", "url": "https://en.wikipedia.org/wiki/Braising", "wikidata": "Q784148" }],
      "sources_are": "facts",   // facts: the facts come from the sources (methods, meals) | background: the sources say what it is, the amounts are ours (ratios, blends) | none
      "url": "https://cookreference.com/techniques/braising/"
    }
  ]
}
```

Times and temperatures appear only where the cited article gives them, inside the method text; an app answering from this file shouldn't add its own.

`main` deploys to Cloudflare automatically. How it's put together, and the rules it follows, are in [AGENTS.md](AGENTS.md).
