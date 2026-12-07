import { readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
export function htmlFiles(root) {
  const out = [];
  const walk = (d) => { for (const f of readdirSync(d)) { if (['.git', 'src', 'tools', 'node_modules'].includes(f)) continue; const p = join(d, f); if (statSync(p).isDirectory()) walk(p); else if (f.endsWith('.html')) out.push(relative(root, p)); } };
  walk(root); return out.sort();
}
