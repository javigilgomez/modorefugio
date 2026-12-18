// Safety net: every Amazon link in dist/ carries the site's affiliate tag and rel=sponsored.
// Runs after astro build. Reads tag/domain from src/data/site.ts. Fails the build on cross-country Amazon links.
import fs from 'node:fs';
import path from 'node:path';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const siteTs = fs.readFileSync(path.join(root, 'src/data/site.ts'), 'utf8');
const TAG = (siteTs.match(/amazonTag:\s*'([^']+)'/) || siteTs.match(/AMAZON_TAG\s*=\s*'([^']+)'/))[1];
const DOMAIN = siteTs.match(/amazonDomain:\s*'([^']+)'/)[1].replace(/^www\.amazon\./, '');
const dist = path.join(root, 'dist');
let fixed = 0, files = 0; const cross = [];
function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.html')) fixFile(p);
  }
}
function fixFile(f) {
  const h = fs.readFileSync(f, 'utf8');
  let changed = false;
  const out = h.replace(/<a\b([^>]*?)href="(https?:\/\/(?:www\.)?amazon\.([a-z.]+?)\/[^"]*)"([^>]*)>/g, (all, pre, url, dom, post) => {
    if (dom !== DOMAIN) { cross.push(f.replace(dist, '') + ' -> ' + url); return all; }
    let u = url, attrs = pre + post;
    let touched = false;
    if (!/[?&](amp;)?tag=/.test(u)) { u += (u.includes('?') ? '&amp;' : '?') + 'tag=' + TAG; touched = true; }
    // Always mark affiliate links rel=sponsored, even when the tag was already present.
    if (/rel="[^"]*"/.test(attrs)) {
      if (!/\b(sponsored|nofollow)\b/.test(attrs)) { pre = pre.replace(/rel="/, 'rel="sponsored '); post = post.replace(/rel="/, 'rel="sponsored '); touched = true; }
    } else { post += ' rel="sponsored nofollow noopener"'; touched = true; }
    if (!touched) return all;
    changed = true; fixed++;
    return '<a' + pre + 'href="' + u + '"' + post + '>';
  });
  if (changed) { fs.writeFileSync(f, out); files++; }
}
walk(dist);
console.log('[tag-amazon] tag=' + TAG + ' domain=' + DOMAIN + ' fixed ' + fixed + ' links in ' + files + ' files');
if (cross.length) { console.error('[tag-amazon] Cross-country Amazon links:\n' + cross.join('\n')); process.exit(1); }
