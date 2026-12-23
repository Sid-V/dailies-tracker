// Run with: node atlas/scripts/check-data.cjs [--links]
// Checks that every lesson is complete and consistent. --links also requests each source URL.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const context = { window: {} };
context.window = context;
vm.createContext(context);
for (const file of ['vendor/world-50m.js', 'data/core.js', 'data/level1.js', 'data/level2.js', 'data/level3.js']) {
  vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), context, { filename: file });
}

const { ATLAS, WORLD_TOPO } = context;
const problems = [];
const shapes = new Set(WORLD_TOPO.objects.countries.geometries.flatMap(g => [g.id, g.properties.name]));
const seen = new Set();
const usedTerms = new Set();

for (const c of ATLAS.countries) {
  const fail = message => problems.push(`${c.id}: ${message}`);
  if (seen.has(c.id)) fail('duplicate id');
  seen.add(c.id);
  if (!ATLAS.levels.some(l => l.n === c.level)) fail(`unknown level ${c.level}`);
  for (const key of ['name', 'tagline', 'notice', 'before', 'arrival', 'rule', 'resistance', 'independence', 'legacy']) {
    if (!c[key]) fail(`missing ${key}`);
  }
  for (const id of c.ids) if (!shapes.has(id)) fail(`map shape ${id} not found`);
  for (const p of c.periods) {
    if (p.p !== null && !ATLAS.powers[p.p]) fail(`unknown power ${p.p}`);
    if (!(p.f < p.t)) fail(`period ${p.label} ends before it starts`);
    for (const id of p.on || []) if (!c.ids.includes(id)) fail(`period ${p.label} uses unknown shape ${id}`);
  }
  if (c.quiz.length !== 3) fail('needs 3 quiz questions');
  if (c.trivia.length !== 2) fail('needs 2 trivia questions');
  if (!c.culture.length) fail('needs a culture entry');
  if (!c.sources.length) fail('needs a source');
  for (const q of [...c.quiz, ...c.trivia]) {
    if (q.o.length !== 4 || new Set(q.o).size !== 4) fail(`"${q.q}" needs 4 different options`);
    if (!q.why) fail(`"${q.q}" needs an explanation`);
  }
  for (const [, term] of JSON.stringify(c).matchAll(/\[\[([^\]|]+)/g)) {
    usedTerms.add(term);
    if (!ATLAS.glossary[term]) fail(`glossary has no "${term}"`);
  }
}

async function checkLinks() {
  const urls = new Set(ATLAS.countries.flatMap(c => c.sources.map(s => s.u).filter(Boolean)));
  for (const url of urls) {
    const status = await fetch(url, { headers: { 'User-Agent': 'atlas-link-check/1.0' } })
      .then(async r => { await r.body?.cancel(); return r.status; }, e => e.message);
    if (status !== 200) problems.push(`link ${url}: ${status}`);
    await new Promise(r => setTimeout(r, 500));
  }
}

(async () => {
  if (process.argv.includes('--links')) await checkLinks();
  console.log(`${ATLAS.countries.length} lessons checked. Glossary terms not used in a lesson: ${
    Object.keys(ATLAS.glossary).filter(t => !usedTerms.has(t)).join(', ') || 'none'}`);
  if (problems.length) {
    console.error(problems.join('\n'));
    process.exitCode = 1;
  } else {
    console.log('No problems found.');
  }
})();
