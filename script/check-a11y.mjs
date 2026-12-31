// Runs axe-core over the built site in both colour schemes and both common
// viewport widths. Dark mode is checked separately on purpose: the contrast
// failures this site used to have were all dark-mode-only, because the dark
// palette was bolted onto a light theme one selector at a time.
//
//   npm install && npx playwright install --with-deps chromium
//   bundle exec jekyll build
//   node script/check-a11y.mjs            # serves _site itself
//   node script/check-a11y.mjs http://127.0.0.1:4000
//
// Exits non-zero on any violation.

import { chromium } from 'playwright';
import { createServer } from 'http';
import { extname, join, normalize } from 'path';
import { existsSync, statSync, createReadStream } from 'fs';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const axePath = require.resolve('axe-core/axe.min.js');
import { readFileSync } from 'fs';
const axeSource = readFileSync(axePath, 'utf8');

const TYPES = {
  '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2', '.xml': 'application/xml', '.json': 'application/json',
  '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json',
};

let server = null;
let BASE = process.argv[2];
if (!BASE) {
  const root = '_site';
  if (!existsSync(root)) {
    console.error('_site not found. Run `bundle exec jekyll build` first.');
    process.exit(2);
  }
  server = createServer((req, res) => {
    let f = join(root, normalize(decodeURIComponent(req.url.split('?')[0])).replace(/^(\.\.[/\\])+/, ''));
    if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
    if (!existsSync(f)) { res.writeHead(404); return res.end('not found'); }
    res.writeHead(200, { 'Content-Type': TYPES[extname(f)] || 'application/octet-stream' });
    createReadStream(f).pipe(res);
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  BASE = `http://127.0.0.1:${server.address().port}`;
}
const paths = [
  '/', '/mitmachen/', '/dienste/', '/presse/', '/unterstuetzer/', '/archiv/',
  '/kontakt/', '/impressum/', '/404.html', '/wasistfreifunk/', '/spenden/',
  '/freifunkmuc/firmware/2026/12/02/parker-einfach-erklaert/',
  '/freifunk/community/2025/12/31/Jahresrueckblick/',
];

const browser = await chromium.launch();
const all = [];

for (const scheme of ['light', 'dark']) {
  for (const [w, h, label] of [[1280, 900, 'desktop'], [390, 844, 'mobile']]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, colorScheme: scheme });
    const page = await ctx.newPage();
    for (const p of paths) {
      if (label === 'mobile' && !['/', '/mitmachen/', '/presse/'].includes(p)) continue;
      await page.goto(BASE + p, { waitUntil: 'networkidle', timeout: 25000 }).catch(() => {});
      await page.addScriptTag({ content: axeSource });
      const res = await page.evaluate(async () => await window.axe.run(document, {
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] },
      }));
      for (const v of res.violations) {
        all.push({ scheme, label, path: p, id: v.id, impact: v.impact, n: v.nodes.length,
                   help: v.help, sample: v.nodes[0]?.html?.slice(0, 160),
                   detail: v.nodes[0]?.any?.[0]?.message || v.nodes[0]?.failureSummary?.slice(0,200) });
      }
    }
    await ctx.close();
  }
}
await browser.close();
if (server) server.close();

const byId = {};
for (const v of all) (byId[v.id] ||= []).push(v);
const order = ['critical','serious','moderate','minor'];
const ids = Object.keys(byId).sort((a,b)=> order.indexOf(byId[a][0].impact)-order.indexOf(byId[b][0].impact));
if (!ids.length) {
  console.log(`axe-core: no violations across ${paths.length} pages, light and dark, desktop and mobile.`);
  process.exit(0);
}
console.log(`axe-core: ${ids.length} rule(s) violated.`);
for (const id of ids) {
  const g = byId[id];
  console.log(`\n[${g[0].impact}] ${id} — ${g[0].help}`);
  console.log(`  occurrences: ${g.reduce((s,x)=>s+x.n,0)} across ${new Set(g.map(x=>x.path+x.scheme)).size} page/scheme combos`);
  console.log(`  e.g. ${g[0].path} (${g[0].scheme}/${g[0].label}): ${g[0].sample}`);
  if (g[0].detail) console.log(`  ${String(g[0].detail).replace(/\s+/g,' ').slice(0,220)}`);
}
process.exit(1);
