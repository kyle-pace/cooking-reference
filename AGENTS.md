<!-- BEGIN principles (web): synced from github.com/kyle-pace/principles. Edit them there; changes made here are overwritten. -->

## Development principles

These apply to every project Kyle builds, on any platform, with any agent. The project's own section of this file adds specifics and can override a default for that project. Kyle's direct instructions in a session override both.

### Priority order

When two goals conflict, the higher one wins:

1. Accessibility
2. Privacy
3. Correctness and reliability
4. Performance
5. Polish

### Accessibility comes first

Accessibility is designed in from the first commit, not audited in at the end.

- Meet WCAG 2.2 AA at minimum. Text contrast is at least 4.5:1 (3:1 for large text and for UI parts like borders and icons), in both light and dark mode.
- Use semantic, native elements first (`button`, `a`, `label`, headings in order, landmarks). Add ARIA only when no native element does the job.
- Everything interactive works with a keyboard, has a visible focus style and has an accessible name. Touch targets are at least 24×24 px; aim for 44×44.
- Never carry meaning with color alone. Meaningful images get alt text; decorative ones get empty alt.
- Respect user settings: reduced motion, light/dark preference, text zoom to 200% without breaking layout.
- Motion is short (under 300 ms for interface animation) and never `ease-in`.
- On the web, motion only runs inside `@media (prefers-reduced-motion: no-preference)`.

### Every screen size from day one

Layouts are designed for phones, tablets and big screens from the first commit, not stretched or squeezed in later.

- **Web projects** are fully responsive: mobile first, fluid from 320 px wide up to large desktop monitors. No sideways scrolling at 320 px. Cap line length for reading (about 70 characters), and let wider screens add columns instead of stretching text.
- Prefer fluid layouts (flexbox, grid, `clamp()`, container queries) over many fixed breakpoints.
- Handle touch, mouse and keyboard on every size, and respect safe areas and notches.

### Type

- Atkinson Hyperlegible Next for all text and Atkinson Hyperlegible Mono for code, in every product.
- Self-host the fonts. Never load them from Google Fonts or any other font CDN.
- On the web, use the `@fontsource/atkinson-hyperlegible-next` and `@fontsource/atkinson-hyperlegible-mono` packages.
- Offering a setting to switch to the device's own font is fine.

### Privacy comes second, and right behind

- Collect the least data that answers a real product question. No ad or marketing pixels, no fingerprinting, no selling or sharing data.
- Never put personal information in analytics: no names, emails, free-text input or precise location.
- Respect Global Privacy Control and Do Not Track by sending no analytics at all, and give people an opt-out.
- No cookies for analytics (keep the ID in `localStorage`), so no cookie banner is needed.
- Analytics only runs on the live production domain, never on localhost or preview builds.
- Any project that collects data has a short, plain-language privacy page.
- Secrets never go in Git. (Browser API keys that are public by design, like Amplitude's, are fine in code.)
- Every key comes from Kyle's one key store through `.agents/keys.json` and `~/Developer/ops/scripts/sync-keys.mjs`; never type a key into a project or ask for one in chat. Follow the `project-keys` skill when a project needs a key.

### Default stack

Use these unless the project's section says otherwise. **Do not add any other third-party service, SDK, script, font or paid tool without asking Kyle first.**

- **Product analytics: Amplitude**, set up the private way:
  - on the web, use `startAnalytics` from kp-design's `kp-design/analytics`, which does all of this
  - autocapture on, IP address tracking off, identity in `localStorage`
  - off under GPC, Do Not Track or the opt-out; only on the live domain
  - Session Replay only if the project wants it: a small sample (about 5%), conservative masking, and its code only loaded for sampled sessions
  - custom events follow the naming rules under "Analytics events" below
- **Backend: Firebase** (Auth, Firestore, Functions, Storage) when a project needs accounts or shared data.
  - Security rules deny by default and are locked down before anything ships.
  - Firebase Analytics stays off; Amplitude covers analytics.
- **Web hosting: Cloudflare** (Workers with static assets). GitHub Pages is fine for a simple static site.
- **Design system for Kyle's websites: [kp-design](https://github.com/kyle-pace/kp-design)**, installed from GitHub and pinned to a commit. It holds the tokens, self-hosted Atkinson, header, footer, display settings and analytics; projects on kylepace.dev use its `DevLayout`. Don't copy these into a project; change them in kp-design. (Apple apps don't use it.)
- Put each outside service behind its own module (one file talks to Amplitude, one to Firebase), so switching tools means changing one file.
- CI checks the stack on every push: Amplitude is in every site and app, Firebase Analytics isn't, each Firebase config file is for a bundle ID the app really has, and Firestore rules aren't open. It can't see inside the Amplitude or Firebase consoles, so settings there (APNs keys, API key restrictions, a separate production project) still need a person.
- Keep running costs near zero: prefer static pages, free tiers and on-device work, and ask before adding anything that bills.

### Analytics events

Every project uses the same rules, so charts read the same way everywhere.

- **Event names:** Title Case, past-tense verb first, then the object: "Saved Recipe", "Viewed Deal", "Completed Onboarding". Not "Recipe Saved" and not `save_recipe`. Use the same verb for the same action across projects (Viewed, Opened, Tapped, Added, Removed, Changed, Saved, Completed).
- **Property names:** lowercase `snake_case` (`deal_id`, `stores_picked`). Keep names and values the same across events and projects when they mean the same thing.
- Leave Amplitude's own `[Amplitude] …` events alone. Add custom events only for actions that answer a real product question; autocapture covers page views and clicks.
- **One Amplitude project per product.**
- kylepace.dev and every experiment on it share the kylepace.dev project, so each experiment's custom events also send `experiment` with the project's slug (`experiment: "skill-tree"`).
- **Every new feature ships with its events.** Building a feature includes its analytics: the events that say whether people find it and use it, written in the same change as the feature, not left as a follow-up. Say in your report which events you added, or why the feature needs none.
- **Tracking plan first:** add each new event and its properties to the project's tracking plan in Amplitude, with a description and category, as part of the same piece of work. Do it yourself when you can reach Amplitude; if you can't, say so and list exactly what needs adding. Nothing should arrive as "unexpected".
- **Renaming an event:** rename it in code, then merge the old name into the new one in Amplitude so history stays connected. Don't rename in Amplitude alone.
- **New product:** create its Amplitude project and add a row for it to the "All projects overview" dashboard. A new experiment on kylepace.dev needs neither: it appears there by page path.

### Self-host everything; approve outside hosts one at a time

- Serve libraries, fonts and assets from the project itself. Install them from npm and bundle them, or keep a pinned copy in the repo (for example in `vendor/`) with a script that refreshes it.
- Never load them from a CDN like jsDelivr, unpkg or cdnjs.
- **Scripts, styles, fonts and APIs** from an outside host need Kyle's OK every time. Approvals are per project and per host. Once he approves, add the host to that project's `.agents/allowed-hosts.txt` with a comment saying what it's for and the date he approved it.
- **Images** are lighter, because an outside image can only learn that someone visited, not run code. An image host can be added without asking when the image belongs to the content being shown (a recipe site's own photo on a result for its recipe, a book's cover from the library that lists it). Load those images with `referrerpolicy="no-referrer"` and `loading="lazy"`, add the host to `.agents/allowed-hosts.txt` with a comment saying what it's for, and mention the new host to Kyle when you report back. Decorative images, stock photos and anything that looks like tracking still need his OK.
- All of this applies to hosts that JavaScript calls at runtime too, even though the CI check only sees HTML and CSS. List those in the same file.

### Look and feel: no generated defaults

- Before building a page or app's look, write a short plan in `design/PLAN.md`: the subject and who it's for, the one bold element, 4 to 6 named colors (light and dark), and the layout as a sketch. Take the ideas from the subject's own world, not from other websites. If a frontend-design skill is available, load it.
- Check the plan against the generated defaults and change anything that matches: a big headline over a muted sentence and a pill button; pills or one corner radius on everything; grids of identical cards; small labels above headings; colored dots or squares as decoration; details joined with middle dots; monospace for small labels; copy that explains the interface instead of using it.
- Spend boldness in one place and keep the rest quiet. Look at screenshots (phone and desktop, light and dark) before calling it done.
- Experiments on kylepace.dev are their own pages (kp-design's `LabLayout`) with their own look. The app comes first; the explanation goes on its About page, linked from the top bar.
- About pages use the same title, headings and step format everywhere (the `about-page` skill). The look can follow the project's theme; the words never do.

### How things get built

- Static and simple by default. Add JavaScript, servers or dependencies only where they earn it.
- Colors, type and spacing live in one tokens file. Light and dark mode exist from the start.
- Copy is plain language, written for the person using it.
- Don't add "Built with AI" lines or other AI credits to sites or apps unless Kyle asks.

### Docs stay current

Docs are part of the change, like its analytics events: the same piece of work updates every doc that describes what changed, in every project it touches. Not a follow-up, and not only when a session ends.

- **In the repo:** the README (what it is, how to build and run it), the project's section of this file, and any handoff or status file the project keeps (where things stand, decisions, what's left).
- **In Confluence:** the project's pages in the App Projects space (https://kylepace.atlassian.net/wiki/spaces/APPS). Update the status line and date on the project's overview page and the pages about what changed (architecture, analytics, notifications, roadmap and so on). A new feature that needs more than a few lines gets its own page under the project's. Do it yourself when you can reach Confluence; if you can't, say so and list what needs changing.
- The project's section names its Confluence overview page. A project with none yet gets one with its first real feature.
- Write for someone picking it up cold: what it does, how it works, where it stands, and the date. When something stops being true, change or remove it; don't add the new fact beside the old one.
- Say in your report which docs you updated, or why the change needed none.

### Correctness

- Anything that reads data from outside the project (a feed, a flyer, an API response, a file someone picks) gets a test that runs it against a saved real sample, plus one broken sample.
- One bad record never takes down the rest: skip it, log it, and keep going.
- A scheduled job that fails must fail out loud (a red run), and must never replace good published data with empty or partial data.
- A bug fix comes with a test that fails without the fix, when the project has tests.

### Performance

Budgets, not goals. If a project needs to go over (a map, a globe, a video player), its section says so and by how much.

- Content pages ship no more than 50 KB of JavaScript (compressed), and read fine without it.
- No single image over 200 KB. Images are sized to how they're shown, served as AVIF or WebP, given `width` and `height`, and lazy-loaded below the first screen.
- On a mid-range phone: the main content shows within 2.5 seconds (Largest Contentful Paint) and the layout shifts less than 0.1 (Cumulative Layout Shift). Lighthouse performance is 90 or higher on mobile.

### Shipping

- Small commits, each with a plain sentence saying what changed for the person using it.
- Websites deploy from `main`. Once the checks for the change's tier pass (see "Before you call it done"), push to `main`; no need to wait for Kyle. Use a branch and pull request when he asks for one, or when you want him to look before it goes live.
- Never force-push `main`, skip a failing check to get something out, or commit a secret.
- Changing the principles or kp-design changes every project. Test the change against one real project first, then roll it out.
- **Ask Kyle first, every time:** anything that costs money; a new outside service, SDK or host (see above); DNS, domain or email changes; deleting data, a repo or a deployed project; making a private repo public or a public one private; publishing something he hasn't linked publicly yet (a draft, a case study, an unannounced app); anything that speaks for him (his résumé, LinkedIn, a post or message in his name).
- When Kyle has to do a step himself (approve a setting, create a repo, sign in), give him the direct link to the exact page.
- If you couldn't finish or couldn't check something, say so plainly in your report. Don't describe work as done when a step was skipped.

### Teach Kyle as you go

Kyle is a product leader building his development skills through this work. Treat each session as a chance to teach, briefly.

- When a change involves a real decision (data structure, architecture, a library, security, performance, a tradeoff), explain it in plain language: what you chose, the main alternative, and why. A short paragraph, not a lecture.
- After making changes, show the most important part of the diff and walk through what it does in plain terms. Point out one thing worth learning from it.
- Define jargon the first time it comes up in a session.
- When a change is small and safe (a color, copy, a value, spacing), offer to let Kyle make it by hand, and tell him which file and line to change.
- Skip all of this for trivial changes like typos and formatting.

### Every new page or project ships with

- A share card (Open Graph image, 1200×630) in dark mode, using Atkinson. Follow `.agents/skills/share-card/SKILL.md`.
- A real title, description and favicon.
- A privacy note if it collects anything.

A new website on its own domain also gets set up so search engines can find it, as part of launch, not later:

- A home page title that says what the site is and who it's for ("Henwood: pantry and recipes app for iPhone, iPad and Mac"), not just the name.
- `robots.txt` that points to a sitemap, and a sitemap that lists every page meant to be found. Astro sites use `@astrojs/sitemap`; a hand-written site keeps `sitemap.xml` by hand and adds each new page to it.
- Structured data (JSON-LD) on the home page: `WebSite` for every site, `MobileApplication` with the store or TestFlight link for an app's site, and Kyle's `Person` (`@id` `https://kylepace.net/#kyle`) on his personal sites.
- A Google Search Console domain property with the sitemap submitted, the site imported into Bing Webmaster Tools, and IndexNow pinging Bing after every deploy. Follow `.agents/skills/search-setup/SKILL.md`. Verifying the domain adds a DNS record, so ask Kyle first (see "Shipping").
- A few days after launch, check Search Console's Pages report and fix anything it says it couldn't crawl.
- Changing a favicon later? Give the new file a new name (`favicon-v2.png`), because Google keeps showing the old one for weeks otherwise.

### Before you call it done

Match the checking to the change. If you're unsure which tier a change is, use the higher one. In your report, say which tier you used and what you ran.

**Tier 1: words and data.** Copy, a link, a value in a data file, a dependency pin, docs.

- The build passes, and so do any tests and linters.
- Read the changed text where it shows up in the built output.
- The docs that describe what changed are updated, in the repo and in Confluence (see "Docs stay current").

**Tier 2: something people see or use changed.** Layout, styles, a component, a new control, new behavior.

- Everything in tier 1.
- A new feature has its events in code and in the Amplitude tracking plan (see "Analytics events").
- Run the project's check command (`npm run check` where a project has one). It runs axe on every page in light and dark, fails on sideways scrolling, and saves screenshots at 320, 768, 1280 and 1920 px. Fix what it finds.
- Look at the changed screen in light and dark, at the smallest size and a large one.
- Use new controls with the keyboard (and VoiceOver in apps): reachable, visible focus, a name that makes sense.

**Tier 3: a new page, screen or project, or a redesign.**

- Everything in tier 2.
- Look at every size in light and dark: 320, 768, 1280 and 1920 px wide.
- Check it at 200% text zoom (the largest Dynamic Type size in apps) and with reduced motion on.
- Everything under "Every new page or project ships with".
- Check it against the performance budgets.

CI runs the check command where a project has one, the stack check (see "Default stack"), and a third-party check that fails if a page loads scripts, styles, fonts or images from a host that isn't allowed. Don't add a host just to get past it: ask Kyle, or for a content image follow the image rule above.

<!-- END principles -->

## This project

Cooking reference: Kyle's public, shareable cooking reference about how to cook well without a recipe. Sections: Techniques (knife work, prep and the cooking methods, with Coffee (brewing by weight, espresso, milk) and Fermentation (vegetables, salt and time; added 2026-11-29) as its last two groups since 2026-12-06), Cuisines (added 2026-12-06; the Meals guides sit under it), Ratios (with a calculator), Blends and sauces, Equipment (added 2026-12-02) and Learn from. Pairings (what an ingredient is cooked with) moved to finDish's ingredient pages on 2026-11-29, Kyle's call: they're counted from finDish's recipes and are about ingredients. The two sites stay separate; since 2026-12-06 each has its own look. Started 2026-11-19 as a lab on kylepace.dev, when Kyle folded the Flavor pairings test page and a cuisine-learning idea into one place. On 2026-11-29 it got its own header and a contents page, gained Techniques and Coffee, and became its own site at [cooking.kylepace.net](https://cooking.kylepace.net/) (briefly kylepace.dev/cooking/ that morning). It's still listed on the [kylepace.dev](https://github.com/kyle-pace/kylepace.dev) hub, with a `url`.

- **Direction (2026-11-28):** this is Kyle's public, shareable reference: how to do things well, not what to cook. It grows by adding technique pages (from kyle-pace/cooking-fundamentals' `techniques/` as each is settled in Kyle's cooking year) and coffee pages. The best outside resources go inside each topic page under "Learn it from", and the people behind them are catalogued on Learn from (`/learn/`, `src/data/creators.ts`), which Kyle asked for on 2026-11-29 to catalogue the rich teaching online. His general bookmarks stay at kylepace.net/bookmarks. Write for the home cook: what they need at the stove, in plain words. Each page gives a short summary in our own words plus credited links; never copy another creator's steps or wording, and never embed their videos (an embed loads YouTube's scripts, an outside host that needs Kyle's OK). Pages must make sense to someone arriving from a shared link. finDish stays about finding recipes; the two link both ways. The private practice record (plans, debriefs, notes) stays in kyle-pace/cooking-fundamentals at cook.kylepace.net behind its login and is never pulled in here. It moved to its own subdomain, cooking.kylepace.net, so it has full control of its site (2026-11-29); Kyle's private site moved from there to cook.kylepace.net.
- **Confluence:** [Cooking reference](https://kylepace.atlassian.net/wiki/spaces/LABS/pages/16154626/Cooking+reference) in the Labs space.
- **It's its own Cloudflare Worker (`cooking-reference`) at cooking.kylepace.net**, a Custom Domain in `wrangler.jsonc`, serving the site from the root: its own favicon (`favicon-v2.svg`), robots.txt, sitemap (`@astrojs/sitemap`) and 404 page. The old kylepace.dev addresses (`/cooking-reference/`, `/cooking/`) were dropped on 2026-11-29 with no redirects, at Kyle's call: there's no audience yet, so don't add redirects for moves. Until 2026-11-29 cooking.kylepace.net was Kyle's private cooking-fundamentals site (now cook.kylepace.net, behind Access): never let that Worker or its Access app claim this address again.
- **Files:** pages in `src/pages/`, public files in `public/` (favicon, share cards, robots.txt), built assets at `/_astro/`.
- **The shell is `src/components/Page.astro`**: kp-design's `LabLayout` with the `site` option (its own name, analytics host and footer) and `bar={false}`, pinned to a commit in package.json, then the reference's own header: the wordmark and the sections (`src/lib/sections.ts`) as plain words in ink, the current one with an ink rule under it. **Nothing in the header links off the site** (Kyle, 2026-12-06: the reference stands on its own; the bar mark and the "Kyle Pace" link were removed), and the footer holds only About, Privacy and Accessibility beside LabLayout's "Made by Kyle Pace" line. Every page passes `current` so its section is marked; the home page passes `structuredData` (WebSite plus Kyle's Person, `@id` `https://kylepace.net/#kyle`).
- **Its look is its own.** The tokens are overridden in `src/styles/theme.css` (also the header); `foundation.css` has the detail layout (reading column plus a sticky side column on wide screens), `guide.css` technique and coffee pages, `index.css` the section indexes, `home.css` the contents page. Since 2026-12-06 it wears "Flour and bay": an off-white or near-black page, neutral ink, and one quiet bay-green accent for links, focus and the proportion bars (Kyle found the tomato palette it shared with finDish from 2026-11-29 hard on the eyes; the two sites no longer share values). The favicon is `favicon-v2.svg` and the share cards in `design/og*.html` use the same tokens. The reasoning, palette, contrast figures and layouts are in `design/PLAN.md`. Read the plan before restyling.
- **Pages:** `/mcp` (the MCP server, not a page: a browser is sent to `/about/#assistants`), `/cuisines/` and `/cuisines/<slug>/` (592 cuisines, see below), `/meals/` and `/meals/<slug>/` (meal guides; their pages light the Cuisines tab), `/foundations.json` (the export), `/` (search first since 2026-12-06, per `design/IA.md`: one big box that ranks every entry with the MCP server's matching from `src/lib/search-core.ts`, fed by `/search.json` on the first keystroke, `src/scripts/home-search.ts`; then the "Start here" path and the contents as one line per section with its count; without JavaScript it is that contents list), `/search.json` (every entry's search fields), `/learn/` (Learn from), `/learn/courses/` (Courses I recommend), `/equipment/` and `/equipment/<slug>/`, `/techniques/` and `/techniques/<slug>/`, `/coffee/` and `/coffee/<slug>/` (coffee ratios and coffee guides share the folder), `/fermentation/` and `/fermentation/<slug>/` (both also listed as groups on `/techniques/`, and their pages light the Techniques tab via `tabFor` in `sections.ts`), `/ratios/` and `/ratios/<slug>/`, `/blends/` and `/blends/<slug>/`, `/about/`. `/pairings/` was removed on 2026-11-29 with no redirect (no audience yet).
- **The About page** is `src/pages/about.astro`, with the standard title, headings and step format from the `about-page` skill. If how the reference is built or where its content comes from changes, change that page too.
- **Guides** (techniques, coffee skills and ferments) are entries in `src/data/guides-techniques.ts` (`techniques` and `coffeeGuides`) and `src/data/guides-fermentation.ts`, shaped by `Guide` in `types.ts`: what it is, time, gear, steps (a bold lead plus the sentence), cues, why it works, mistakes, resources, related. `GuideArticle.astro` renders them. **Put Kenji López-Alt's videos and Serious Eats articles first** wherever they cover the topic (Kyle, 2026-11-29: he loves Kenji's take on dicing onions and other routine work); the first video becomes the page's "Rather watch?" link. Coffee keeps James Hoffmann first, and fermentation keeps its tested food-safety sources. Resources are `{ title, by, url, kind, note }`: credit who made it, link to their own page, say in one line why it's worth the time. Only link pages you have confirmed exist.
- **Learn from** (`src/pages/learn/index.astro`, `src/scripts/learn.ts`, `src/styles/learn.css`) is the catalogue of trusted teachers in `src/data/creators.ts`: name, their own link, kind, who they are, why they're worth it (our words), topics (`TOPICS`), an optional "start with" link and whether they're in Seattle. Topic buttons filter the list (JavaScript only). A resource's `by` that matches a creator (`creatorFor`, with aliases) links to their row at `/learn/#<id>`. Add a creator only after confirming the link loads.
- **Courses I recommend** (`/learn/courses/`, added 2026-12-02 at Kyle's request: "a courses I recommend" section) is part of Learn from, linked from its lead, the home page's Learn from shelf and the About page. Entries are in `src/data/courses.ts`: name, who runs it, the provider's own page, format and how you pay (no prices: they change with sales), what it teaches and why it's worth it (our words), `taken` when Kyle did it himself, `local` for Seattle, and the day the facts were checked on the provider's page. **Only Kyle adds a course**: each is his recommendation, so a researched shortlist goes to him and only the ones he picks are published. It started with Rouxbe, which he took. Its share card is `design/og-courses.html`. Clicks out send "Opened Resource" with `resource_kind: course`.
- **Fermentation** (`/fermentation/`, added 2026-11-29 at Kyle's request) starts with Fermenting vegetables in salt and Sauerkraut. Every salt amount, temperature and spoilage sign on these pages is checked against a tested source (the National Center for Home Food Preservation, university extension guides) and that source is linked under "Learn it from". Never loosen a salt amount or a discard rule without one. Kyle's own ferment logs are private: they live in kyle-pace/cooking-fundamentals' `projects/` (one file per project) and are never pulled in here.
- **Sources on every entry** (2026-12-06, from Kyle's note that the Wikidata grounding is what sets the reference apart): every ratio and blend names its Wikipedia article and Wikidata item in `src/data/sources.ts` (one map per kind, keyed by slug; `foundations.ts` joins them on and fails the build for a slug with no entry). These are **background** sources: they say what the thing is, and the amounts stay the reference's own, so `Sources.astro` takes `role="background"` and says so, foundations.json marks each entry's `sources_are` (`facts`, `background` or `none`) and the MCP answers carry `sources_are` plus a licence line worded for background. The knife, prep and fermentation guides got background sources too (the ferments' numbers still come only from the tested sources under "Learn it from"). Every entry page carries JSON-LD from `src/lib/structured-data.ts`: HowTo for guides and blends (steps, tools, supplies), Article for ratios, meals and equipment, each with `about.sameAs` pointing at the Wikipedia and Wikidata pages. Nothing goes in the structured data that the page doesn't show.
- **More techniques** (2026-12-06): `src/data/guides-techniques-2.ts` holds `prep` (julienne and brunoise, chiffonade, mise en place, butterflying and spatchcocking, zesting citrus; listed under Prep) and `moreMethods` (basting, resting meat, creaming butter and sugar, clarified butter and ghee, rendering fat; grouped by `METHOD_GROUPS` with the other methods). Written in our own words with Wikipedia as background; a number appears only where it is common knowledge or the article gives it ("Wikipedia gives…"). Kimchi was left out: no tested food-safety source for its salt was found, and the fermentation rule needs one. Equipment wasn't added to: only Kyle picks gear.
- **Cooking methods** (added 2026-11-29 at Kyle's request, so Henwood can answer "how do I braise?" from here instead of a small model guessing) are guides in `src/data/guides-methods.ts` and `guides-methods-2.ts`, grouped by `METHOD_GROUPS` in `types.ts` (Wet heat, Dry heat, Frying, Sauces and finishing, Flavor, Dough, At the table, Pantry); the build fails if a method's group isn't in that list. **Their facts come from English Wikipedia, and their ids from Wikidata** (Kyle: "reference Wikipedia or Wikidata as the source of truth for basically everything, and keep it within the bounds of what we can use"). Each lists its articles in `sources` (`wp('Braising', 'Q784148')`), shown under "Sources" with the licence line (`Sources.astro`). Never copy or closely paraphrase Wikipedia's sentences (that would put the page under CC BY-SA); write in our own words. Leave out anything the cited articles don't support, and give a time or temperature only when the article does, credited in the sentence ("Wikipedia gives…"). Prefer cues. Egg tempering was left out because no Wikipedia article covers it. Method guides may have no `resources`; the check wants resources or sources. `aliases` feed the filter and the export; `ingredients` (KitchenCatalog ids) feed "What goes with them".
- **Meals** (`/meals/` and `/meals/<slug>/`, added 2026-11-29 at Kyle's request: "pages on typical meals, like the side dishes and main in Japan") are entries in `src/data/meals.ts`, shaped by `Meal` in `types.ts`: the parts of a typical meal in one cuisine and what goes in each (with links to our technique, ratio and blend pages), how it balances, related pages, the Findish cuisine page (`findish.now/cuisine/<slug>/`) and Wikipedia sources. Same sourcing rules as the cooking methods. Rendered by `MealArticle.astro`. Kyle's Obsidian cooking vault was only a reference for which topics to cover (he said not to copy its linked-notes structure); nothing from it is copied here. Mexican comida corrida was left out: Wikipedia has no article for it.
- **Cuisines** (`/cuisines/` and `/cuisines/<slug>/`, added 2026-12-06, step 2 of `design/IA.md`; Kyle: seed from the globe's data, "all sourced"). `src/data/cuisines.json` is written by `npm run cuisines` (`scripts/cuisines.mjs`, pure logic in `cuisines-lib.mjs`, tested) from the world cuisine explorer's `cuisines.json` (a clone of recipe-aha or world-cuisines beside this repo): id (the Wikipedia title), the explorer's slug (so our addresses, the globe's `#hash` and Recipe Aha's keys agree), Wikidata id, article, kind, continent group, region path, parents, children and Wikidata's description (CC0). Records with no article or no Wikidata id are skipped and logged (the explorer's own "foodways" notes and some sub-cuisines), a repeated item is kept once, and a list under 300 is refused. `recipeaha-cuisines.json` (from recipeaha.com/explore/merged.json) says which have a Recipe Aha page. `src/data/cuisines.ts` gathers each cuisine's content: `MEAL_CUISINES` (meal slug to cuisine), `GUIDE_CUISINES` (the clearly tied techniques), blends by their `cuisine` link, ratios by their swaps' `cuisine` link; a name that isn't in the seed fails the build. `wc()` in `types.ts` now links to `/cuisines/<slug>/` (it linked World cuisine on kylepace.dev before), so ratio and blend pages link in, not out. `CuisineArticle.astro` draws the page: Wikidata's line, kind and region, the family in the side column, meal, techniques, blends, ratio versions, "On the globe" (recipeaha.com/explore/globe/#slug) and recipes, Sources with `role="about"`. A cuisine with no content is `noindex`. The index leads each continent with the cuisines that have something here (a row with Wikidata's line and a count) and folds the rest under one line (`more` on an `Index.astro` group, a native `<details>`; the filter opens it while typing), since Kyle found the full list too dense (2026-12-06). Ways of eating, religious and historical cooking stay as dense names in columns. Nothing from Wikipedia's text is copied; paragraphs about a cuisine are still to write, in our own words. **Dishes, key ingredients, recipe sites and cookbooks** (2026-12-06, Kyle: many cuisine pages had no linked sites and only a one-line description): `src/data/cuisine-more.json` is written by `npm run cuisine-more [recipe-aha clone]` (`scripts/cuisine-more.mjs`, logic in `cuisine-more-lib.mjs`, tested against a saved sample in `scripts/fixtures/`) from the explorer's items in Recipe Aha's `vendor/explore/`: its "Recipe sites" and "Cookbooks" rows with the explorer's own notes (a book with no link links to Open Library by ISBN, or to nothing), its dishes (kept by Recipe Aha's own `featured-dishes.mjs` rules, so sauces, restaurants and "List of…" articles are out; each line is cut to "Made with …" from the explorer's links, never Wikipedia's words) and the ingredients they lean on (linked to Recipe Aha's `/with/<id>/` page when `findish-ingredients.json` has it, else its explorer page). 426 of 592 cuisines have something. `moreOf()` in `cuisines.ts` reads it; the page shows Dishes and Learn to cook it right after the meal guide. A cuisine with only these still asks not to be indexed. Ratio versions are a compact two-column list (`.pairs` in `guide.css`). The globe stays on Recipe Aha for now (budget and pipeline; see IA.md). **Photos** (2026-12-06, Kyle: "these pages are full without imagery. Let's pull in imagery from sources when it's ok for us to do"): `src/data/images.json` is written by `npm run images` (`scripts/images.mjs`, logic in `images-lib.mjs`, tested) from the explorer's items and `food.json`: the freely licensed Wikimedia Commons photo it picked for each cuisine (keyed by slug, 474 of our 592) and for each dish and ingredient (keyed by Wikidata id), with the author, licence, licence link, Commons file page and what's pictured. Only public domain, CC0, CC BY and CC BY-SA are kept; anything else is logged and skipped. The images are served by Recipe Aha's image route (`recipeaha.com/explore/img/...`, the explorer's R2 bucket, Kyle's own site: the pages never call Wikimedia), so `recipeaha.com` is in `.agents/allowed-hosts.txt` as a content-image host. `src/data/images.ts` looks them up: `cuisinePhoto(slug)` and `photoFor(sources)`, which takes the photo for an entry's first source's Wikidata item, so a ratio or blend shows a picture of the thing itself (pizza on Pizza dough; 6 ratios and 6 blends so far). `Photo.astro` draws the figure: width and height set, lazy, no referrer, alt "Photo of …", the credit under it with the licence and Commons links (`data-source="commons"`, so a click is "Opened Source"), and the figure hides itself if the route no longer has the file. Cuisine pages put it at the top of the side column, ratios under the ratio bar, blends after the about paragraphs; the structured data carries it as `image`. Wikimedia rate-limits fetches from the cloud session, so photos for the other kinds (techniques, equipment: Wikidata's P18 image) wait for a fetch run from the Mac mini or an Action, or for the globe move.
- **Equipment** (`/equipment/` and `/equipment/<slug>/`, added 2026-12-02 at Kyle's request: "add sections on like equipment recs", starting with The Woks of Life's video "The Woks We Would Buy Today") is the gear Kyle recommends. Entries are in `src/data/equipment.ts` (the `Gear` type lives there too, with `EQUIPMENT_GROUPS`), rendered by `src/components/GearArticle.astro`: the summary, a "Rather watch?" link to the first video, the short version in the side column, what to look for, what to skip, looking after it, "Learn it from" (the pick first), what to cook with it (technique links, checked at build time) and Sources. **Only list gear Kyle picks**; no shop or affiliate links and no brand picks unless he names them. Facts come from the linked guides and Wikipedia, in our own words. Equipment isn't in foundations.json yet (Henwood reads `kind`, so a new kind needs checking there first).
- **The MCP server** (added 2026-12-05 at Kyle's request) is `src/pages/mcp.ts` at `https://cooking.kylepace.net/mcp`, on this same Worker, so no DNS change (the domain's DNS stays at Porkbun). Read-only, no auth, Streamable HTTP, stateless, no analytics and no logging of what's asked, like Recipe Aha's and Grocery Deals' servers. The answers are `src/mcp/reference.ts`, plain functions over `src/data/` and `src/lib/ratio.ts`, tested by `npm test` against the real data; `npm run try-mcp` checks a running server. Tools: `search`, `list_contents`, `get_technique` (techniques, methods, coffee skills and ferments share the `Guide` shape, so one tool), `get_ratio` (with the calculator's arithmetic), `get_blend`, `how_a_meal_is_built`, `get_equipment`, `who_to_learn_from`. Every entry answer carries its page `url` and `sources`, plus the CC BY-SA licence line when it has Wikipedia sources. Ferments add `safety` (tested sources, discard signs), and the server's instructions say to repeat their numbers exactly. Pairings are never answered here: `goes_with` links Recipe Aha pages only for ids in `findish-ingredients.json`, otherwise a pointer to Recipe Aha's ingredient list. When an entry's shape changes in `types.ts`, update `reference.ts` and bump `VERSION` in `mcp.ts`. **Henwood reads these fields live** (since 2026-12-05, `CookingReferenceLive.swift`): `search` results' `details.tool`; on entries `kind`, `steps` or `method`, `common_mistakes`, `how_you_know_its_right`; on ratios `worked_out.amounts` and its `note` (a note means the amounts couldn't be worked out in the asked unit); on equipment `what_to_look_for`, `what_to_skip`, `looking_after_it`. Renaming one of those breaks the app's answers, so change Henwood in the same piece of work. The About page's `#assistants` section has the Add to Claude button and the address (`src/lib/assistants.ts`); a browser opening `/mcp` is sent there. Its buttons send "Opened Add to Claude" and "Copied MCP Address" (`added_from: about`). Kyle's Kitchen Discord bot (on the mini, `~/bots/kitchen`) uses it for how-to and technique questions.
- **foundations.json** (`src/pages/foundations.json.ts`, served at `/foundations.json`) exports every guide, meal, ratio and blend for Henwood; its shape is in README.md. Bump `VERSION` when a field changes meaning or goes away.
- **Technique, coffee and fermentation guide pages** carry a level (`Start here` or `Next step`) and time under the summary, a "Rather watch?" link to the first video resource, steps you can tick off (native checkboxes, nothing saved), and a Cook mode button (`src/scripts/cook-mode.ts`): bigger steps, the reading set aside, and the screen kept awake with the Screen Wake Lock API where the browser allows it.
- **Coffee ratios** (pour over, French press, espresso) are ratio entries with `group: 'coffee'` in `src/data/ratios-coffee.ts`. They render with the same `RatioArticle.astro` as every ratio but live at `/coffee/<slug>/` (`ratioHref`) and stay off the Ratios index (`cookingRatios`). Ratios can carry `resources` too, and `findish` is optional.
- **Analytics** goes to the kylepace.dev Amplitude project (902556), where this reference's events have been since it was a lab, so its history stays in one place; `Page.astro` sets the live host to cooking.kylepace.net. Send custom events with `track()` from `src/lib/track.ts`, which adds `experiment: 'cooking-reference'`. Every new event goes in the kylepace.dev tracking plan in the same change.
- **What goes with what lives on finDish** (since 2026-11-29): each finDish ingredient page (`findish.now/with/<id>/`) has "Goes well with" at `#pairs`, worked out in kyle-pace/recipe-search's `src/lib/pairings.mjs`. Ratio and blend pages link an ingredient there ("What goes with them, on finDish", `src/components/Further.astro`) only when finDish has a page for it: `src/data/findish-ingredients.json`, written by `npm run findish-pages` from a build of a recipe-search clone beside this repo (`scripts/findish-pages.mjs`, refuses a list under 100); `src/lib/findish.ts` reads it. Refresh it when finDish's ingredient pages change. The home page points there in one line under the contents. The cuisine-by-cuisine view, the benchmark against Ahn et al. and `?review=1` were dropped in the move.
- **Ratios and blends** are entries in `src/data/`: ratios in `ratios-*.ts`, blends, pastes and sauces in `blends-*.ts`, the shapes in `types.ts`. `foundations.ts` gathers them, orders them by group, and fails the build if an entry is put together wrong (a related link to a page that doesn't exist, a swap table with a missing cell, a slider without a label). They're written for this reference in our own words, from Kyle's cooking notes and common kitchen knowledge; compare the amounts of anything unfamiliar with more than one published version before adding it. Books covering the same ground (Ruhlman's *Ratio*, *The Flavor Bible*) are recommendations in `reading`, never sources to copy: no tiers, layouts or wording from them. Ingredient ids are KitchenCatalog ids; leave `id` off when the catalog has none. Pages link to finDish's page for an id only when it has one (`src/lib/findish.ts`).
- **A ratio** has any number of parts and one measure: `volume` (ml, tbsp, cups) or `weight` (g, oz, lb). `show: 'percent'` is for two parts read as a percentage (a 5% brine). One part may have a `range`, which gives it a slider, and `adjust.presets` adds a list of named settings. `extras` are small additions sized against a part. The arithmetic is `src/lib/ratio.ts` and `src/lib/amounts.ts`, shared by the page at build time and the calculator in the browser (`src/scripts/ratio.ts`); without JavaScript the page shows the amounts for the ratio's `start`.
- **The indexes** (`src/components/Index.astro`, `src/styles/index.css`) group techniques by kind (Knives, Prep), coffee into Brewing and Milk, ratios by what they make and blends by region (`RATIO_GROUPS` and `BLEND_REGIONS` in `types.ts`). The filter (`src/scripts/filter.ts`) matches names, summaries and ingredients, and only shows when JavaScript runs.
- **Events** (all with `experiment: 'cooking-reference'`, never typed text). "Picked Ingredient", "Added Ingredient", "Removed Ingredient" and "Changed Cuisine View" were the Pairings page's and stopped on 2026-11-29. Sent now: "Opened Findish Link" (`opened_from`: ratio, blend, technique, coffee, meal; `foundation`), "Opened Pairings" (`foundation`, `opened_from`, `ingredient_id`; since 2026-11-29 it opens the ingredient's page on finDish), "Opened World Cuisine" (`foundation`, `opened_from`, `cuisine`; stopped 2026-12-06 when cuisine links turned inward), "Opened Resource" (added 2026-11-29: `foundation`, `opened_from`: technique, coffee, fermentation, ratio, equipment, learn, cuisine; `resource_kind`: video, article, class, guide, creator, start, course (since 2026-12-02), site and book (a cuisine page's recipe sites and cookbooks, since 2026-12-06); `resource_host`), "Started Cook Mode" (`foundation`, `opened_from`: technique, coffee, fermentation), "Viewed Technique" (added 2026-11-29: `foundation`, `technique_group`; sent once per technique page view), "Viewed Meal" (`foundation`, `region`), "Viewed Cuisine" (added 2026-12-06: `foundation`, `region`: the index group), "Opened Globe" (`foundation`, `opened_from: cuisine`), "Opened Dish" and "Opened Ingredient" (added 2026-12-06: `foundation`, `opened_from: cuisine`, `on_site`: recipe_aha_explore or recipe_aha_ingredient; a cuisine page's dish and key-ingredient links), "Viewed Equipment" (added 2026-12-02: `foundation`, `equipment_group`; sent once per equipment page view), "Opened Source" (`foundation`, `opened_from`: technique, meal, cuisine, ratio, blend; `source_site`: wikipedia, wikidata, commons (a photo's credit link, since 2026-12-06)), "Changed Learn Topic" (`topic`), "Changed Ratio Amount" (`foundation`, `unit`: ml, tbsp, cup, g, oz, lb; `amount_of`), "Changed Ratio Strength" (`foundation`, `ratio_parts`; sent for the slider and for the "Make it for" list), "Opened Add to Claude" and "Copied MCP Address" (added 2026-12-05: `added_from`: about; the same names Recipe Aha's assistants page uses), "Changed List Filter" (`list`: techniques, coffee, fermentation, meals, ratios, blends or equipment; `result_count`; sent once typing stops, never the text; `home` stopped on 2026-12-06 when the home page got real search), "Searched Reference" (added 2026-12-06: `result_count`, `matched_all`; once typing stops, never the text) and "Opened Search Result" (`kind`, `position`, `result_count`).
- **Outside hosts** are listed in `.agents/allowed-hosts.txt`: only `recipeaha.com`, for the photos (content images from Kyle's own site, since 2026-12-06). No script, style or font comes from another host. Resource links only link out.
- **Share cards** are `design/og.html`, `design/og-about.html` and one per new section index or page (`og-techniques.html`, `og-meals.html`, `og-cuisines.html`, `og-courses.html`, `og-equipment.html`, which the equipment pages also use), rendered to `public/og*.png` with `npm run og` (set `CHROME` to a Chrome binary if Playwright’s own isn’t installed).
- Run `npm run build` before pushing; it must pass. Cloudflare Workers Builds deploys `main`.
- **Search:** robots.txt points to the sitemap. Still to do, with Kyle's OK because it adds a DNS record: a Search Console property for cooking.kylepace.net and IndexNow (the `search-setup` skill).
- **Checking a change:** `npm run build`, then `npm run check` (the `page-check` skill): axe in light and dark, sideways scrolling, JavaScript weight (the principles' 50 KB budget), and screenshots in `.check/`. CI runs it on every push. Since 2026-12-06 the check script samples 12 pages per folder (`--sample 12`): the 592 cuisine pages are one template, and the full run would take over an hour in CI. Pass `--pages /a/,/b/` to check particular pages. If the lab needs more JavaScript (a map, a globe), raise the budget with `--js-budget` in package.json's `check` script and say why here.
