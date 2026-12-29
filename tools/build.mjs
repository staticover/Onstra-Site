// Build: node tools/build.mjs  (production)
// Draft: ONSTRA_DRAFT=1 ONSTRA_OUT_DIR=/path/to/draft node tools/build.mjs
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { render } from '../src/layout.mjs';
import { SITE } from '../src/config.mjs';
import { home, services } from '../src/pages-a.mjs';
import { packages, howItWorks, about, contact } from '../src/pages-b.mjs';
import { landing, privacy, thanks, notFound } from '../src/pages-c.mjs';
import { homeEs, landingEs, thanksEs } from '../src/pages-es.mjs';
import { northCarolina, clayton, raleigh, charlotte, durham, greensboro, fayetteville, wilmington, greenville, areas } from '../src/pages-geo.mjs';

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const isDraft = process.env.ONSTRA_DRAFT === '1';
const outRoot = process.env.ONSTRA_OUT_DIR || repoRoot;
const pages = [home, services, packages, howItWorks, about, contact, landing, northCarolina, clayton, raleigh, charlotte, durham, greensboro, fayetteville, wilmington, greenville, areas, privacy, thanks, notFound, homeEs, landingEs, thanksEs];
const today = '2026-12-29';

mkdirSync(outRoot, { recursive: true });
for (const p of pages) {
  const file = p.file || join(p.path.replace(/^\//, ''), 'index.html');
  const out = join(outRoot, file);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, render(p));
}

if (outRoot !== repoRoot) {
  cpSync(join(repoRoot, 'assets'), join(outRoot, 'assets'), { recursive: true, filter: (src) => !src.split(/[\\/]/).pop().startsWith('christopher-nieves') });
  if (existsSync(join(repoRoot, 'logo.png'))) cpSync(join(repoRoot, 'logo.png'), join(outRoot, 'logo.png'));
  if (existsSync(join(repoRoot, '_redirects'))) cpSync(join(repoRoot, '_redirects'), join(outRoot, '_redirects'));
}

if (isDraft) {
  writeFileSync(join(outRoot, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
  writeFileSync(join(outRoot, '_headers'), '/*\n  X-Robots-Tag: noindex, nofollow\n');
  console.log('built', pages.length, 'DRAFT pages (noindex + Disallow + _headers) to', outRoot);
} else {
  const alts = (p) => {
    const en = p.es ? p.path : p.en; const es = p.es || (p.en ? p.path : null);
    if (!en || !es) return '';
    const u = (x) => `${SITE.origin}${x}`;
    return `<xhtml:link rel="alternate" hreflang="en" href="${u(en)}"/><xhtml:link rel="alternate" hreflang="es" href="${u(es)}"/><xhtml:link rel="alternate" hreflang="x-default" href="${u(en)}"/>`;
  };
  const urls = pages.filter((p) => !p.noindex).map((p) => `  <url><loc>${SITE.origin}${p.path}</loc>${alts(p)}<lastmod>${today}</lastmod></url>`).join('\n');
  writeFileSync(join(outRoot, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`);
  writeFileSync(join(outRoot, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /thanks/\nDisallow: /es/gracias/\nDisallow: /src/\nDisallow: /tools/\n\nSitemap: ${SITE.origin}/sitemap.xml\n`);
  console.log('built', pages.length, 'PROD pages + sitemap.xml + robots.txt to', outRoot);
}
