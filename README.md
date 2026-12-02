# Cooking reference

How to cook well without a recipe, for home cooks, at [cooking.kylepace.net](https://cooking.kylepace.net/). Its sections:

- **Techniques**: knife work (sharpening, honing, the pinch grip and the claw, dicing an onion, mincing garlic) and the cooking methods: braising, stewing, searing, roasting, steaming, stir-frying, deep frying, deglazing, tempering spices, velveting, red cooking, dum pukht, tempura, sous vide, smoking, brining, pickling, kneading, hot pot and more (about 50). Each has the steps, how you know it's right and common mistakes. Knife pages link the best outside videos and guides; method pages take their facts from Wikipedia (CC BY-SA) and Wikidata (CC0), cited under Sources, in our own words.
- **Meals**: how a typical meal is put together in a cuisine (a Japanese one soup, three dishes; a Korean table of rice, soup and banchan; an Indian thali; mezze; Italian and French courses; Thai, Vietnamese, Chinese, Filipino and Ethiopian meals), linked to the techniques, ratios and blends that make each part and to Findish's cuisine pages. Facts from Wikipedia, in our own words.
- **Coffee**: pour over, French press and espresso by weight, each with a calculator, plus steaming milk for a latte.
- **Fermentation**: how vegetable ferments work and how to keep them safe, starting with sauerkraut. Salt amounts and safety signs are checked against tested sources, which each page links.
- **Ratios**: the proportions behind the classics, from bread dough to vinaigrette, each with a calculator that works by weight or by volume.
- **Blends and sauces**: spice blends, herb mixes, pastes and sauces from around the world, with amounts, a method and what to use them on.
- **Equipment**: the gear Kyle recommends and what to look for when you buy it, starting with the wok (material, size, bottom, build, thickness, handles, lid, spatula), each with the best guide to watch first. Only gear he picks is listed; no shop links.
- **Learn from**: the cooks, bakers and baristas who teach these things best, by topic, each linking to their own work, and **Courses I recommend** (`/learn/courses/`): the structured courses Kyle picks, starting with Rouxbe.
- What an ingredient goes well with lives on [finDish](https://findish.now/), on each ingredient's page (moved there 2026-11-29); ratio and blend pages link to it.

It started as a lab in November 2026 at kylepace.dev/cooking-reference/ and became its own site at cooking.kylepace.net on 2026-11-29.

## Working on it

```sh
npm install
npm run dev      # local site at localhost:4321/
npm run build    # must pass before pushing
npm run check    # accessibility, sideways scrolling, JavaScript weight, screenshots
npm run og       # re-render the share cards from design/og*.html
npm run findish-pages # refresh which ingredients have a finDish page (needs ../recipe-search, built)
```

Adding a ratio is an entry in one of the `src/data/ratios-*.ts` files (coffee in `ratios-coffee.ts`), a blend or sauce in one of the `blends-*.ts` files, a knife or prep technique or coffee skill in `guides-techniques.ts`, a cooking method in `guides-methods.ts` or `guides-methods-2.ts` (facts from Wikipedia, cited in `sources`), a meal in `meals.ts`, a ferment in `guides-fermentation.ts` (check its numbers against a tested source first), a teacher in `creators.ts`, a course in `courses.ts` (only ones Kyle picks), and a piece of equipment in `equipment.ts` (only gear Kyle picks); its page, index line and links are built from that. `src/data/types.ts` says what an entry holds, and the build fails if one is put together wrong.

## foundations.json

Every technique, coffee and fermentation guide, meal guide, ratio and blend, in one file for kitchen apps (Henwood bundles a copy), at [cooking.kylepace.net/foundations.json](https://cooking.kylepace.net/foundations.json). It's built with the site by `src/pages/foundations.json.ts`, so it always matches the pages.

```jsonc
{
  "version": 1,                 // bumped when a field changes meaning or is removed (new fields don't bump it)
  "site": "https://cooking.kylepace.net",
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
      "related": [{ "name": "Searing", "url": "https://cooking.kylepace.net/techniques/searing/" }],
      "sources": [{ "title": "Braising", "url": "https://en.wikipedia.org/wiki/Braising", "wikidata": "Q784148" }],
      "url": "https://cooking.kylepace.net/techniques/braising/"
    }
  ]
}
```

Times and temperatures appear only where the cited article gives them, inside the method text; an app answering from this file shouldn't add its own.

`main` deploys to Cloudflare automatically. How it's put together, and the rules it follows, are in [AGENTS.md](AGENTS.md).
