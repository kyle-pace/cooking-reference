// Talk to a running MCP server the way an assistant would, with the official MCP client:
// connect, list the tools, call each one, and check the answers.
//
//   npm run preview                  (in another terminal: builds, then serves on :8787)
//   npm run try-mcp                  (uses http://localhost:8787/mcp)
//   npm run try-mcp -- https://cooking.kylepace.net/mcp
//
// Exits non-zero if anything fails, so it works as a smoke test after a deploy.
import { Client, StreamableHTTPClientTransport } from '@modelcontextprotocol/client';

const url = process.argv[2] ?? 'http://localhost:8787/mcp';
const client = new Client({ name: 'try-script', version: '0.1.0' });
await client.connect(new StreamableHTTPClientTransport(new URL(url)));
const info = client.getServerVersion();
console.log(`Connected to ${info?.title ?? info?.name} ${info?.version} at ${url}`);

const { tools } = await client.listTools();
const names = tools.map((t) => t.name);
console.log(`Tools: ${names.join(', ')}`);

let failures = 0;
const expect = (ok, what) => (ok ? null : what);
async function call(name, args, check) {
  const res = await client.callTool({ name, arguments: args });
  const text = res.content?.[0]?.text ?? '';
  let data = null;
  try {
    data = JSON.parse(text);
  } catch {}
  const problem = res.isError ? text : !data ? 'not JSON' : !res.structuredContent ? 'no structuredContent' : check(data);
  if (problem) failures++;
  console.log(`\n${problem ? 'FAIL' : 'ok  '} ${name}(${JSON.stringify(args)})${problem ? `: ${problem}` : ''}`);
  return data;
}

const want = ['search', 'list_contents', 'get_technique', 'get_ratio', 'get_blend', 'how_a_meal_is_built', 'get_equipment', 'who_to_learn_from'];
for (const w of want) if (!names.includes(w)) (failures++, console.log(`FAIL missing tool ${w}`));
for (const t of tools) if (!t.annotations?.readOnlyHint) (failures++, console.log(`FAIL ${t.name} is not marked read-only`));

const s = await call('search', { query: 'braise' }, (d) => expect(d.results?.[0]?.url?.startsWith('https://cooking.kylepace.net/'), 'no result with a url'));
console.log(`     ${s?.results?.slice(0, 3).map((r) => `${r.name} (${r.kind})`).join(', ')}`);

const c = await call('list_contents', {}, (d) => expect(d.sections?.length === 8, 'expected 8 sections'));
console.log(`     ${c?.sections?.map((x) => `${x.name} ${x.count}`).join(', ')}`);

const t = await call('get_technique', { name: 'braising' }, (d) =>
  expect(d.steps?.length && d.how_you_know_its_right?.length && d.common_mistakes?.length && d.sources?.length && d.license?.includes('CC BY-SA'), 'missing steps, cues, mistakes, sources or licence'),
);
console.log(`     ${t?.name}: ${t?.steps?.length} steps, sources ${t?.sources?.map((x) => x.title).join(', ')}`);

const f = await call('get_technique', { name: 'sauerkraut' }, (d) => expect(d.safety?.checked_against?.length && d.notes?.some((n) => /exactly/.test(n)), 'no safety block'));
console.log(`     checked against: ${f?.safety?.checked_against?.map((x) => x.by).join(', ')}`);

const r = await call('get_ratio', { name: 'wet brine', amount: 2, unit: 'lb', of: 'water', setting: 'Shrimp' }, (d) =>
  expect(d.worked_out?.amounts?.length && d.ratio?.figures === '2.5%', `expected 2.5%, got ${d.ratio?.figures}`),
);
console.log(`     ${r?.worked_out?.for}: ${r?.worked_out?.amounts?.map((a) => `${a.name} ${a.amount}`).join('; ')}`);

await call('get_ratio', { name: 'pie crust', amount: 1, unit: 'cup' }, (d) => expect(d.measured_by !== 'weight' || d.notes?.length, 'a cup of a weight ratio should say why it can’t'));

const b = await call('get_blend', { name: 'garam masala' }, (d) => expect(d.amounts?.length && (d.goes_with?.length ? d.goes_with.every((g) => g.url.startsWith('https://recipeaha.com/with/')) : d.goes_with_note?.includes('recipeaha.com')), 'no amounts or pointer to Recipe Aha'));
console.log(`     ${b?.amounts?.length} ingredients, ${b?.goes_with?.length} pairing links to Recipe Aha`);

const m = await call('how_a_meal_is_built', { cuisine: 'Japan' }, (d) => expect(d.parts?.length && d.sources?.length && d.license, 'no parts or sources'));
console.log(`     ${m?.name}: ${m?.parts?.map((p) => p.part).join(', ')}`);

await call('get_equipment', { name: 'wok' }, (d) => expect(d.what_to_look_for?.length, 'nothing to look for'));
await call('who_to_learn_from', { topic: 'fermentation' }, (d) => expect(d.teachers?.length, 'no teachers'));
await call('get_technique', { name: 'unicycling' }, (d) => expect(d.error, 'expected a helpful error'));

// A browser opening the address gets the page about it.
const page = await fetch(url, { redirect: 'manual' });
if (page.status !== 302 || !page.headers.get('location')?.includes('/about/#assistants')) (failures++, console.log(`FAIL browser GET answered ${page.status}`));
else console.log('\nok   browser GET goes to the About page');

await client.close();
console.log(failures ? `\n${failures} failed` : '\nAll good');
process.exit(failures ? 1 : 0);
