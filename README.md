# Cooking reference

How to cook well without a recipe, for home cooks, at [cooking.kylepace.net](https://cooking.kylepace.net/). Six sections:

- **Techniques**: knife sharpening and honing, the pinch grip and the claw, dicing an onion, mincing garlic. Each has the steps, how you know it's right, common mistakes, and the best outside videos and guides to learn it from, credited and linked.
- **Coffee**: pour over, French press and espresso by weight, each with a calculator, plus steaming milk for a latte.
- **Fermentation**: how vegetable ferments work and how to keep them safe, starting with sauerkraut. Salt amounts and safety signs are checked against tested sources, which each page links.
- **Ratios**: the proportions behind the classics, from bread dough to vinaigrette, each with a calculator that works by weight or by volume.
- **Blends and sauces**: spice blends, herb mixes, pastes and sauces from around the world, with amounts, a method and what to use them on.
- **Learn from**: the cooks, bakers and baristas who teach these things best, by topic, each linking to their own work.
- **Pairings**: pick an ingredient and see what it's cooked with, drawn from the recipes [Findish](https://findish.now/) indexes.

It started as a lab in November 2026 at kylepace.dev/cooking-reference/ and became its own site at cooking.kylepace.net on 2026-11-29.

## Working on it

```sh
npm install
npm run dev      # local site at localhost:4321/
npm run build    # must pass before pushing
npm run check    # accessibility, sideways scrolling, JavaScript weight, screenshots
npm run og       # re-render the share cards from design/og*.html
npm run pairings # recount the pairings from Findish's index (needs ../recipe-search with its index built)
npm run benchmark # check the pairings against the Ahn et al. flavor network recipes (CC BY 4.0)
```

Adding a ratio is an entry in one of the `src/data/ratios-*.ts` files (coffee in `ratios-coffee.ts`), a blend or sauce in one of the `blends-*.ts` files, a technique or coffee skill in `guides-techniques.ts`, a ferment in `guides-fermentation.ts` (check its numbers against a tested source first), and a teacher in `creators.ts`; its page, index line and links are built from that. `src/data/types.ts` says what an entry holds, and the build fails if one is put together wrong.

`main` deploys to Cloudflare automatically. How it's put together, and the rules it follows, are in [AGENTS.md](AGENTS.md).
