# Cooking reference

How to cook well without a recipe, at [kylepace.dev/cooking/](https://kylepace.dev/cooking/). Five sections:

- **Techniques**: knife sharpening and honing, the pinch grip and the claw, dicing an onion, mincing garlic. Each has the steps, how you know it's right, common mistakes, and the best outside videos and guides to learn it from, credited and linked.
- **Coffee**: pour over, French press and espresso by weight, each with a calculator, plus steaming milk for a latte.
- **Ratios**: the proportions behind the classics, from bread dough to vinaigrette, each with a calculator that works by weight or by volume.
- **Blends and sauces**: spice blends, herb mixes, pastes and sauces from around the world, with amounts, a method and what to use them on.
- **Pairings**: pick an ingredient and see what it's cooked with, drawn from the recipes [Findish](https://findish.now/) indexes.

It started as a lab in November 2026 at kylepace.dev/cooking-reference/; on 2026-11-29 it moved to the shorter kylepace.dev/cooking/, and the old addresses redirect.

## Working on it

```sh
npm install
npm run dev      # local site at localhost:4321/cooking/
npm run build    # must pass before pushing
npm run check    # accessibility, sideways scrolling, JavaScript weight, screenshots
npm run og       # re-render the share cards from design/og*.html
npm run pairings # recount the pairings from Findish's index (needs ../recipe-search with its index built)
npm run benchmark # check the pairings against the Ahn et al. flavor network recipes (CC BY 4.0)
```

Adding a ratio is an entry in one of the `src/data/ratios-*.ts` files (coffee in `ratios-coffee.ts`), a blend or sauce in one of the `blends-*.ts` files, and a technique or coffee skill in `guides-techniques.ts`; its page, index line and links are built from that. `src/data/types.ts` says what an entry holds, and the build fails if one is put together wrong.

`main` deploys to Cloudflare automatically. How it's put together, and the rules it follows, are in [AGENTS.md](AGENTS.md).
