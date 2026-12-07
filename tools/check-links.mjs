// Checks every internal href/src/srcset/action resolves to a built file, and every #anchor exists.
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { htmlFiles } from './lib-pages.mjs';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const files = htmlFiles(root);
const ids = {}; const src = {};
for (const f of files) { src[f] = readFileSync(join(root, f), 'utf8'); ids[f] = new Set([...src[f].matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])); }
const resolve = (u) => { let p = u.split('#')[0].split('?')[0]; if (p.endsWith('/')) p += 'index.html'; p = p.replace(/^\//, ''); const full = join(root, p); if (existsSync(full) && statSync(full).isFile()) return p; if (existsSync(join(full, 'index.html'))) return join(p, 'index.html'); return null; };
let bad = 0; const external = new Set();
for (const f of files) {
  const refs = [...src[f].matchAll(/\s(?:href|src|action)="([^"]+)"/g)].map((m) => m[1]);
  for (const m of src[f].matchAll(/srcset="([^"]+)"/g)) refs.push(...m[1].split(',').map((s) => s.trim().split(' ')[0]));
  for (const r of refs) {
    if (/^(tel:|mailto:)/.test(r)) continue;
    if (/^https?:/.test(r)) { if (!r.startsWith('https://www.onstramarketing.com')) external.add(r); continue; }
    if (r.startsWith('#')) { if (r.length > 1 && !ids[f].has(r.slice(1))) { bad++; console.log(`${f}: missing anchor ${r}`); } continue; }
    const t = resolve(r);
    if (!t) { bad++; console.log(`${f}: broken link ${r}`); continue; }
    const a = r.split('#')[1]; if (a && t.endsWith('.html') && !ids[t]?.has(a)) { bad++; console.log(`${f}: missing anchor ${r}`); }
  }
}
console.log('External links:', [...external].join(', '));
console.log(bad ? `Found ${bad} broken link(s).` : `Link check passed across ${files.length} pages.`);
process.exit(bad ? 1 : 0);
