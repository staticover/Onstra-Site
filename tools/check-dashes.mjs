// Scans visible copy on every built page for dashes or hyphens (-, en dash, em dash, and similar).
// Checks text nodes, <title>, meta descriptions, and alt/title/placeholder/aria-label/value-of-option text.
// URLs, code, CSS, scripts, JSON-LD, and HTML comments are ignored. Exit code 1 if anything is found.
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { htmlFiles } from './lib-pages.mjs';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const DASH = /[\u002D\u2010\u2011\u2012\u2013\u2014\u2015\u2212\uFE58\uFE63\uFF0D]/;
const decode = (s) => s.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n)).replace(/&mdash;/g, '\u2014').replace(/&ndash;/g, '\u2013').replace(/&minus;/g, '\u2212').replace(/&[a-z]+;/g, ' ');
let total = 0;
for (const f of htmlFiles(root)) {
  let h = readFileSync(join(root, f), 'utf8');
  h = h.replace(/<!--[\s\S]*?-->/g, '').replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '').replace(/<svg[\s\S]*?<\/svg>/gi, '');
  const pieces = [];
  const t = h.match(/<title>([\s\S]*?)<\/title>/); if (t) pieces.push(['title', t[1]]);
  for (const m of h.matchAll(/<meta\s+(?:name|property)="(description|og:title|og:description|og:image:alt|twitter:title|twitter:description)"\s+content="([^"]*)"/g)) pieces.push([m[1], m[2]]);
  for (const m of h.matchAll(/\s(alt|title|placeholder|aria-label)="([^"]*)"/g)) pieces.push([m[1], m[2]]);
  const body = h.replace(/<head>[\s\S]*?<\/head>/, '');
  for (const m of body.matchAll(/>([^<]+)</g)) { const s = m[1].trim(); if (s) pieces.push(['text', s]); }
  for (const [kind, raw] of pieces) {
    const s = decode(raw);
    if (DASH.test(s)) { total++; console.log(`${f}  [${kind}]  ${s.slice(0, 140)}`); }
  }
}
console.log(total ? `\nFound ${total} piece(s) of visible copy with dashes or hyphens.` : 'Dash check passed: no dashes or hyphens in visible copy.');
process.exit(total ? 1 : 0);
