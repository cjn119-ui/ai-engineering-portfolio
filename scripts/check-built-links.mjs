import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve('_site');
const base = '/ai-engineering-portfolio/';
const htmlFiles = [];
async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const target = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(target);
    else if (entry.name.endsWith('.html')) htmlFiles.push(target);
  }
}
await walk(root);
const documents = new Map();
for (const file of htmlFiles) documents.set(file, await readFile(file, 'utf8'));
const errors = [];
const attrs = /\b(?:href|src)\s*=\s*(["'])(.*?)\1/gi;
for (const [sourceFile, html] of documents) {
  attrs.lastIndex = 0;
  let match;
  while ((match = attrs.exec(html))) {
    const raw = match[2].replaceAll('&amp;', '&').trim();
    if (!raw || /^(?:[a-z][a-z\d+.-]*:|\/\/|data:|javascript:|mailto:|tel:)/i.test(raw)) continue;
    const url = new URL(raw, `https://local.invalid${pathToUrl(sourceFile)}`);
    let pathname = decodeURIComponent(url.pathname);
    if (pathname.startsWith(base)) pathname = pathname.slice(base.length);
    else if (pathname.startsWith('/')) pathname = pathname.slice(1);
    let destination = path.resolve(root, pathname);
    if (!destination.startsWith(root + path.sep) && destination !== root) {
      errors.push(`${path.relative(root, sourceFile)}: URL escapes site output: ${raw}`);
      continue;
    }
    try {
      const info = await stat(destination);
      if (info.isDirectory()) destination = path.join(destination, 'index.html');
      else if (path.extname(destination) === '') destination = path.join(destination, 'index.html');
      const destHtml = documents.get(destination);
      if (!destHtml && !(await stat(destination).then(() => true).catch(() => false))) {
        errors.push(`${path.relative(root, sourceFile)}: missing target ${raw}`);
        continue;
      }
      if (url.hash && destHtml) {
        const id = decodeURIComponent(url.hash.slice(1));
        const escaped = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        if (!new RegExp(`\\bid=["']${escaped}["']`).test(destHtml) && !new RegExp(`<a[^>]+name=["']${escaped}["']`).test(destHtml)) {
          errors.push(`${path.relative(root, sourceFile)}: missing fragment #${id} on ${raw}`);
        }
      }
    } catch {
      errors.push(`${path.relative(root, sourceFile)}: missing target ${raw}`);
    }
  }
}
if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else console.log(`Checked ${htmlFiles.length} HTML documents; all internal links and assets resolve.`);

function pathToUrl(file) {
  return `/${path.relative(root, file).split(path.sep).join('/')}`;
}
