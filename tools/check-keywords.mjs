// Keyword placement and redirect checks. Each target page has one primary keyword placed once in
// the H1, the first paragraph, one H2, the URL slug, and an image alt (og:image:alt when a page has no content image).
// Also checks that every old URL is covered by a 301 in _redirects and is gone from the sitemap and from internal links.
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const ORIGIN = 'https://www.onstramarketing.com';
const PAGES = [
  { path: '/hvac-marketing-services-north-carolina/', kw: 'HVAC marketing services in North Carolina', slug: 'hvac-marketing-services-north-carolina', old: '/services/' },
  { path: '/google-ads-for-hvac-companies-north-carolina/', kw: 'Google Ads for HVAC companies in North Carolina', slug: 'google-ads-for-hvac-companies-north-carolina', old: '/hvac-marketing/' },
  { path: '/es/anuncios-en-google-hvac-carolina-del-norte/', kw: 'anuncios en Google para empresas de HVAC en Carolina del Norte', slug: 'anuncios-en-google-hvac-carolina-del-norte', old: '/es/marketing-hvac/' },
  { path: '/hvac-marketing-north-carolina/', kw: 'HVAC marketing for North Carolina contractors', slug: 'hvac-marketing-north-carolina' },
  ...[['clayton', 'Clayton'], ['raleigh', 'Raleigh'], ['charlotte', 'Charlotte'], ['durham', 'Durham'], ['greensboro', 'Greensboro'], ['fayetteville', 'Fayetteville'], ['wilmington', 'Wilmington'], ['greenville', 'Greenville']]
    .map(([s, c]) => ({ path: `/hvac-marketing-${s}-nc/`, kw: `HVAC marketing in ${c}, NC`, slug: `hvac-marketing-${s}-nc` })),
];
const strip = (s) => s.replace(/<[^>]*>/g, '');
const count = (hay, needle) => strip(hay).toLowerCase().split(needle.toLowerCase()).length - 1;
let bad = 0; const fail = (m) => { bad++; console.log('PROBLEM', m); };
const rules = readFileSync(join(root, '_redirects'), 'utf8').split('\n').filter((l) => l.trim() && !l.startsWith('#')).map((l) => l.trim().split(/\s+/));
const sm = readFileSync(join(root, 'sitemap.xml'), 'utf8');
for (const p of PAGES) {
  const f = join(root, p.path, 'index.html');
  if (!existsSync(f)) { fail(`${p.path} not built`); continue; }
  const h = readFileSync(f, 'utf8');
  const h1 = /<h1[^>]*>([\s\S]*?)<\/h1>/.exec(h)?.[1] || '';
  const para = /<\/h1>\s*<p class="lead">([\s\S]*?)<\/p>/.exec(h)?.[1] || '';
  const h2s = [...h.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => m[1]);
  const imgAlts = [...h.matchAll(/<img[^>]*\salt="([^"]*)"/g)].map((m) => m[1]);
  const ogAlt = /<meta property="og:image:alt" content="([^"]*)"/.exec(h)?.[1] || '';
  const alts = [...imgAlts, ogAlt];
  if (count(h1, p.kw) !== 1) fail(`${p.path}: keyword in H1 ${count(h1, p.kw)} times`);
  if (count(para, p.kw) !== 1) fail(`${p.path}: keyword in first paragraph ${count(para, p.kw)} times`);
  const h2hits = h2s.filter((x) => count(x, p.kw) > 0);
  if (h2hits.length !== 1) fail(`${p.path}: keyword in ${h2hits.length} H2s (want 1)`);
  if (!p.path.includes(p.slug)) fail(`${p.path}: slug`);
  const altHits = alts.filter((x) => count(x, p.kw) > 0);
  if (altHits.length !== 1) fail(`${p.path}: keyword in ${altHits.length} image alts (want 1)`);
  if (!new RegExp(`<link rel="canonical" href="${ORIGIN}${p.path}">`).test(h)) fail(`${p.path}: canonical`);
  if (!h.includes(`<meta property="og:url" content="${ORIGIN}${p.path}">`)) fail(`${p.path}: og:url`);
  if (!sm.includes(`<loc>${ORIGIN}${p.path}</loc>`)) fail(`${p.path}: not in sitemap`);
  if (p.old) {
    for (const from of [p.old, p.old.replace(/\/$/, '')]) {
      const r = rules.find((x) => x[0] === from);
      if (!r || r[1] !== p.path || !/^301/.test(r[2])) fail(`_redirects: ${from} should 301 to ${p.path}`);
    }
    if (existsSync(join(root, p.old, 'index.html'))) fail(`old page ${p.old} still exists`);
    if (sm.includes(`<loc>${ORIGIN}${p.old}</loc>`)) fail(`sitemap still lists ${p.old}`);
  }
}
// no internal links to old URLs, hreflang alternates point at new URLs
import { htmlFiles } from './lib-pages.mjs';
const OLD = PAGES.filter((p) => p.old).map((p) => p.old);
for (const f of htmlFiles(root)) {
  const h = readFileSync(join(root, f), 'utf8');
  for (const o of OLD) if (new RegExp(`(?:href|content|action)="(?:${ORIGIN})?${o}["#]`).test(h) || h.includes(`<loc>${ORIGIN}${o}</loc>`)) fail(`${f}: still references old ${o}`);
}
const pairs = [['/google-ads-for-hvac-companies-north-carolina/', '/es/anuncios-en-google-hvac-carolina-del-norte/']];
for (const [en, es] of pairs) {
  const a = readFileSync(join(root, en, 'index.html'), 'utf8'), b = readFileSync(join(root, es, 'index.html'), 'utf8');
  for (const [name, h] of [['en', a], ['es', b]]) for (const [l, u] of [['en', en], ['es', es], ['x-default', en]]) if (!h.includes(`<link rel="alternate" hreflang="${l}" href="${ORIGIN}${u}">`)) fail(`${name} page missing hreflang ${l} ${u}`);
}
console.log(bad ? `${bad} problem(s)` : `Keyword placement, redirects, canonical, og:url, sitemap and hreflang OK on ${PAGES.length} pages.`);
process.exit(bad ? 1 : 0);
