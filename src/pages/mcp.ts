// Cooking reference as an MCP server, at cooking.kylepace.net/mcp: lets an AI assistant
// (Claude, ChatGPT, anything that speaks MCP over Streamable HTTP) look up techniques, meals,
// ratios, blends, fermentation, coffee, equipment and who to learn from. Read-only, no sign-in,
// no analytics, and nothing about the person asking is kept or logged.
//
// Modeled on Recipe Aha's src/pages/mcp.ts and Seattle Grocery Deals' mcp/src/index.js. It's
// the only part of the site that runs on the server; the pages stay static files. The answers
// are worked out in src/mcp/reference.ts from the same data the pages are built from.

import type { APIRoute } from 'astro';
import { McpServer } from '@modelcontextprotocol/server';
import { createMcpHandler } from 'agents/mcp/server';
import { z } from 'zod';
import { search, listContents, getTechnique, getRatio, getBlend, howAMealIsBuilt, getEquipment, whoToLearnFrom, KINDS, SECTIONS, TOPIC_KEYS } from '../mcp/reference';
import { MCP_ROUTE, MCP_HOSTS, MCP_PAGE } from '../lib/assistants';

export const prerender = false;

// Bump this when the tools, their arguments or their answers change, so assistants that
// remember a server by version notice.
const VERSION = '0.3.0';

const READ_ONLY = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };
// Each answer goes out twice, as the spec asks: as text for assistants that only read text, and
// as `structuredContent` for those that read data.
const answer = (value: Record<string, unknown>) => ({ content: [{ type: 'text' as const, text: JSON.stringify(value) }], structuredContent: value });
const failed = (e: unknown) => ({
  isError: true,
  content: [{ type: 'text' as const, text: `Could not answer right now: ${e instanceof Error ? e.message : 'unknown error'}. The pages are at https://cooking.kylepace.net/` }],
});
const run = (f: () => Record<string, unknown>) => {
  try {
    return answer(f());
  } catch (e) {
    return failed(e);
  }
};
// Every answer has these, and extra fields are allowed, so reference.ts can add to its answers
// without this file turning them away.
const ANY = z.looseObject({ url: z.string().optional().describe('The page on cooking.kylepace.net. Always give this link.'), notes: z.array(z.string()).optional().describe('Plain notes about this answer. Read them.'), error: z.string().optional() });
const NAME = z.string().min(1).max(120);

function createServer() {
  const server = new McpServer(
    { name: 'cooking-reference', title: 'Cooking reference', version: VERSION, websiteUrl: 'https://cooking.kylepace.net/' },
    {
      // Nothing is kept between requests, so the lists never change under a client.
      capabilities: { tools: { listChanged: false } },
      instructions:
        'Kyle Pace’s Cooking reference (cooking.kylepace.net): how to cook well without a recipe. Use it for how-to and technique questions. ' +
        'search looks across everything; list_contents lists it by section. get_technique gives a technique, cooking method, coffee skill or ferment: steps, how you know it’s right, common mistakes, and the videos and guides to learn it from. ' +
        'get_ratio gives a ratio and works out amounts the way the page’s calculator does (pass amount, unit and which part). get_blend gives a spice blend, paste or sauce. how_a_meal_is_built says how a typical meal is put together in one cuisine. get_equipment says how to use a piece of gear and what to look for when buying one. who_to_learn_from lists trusted teachers and courses. ' +
        'Every answer has the page `url`: always give it. Answers with Wikipedia `sources` carry a `license` line: credit and link those articles when you pass the facts on (CC BY-SA 4.0). Describe the outside videos and guides in `learn_it_from` by who made them and link them; don’t write out their content. ' +
        'Fermentation: repeat salt amounts, temperatures and signs to throw a batch out exactly as given, never rounded or loosened, and name the tested source in `safety.checked_against`. ' +
        'What an ingredient goes well with (counted from Recipe Aha’s recipes) is on its ingredient page here: use the `goes_with` links, or https://cooking.kylepace.net/ingredients/. For recipes, use the `recipes` link or Recipe Aha’s own MCP server. ' +
        'Only what’s listed here is covered: “not found” means not in this reference yet, not that it can’t be done.',
    },
  );

  server.registerTool(
    'search',
    {
      title: 'Search the cooking reference',
      description:
        'Search everything in Cooking reference by name, other names, ingredients and what it’s about: techniques and cooking methods, meals by cuisine, coffee, fermentation, ratios, blends and sauces, equipment, and teachers and courses. ' +
        "Use plain words: 'braise', 'pie crust', 'garam masala', 'sauerkraut', 'pour over'. Each result has its kind, a one-line summary, the page url, and which tool gives the whole entry (`details`).",
      inputSchema: z.object({
        query: z.string().min(1).max(200).describe('What to look for, in plain words.'),
        kind: z.enum(KINDS as [string, ...string[]]).optional().describe('Only this kind of entry. `teacher` and `course` are the Learn from list.'),
        limit: z.number().int().min(1).max(25).optional().describe('How many results. Default 10.'),
      }),
      outputSchema: ANY,
      annotations: READ_ONLY,
    },
    async (args) => run(() => search(args as Parameters<typeof search>[0])),
  );

  server.registerTool(
    'list_contents',
    {
      title: 'What’s in the reference',
      description:
        'Every entry in Cooking reference by section, the way its contents page lists them: name, slug, group and page url, plus which tool gives each section’s entries. Give `section` to list one section with each entry’s summary.',
      inputSchema: z.object({ section: z.enum(SECTIONS as [string, ...string[]]).optional().describe('Just this section.') }),
      outputSchema: ANY,
      annotations: READ_ONLY,
    },
    async (args) => run(() => listContents(args as Parameters<typeof listContents>[0])),
  );

  server.registerTool(
    'get_technique',
    {
      title: 'A technique, step by step',
      description:
        'One technique, cooking method, coffee skill or ferment, in full: what it is, time, gear, the steps, how you know it’s right, why it works, common mistakes and their fixes, the video to watch first and the guides to learn it from (credited and linked), related pages, and its sources. ' +
        "Ferments also carry `safety`: the tested sources their salt amounts and spoilage signs were checked against, and when to throw a batch out. Name it in plain words or by slug: 'dicing an onion', 'braising', 'sauerkraut', 'milk for latte art'.",
      inputSchema: z.object({ name: NAME.describe("The technique's name, another name for it, or its slug.") }),
      outputSchema: ANY,
      annotations: READ_ONLY,
    },
    async ({ name }) => run(() => getTechnique({ name })),
  );

  server.registerTool(
    'get_ratio',
    {
      title: 'A ratio, worked out',
      description:
        'One ratio (doughs, batters, sauces, brines and cures, rice and grains, stocks, custards, and coffee brewing), with the arithmetic the page’s calculator does. ' +
        'Each ratio is measured one way: by weight (g, oz, lb) or by volume (ml, tbsp, cup). Give `amount` and `unit` of one part (`of`) and every other part is worked out, in the cook’s units with spoon or ounce equivalents, plus plain grams or millilitres and how the sum was done. ' +
        'Where one part is adjustable (the salt in a brine, the water in rice), pass `strength` (its number of parts) or one of its named `setting`s. With no amount, it works out the page’s own starting amount.',
      inputSchema: z.object({
        name: NAME.describe("The ratio's name or slug: 'pie crust', 'wet brine', 'rice', 'pour over'."),
        amount: z.number().min(0).max(1_000_000).optional().describe('How much you have of one part.'),
        unit: z.enum(['g', 'oz', 'lb', 'ml', 'tsp', 'tbsp', 'cup']).optional().describe("The unit of `amount`. It has to fit the ratio's measure (see `units` in the answer); the default is grams or millilitres."),
        of: z.string().max(60).optional().describe("Which part `amount` is of, by name: 'flour', 'water', 'rice'. Default: the page's starting part."),
        strength: z.number().min(0).max(1000).optional().describe('For the adjustable part: how many parts of it. Kept inside the range the page allows.'),
        setting: z.string().max(80).optional().describe("One of the ratio's named settings, from `adjust.settings`: 'Chicken pieces and pork chops'."),
      }),
      outputSchema: ANY,
      annotations: READ_ONLY,
    },
    async (args) => run(() => getRatio(args as Parameters<typeof getRatio>[0])),
  );

  server.registerTool(
    'get_blend',
    {
      title: 'A blend, paste or sauce',
      description:
        'One spice blend, herb mix, paste or sauce to make yourself: what it is, its region and cuisine, the amounts, the method, how it varies, whether to make or buy it, what to use it for, and links to what its ingredients go with. ' +
        "'garam masala', 'za'atar', 'chimichurri', 'nuoc cham'.",
      inputSchema: z.object({ name: NAME.describe("The blend's name or slug.") }),
      outputSchema: ANY,
      annotations: READ_ONLY,
    },
    async ({ name }) => run(() => getBlend({ name })),
  );

  server.registerTool(
    'how_a_meal_is_built',
    {
      title: 'How a meal is built in one cuisine',
      description:
        'How a typical meal is put together in one cuisine: its parts (the rice, the soup, the main, the sides) and what goes in each, with links to the technique, ratio and blend pages that make them, how the parts balance, recipes on Recipe Aha, and Wikipedia sources. ' +
        "Name the cuisine or the meal: 'japanese', 'korean', 'thali', 'mezze', 'ethiopian'. With no cuisine, lists the meals covered.",
      inputSchema: z.object({ cuisine: z.string().max(80).optional().describe('The cuisine, or the meal’s own name.') }),
      outputSchema: ANY,
      annotations: READ_ONLY,
    },
    async (args) => run(() => howAMealIsBuilt(args)),
  );

  server.registerTool(
    'get_equipment',
    {
      title: 'How to use and choose a piece of gear',
      description:
        'A piece of kitchen equipment Kyle recommends: the short version to shop with, how to use it, what to look for, what to skip and why, looking after it, the video to watch first, and what to cook with it. No shop links or brand picks. ' +
        "Names like 'chef’s knife', 'cast-iron skillet', 'Dutch oven', 'wok', 'kitchen scale'. See list_contents (section equipment) for what's covered.",
      inputSchema: z.object({ name: NAME.describe('The gear’s name or slug.') }),
      outputSchema: ANY,
      annotations: READ_ONLY,
    },
    async ({ name }) => run(() => getEquipment({ name })),
  );

  server.registerTool(
    'who_to_learn_from',
    {
      title: 'Who to learn from',
      description:
        'The teachers Cooking reference trusts (YouTube channels, sites, schools and shops), each with who they are, why they’re worth your time, their topics, their own link and the best first thing to open, plus the courses Kyle recommends. ' +
        'Filter by topic, by Seattle (in person), or by name.',
      inputSchema: z.object({
        topic: z.enum(TOPIC_KEYS).optional().describe('Only teachers for this topic.'),
        seattle: z.boolean().optional().describe('Only teachers and courses in Seattle.'),
        name: z.string().max(80).optional().describe("A teacher's or course's name: 'Kenji', 'Rouxbe'."),
      }),
      outputSchema: ANY,
      annotations: READ_ONLY,
    },
    async (args) => run(() => whoToLearnFrom(args)),
  );

  return server;
}

export const ALL: APIRoute = async ({ request, locals }) => {
  // A person opening the address in a browser is sent to the page about it, not shown an error.
  if (request.method === 'GET' && !(request.headers.get('accept') || '').includes('text/event-stream')) {
    return Response.redirect(new URL(MCP_PAGE, request.url).toString(), 302);
  }
  // The handler answers one exact path, so a trailing slash is trimmed first.
  const url = new URL(request.url);
  if (url.pathname !== MCP_ROUTE) {
    url.pathname = MCP_ROUTE;
    request = new Request(url, request);
  }
  const ctx = (locals as { cfContext?: ExecutionContext }).cfContext ?? ({ waitUntil() {}, passThroughOnException() {}, props: {} } as unknown as ExecutionContext);
  // A fresh server per request: stateless, no sessions, no storage.
  const handler = createMcpHandler(() => createServer(), {
    route: MCP_ROUTE,
    // The handler only answers hosts it knows: the live address, and localhost for `npm run preview`.
    allowedHostnames: MCP_HOSTS,
    // Any website may call this from a browser (assistants that run in a web page do). There's
    // no sign-in, no cookie and nothing private behind it, so there's nothing a page could
    // borrow; the Host check above stays. Same reasoning as Recipe Aha's server.
    allowedOriginHostnames: '*',
  });
  return handler(request, {} as never, ctx);
};
