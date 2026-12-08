import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Marked } from 'marked';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const siteDir = path.join(root, 'site');
const docsDir = path.join(root, 'docs');
const outDir = path.join(root, '_site');
const publicBase = 'https://cjn119-ui.github.io/ai-engineering-portfolio/';
const repoBlob = 'https://github.com/cjn119-ui/ai-engineering-portfolio/blob/main/';
const basePath = '/ai-engineering-portfolio/';
const referencePages = ['skills-matrix', 'coverage-matrix', 'methodology', 'contributions', 'open-source', 'timeline', 'project-index', 'integrations'];
const casesDir = path.join(docsDir, 'case-studies');
const caseFiles = (await readdir(casesDir)).filter((f) => f.endsWith('.md')).sort();
const sources = [
  ...caseFiles.map((file) => ({ file: `case-studies/${file}`, slug: file.slice(0, -3), kind: 'case' })),
  ...referencePages.map((slug) => ({ file: `${slug}.md`, slug, kind: 'reference' })),
];
const sourceMap = new Map(sources.map((item) => [path.posix.normalize(`docs/${item.file}`), item]));
const template = await readFile(path.join(siteDir, 'templates/page.html'), 'utf8');
const siteUrl = (slug, kind) => `${basePath}${kind === 'case' ? 'case-studies' : 'docs'}/${slug}/`;
const htmlEscape = (value) => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const attrEscape = (value) => htmlEscape(value).replaceAll("'", '&#39;');
const slugify = (value) => value.toLowerCase().replace(/<[^>]*>/g, '').replace(/&amp;/g, 'and').replace(/[’']/g, '').replace(/[^\p{L}\p{N}\s-]/gu, '').trim().replace(/\s+/g, '-').replace(/-+/g, '-');

function rewriteHref(href, sourcePath) {
  if (!href || /^(?:[a-z][a-z\d+.-]*:|\/\/|#|data:|mailto:|tel:)/i.test(href)) return href;
  const m = href.match(/^([^?#]*)([?#].*)?$/);
  const requested = m[1];
  const suffix = m[2] ?? '';
  if (!requested) return `${basePath}${suffix}`;
  const resolved = path.posix.normalize(path.posix.join(path.posix.dirname(sourcePath), requested));
  if (!resolved.startsWith('docs/')) return `${repoBlob}${resolved}${suffix}`;
  const page = sourceMap.get(resolved);
  if (page) return `${siteUrl(page.slug, page.kind)}${suffix}`;
  if (resolved.endsWith('.md')) return `${repoBlob}${resolved}${suffix}`;
  return `${repoBlob}${resolved}${suffix}`;
}

function createRenderer(sourcePath, headingIds, diagrams) {
  const renderer = {
    heading({ tokens, depth }) {
      const text = tokens.map((token) => token.text ?? token.raw ?? '').join('').replace(/<[^>]*>/g, '');
      const base = slugify(text);
      const count = headingIds.get(base) ?? 0;
      headingIds.set(base, count + 1);
      const id = count ? `${base}-${count}` : base;
      return `<h${depth} id="${attrEscape(id)}">${this.parser.parseInline(tokens)}<a class="heading-anchor" href="#${attrEscape(id)}" aria-label="Link to ${attrEscape(text)}">#</a></h${depth}>\n`;
    },
    link({ href, title, text }) {
      const safeHref = rewriteHref(href, sourcePath);
      const titleAttr = title ? ` title="${attrEscape(title)}"` : '';
      return `<a href="${attrEscape(safeHref)}"${titleAttr}>${text}</a>`;
    },
    image({ href, title, text }) {
      let safeHref = rewriteHref(href, sourcePath);
      if (safeHref.startsWith(repoBlob)) safeHref = safeHref.replace(repoBlob, 'https://raw.githubusercontent.com/cjn119-ui/ai-engineering-portfolio/main/');
      return `<img src="${attrEscape(safeHref)}" alt="${attrEscape(text)}"${title ? ` title="${attrEscape(title)}"` : ''}>`;
    },
    table(token) {
      const cell = (item, tag, align) => `<${tag}${align ? ` style="text-align:${align}"` : ''}>${this.parser.parseInline(item.tokens)}</${tag}>`;
      const header = `<thead><tr>${token.header.map((item, i) => cell(item, 'th', token.align?.[i])).join('')}</tr></thead>`;
      const rows = `<tbody>${token.rows.map((row) => `<tr>${row.map((item, i) => cell(item, 'td', token.align?.[i])).join('')}</tr>`).join('')}</tbody>`;
      return `<div class="table-scroll" role="region" aria-label="Scrollable table" tabindex="0"><table>${header}${rows}</table></div>\n`;
    },
    code({ text, lang }) {
      if (lang?.trim().toLowerCase() === 'mermaid') {
        const index = diagrams.length + 1;
        diagrams.push(text);
        return `<figure class="mermaid-block"><div class="mermaid-diagram" role="img" aria-label="Architecture diagram ${index}"></div><noscript><figcaption class="diagram-note">Diagram preview needs JavaScript; expand the source below.</figcaption></noscript><details class="diagram-source"><summary>View diagram source</summary><pre><code>${htmlEscape(text)}</code></pre></details></figure>\n`;
      }
      const cls = lang ? ` class="language-${attrEscape(lang)}"` : '';
      return `<pre><code${cls}>${htmlEscape(text)}</code></pre>\n`;
    },
  };
  return renderer;
}

function getTitle(markdown, fallback) {
  return markdown.match(/^#\s+(.+)\s*$/m)?.[1]?.replace(/[*_`]/g, '').trim() ?? fallback;
}

function getDescription(markdown) {
  const noFrontMatter = markdown.replace(/^---\s*[\s\S]*?\n---\s*\n/, '');
  const withoutFirstHeading = noFrontMatter.replace(/^#\s+.*(?:\n|$)/m, '');
  const paragraphs = withoutFirstHeading.split(/\n\s*\n/).map((part) => part.trim()).filter((part) => part && !/^(?:#{1,6}\s|[-*+]\s|\d+\.\s|\||```)/.test(part));
  return (paragraphs[0] ?? getTitle(markdown, 'AI engineering portfolio')).replace(/\[([^\]]+)]\([^)]+\)/g, '$1').replace(/[*_`>#]/g, '').replace(/\s+/g, ' ').trim().slice(0, 240);
}

function getHead(markdown, sourcePath) {
  const title = getTitle(markdown, path.basename(sourcePath, '.md'));
  const description = getDescription(markdown);
  const canonical = `${publicBase}${sourcePath.startsWith('case-studies/') ? 'case-studies' : 'docs'}/${path.basename(sourcePath, '.md')}/`;
  return { title, description, canonical };
}

async function paginationFor(index) {
  if (sources[index].kind !== 'case') return '';
  const links = [];
  if (index > 0 && sources[index - 1].kind === 'case') links.push(`<a class="previous" href="${siteUrl(sources[index - 1].slug, 'case')}">← ${htmlEscape(await getTitleSource(sources[index - 1]))}</a>`);
  if (index + 1 < sources.length && sources[index + 1].kind === 'case') links.push(`<a class="next" href="${siteUrl(sources[index + 1].slug, 'case')}">${htmlEscape(await getTitleSource(sources[index + 1]))} →</a>`);
  return links.length ? `<nav class="pagination" aria-label="Case study navigation">${links.join('')}</nav>` : '';
}
const titleCache = new Map();
async function getTitleSource(item) {
  if (!titleCache.has(item.file)) titleCache.set(item.file, getTitle(await readFile(path.join(docsDir, item.file), 'utf8'), item.slug));
  return titleCache.get(item.file);
}

await rm(outDir, { recursive: true, force: true });
await cp(siteDir, outDir, { recursive: true });
await rm(path.join(outDir, 'templates'), { recursive: true, force: true });
await mkdir(path.join(outDir, 'assets/vendor'), { recursive: true });
await cp(path.join(root, 'node_modules/mermaid/dist/mermaid.min.js'), path.join(outDir, 'assets/vendor/mermaid.min.js'));

for (const [index, item] of sources.entries()) {
  const markdown = await readFile(path.join(docsDir, item.file), 'utf8');
  const outputDir = path.join(outDir, item.kind === 'case' ? 'case-studies' : 'docs', item.slug);
  await mkdir(outputDir, { recursive: true });
  const diagrams = [];
  const renderer = createRenderer(`docs/${item.file}`, new Map(), diagrams);
  const marked = new Marked({ renderer, gfm: true, breaks: false });
  const content = (await marked.parse(markdown)).replace(/^\s*<h1[^>]*>[\s\S]*?<\/h1>\s*/, '');
  const { title, description, canonical } = getHead(markdown, item.file);
  const html = template
    .replaceAll('{{TITLE}}', attrEscape(`${title} · Christian Nuñez`))
    .replaceAll('{{DESCRIPTION}}', attrEscape(description))
    .replaceAll('{{CANONICAL}}', attrEscape(canonical))
    .replace('{{BREADCRUMB}}', `<span aria-current="page">${htmlEscape(title)}</span>`)
    .replace('{{HEADING}}', htmlEscape(title))
    .replace('{{CONTENT}}', content)
    .replace('{{SOURCE_URL}}', `${repoBlob}docs/${item.file}`)
    .replace('{{PAGINATION}}', await paginationFor(index))
    .replace('{{MERMAID_HEAD}}', diagrams.length ? '<script src="/ai-engineering-portfolio/assets/vendor/mermaid.min.js" defer></script>' : '')
    .replace('{{MERMAID_BODY}}', diagrams.length ? `<script>document.addEventListener("DOMContentLoaded",async()=>{if(!window.mermaid)return;mermaid.initialize({startOnLoad:false,theme:"base",themeVariables:{primaryColor:"#ffffff",primaryTextColor:"#121210",primaryBorderColor:"#2b2b28",lineColor:"#2b2b28",secondaryColor:"#edf5f0",secondaryBorderColor:"#0f6b47",tertiaryColor:"#f3f3ef",fontFamily:"ui-monospace,SFMono-Regular,Menlo,Consolas,monospace",fontSize:"13px"},flowchart:{htmlLabels:false}});for(const [index,block] of [...document.querySelectorAll(".mermaid-block")].entries()){const node=block.querySelector(".mermaid-diagram");const source=block.querySelector(".diagram-source pre code")?.textContent??"";try{const {svg,bindFunctions}=await mermaid.render("portfolio-diagram-"+(index+1),source);node.innerHTML=svg;bindFunctions?.(node)}catch{node.textContent="Diagram preview unavailable; expand the source below."}}});</script>` : '');
  await writeFile(path.join(outputDir, 'index.html'), html);
}

// Keep the source-authored index metadata as the single canonical set; add only Person JSON-LD.
const indexPath = path.join(outDir, 'index.html');
let indexHtml = await readFile(indexPath, 'utf8');
const indexUrl = publicBase;
const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Christian Nuñez',
  jobTitle: 'Analytics engineering · workflow and AI automation',
  url: indexUrl,
  sameAs: ['https://github.com/cjn119-ui', 'https://www.linkedin.com/in/cjn119'],
};
indexHtml = indexHtml.replace('</head>', `  <script type="application/ld+json">${JSON.stringify(personJsonLd)}</script>\n</head>`);
await writeFile(indexPath, indexHtml);

const urls = [indexUrl, ...sources.map((item) => `${publicBase}${item.kind === 'case' ? 'case-studies' : 'docs'}/${item.slug}/`)];
await writeFile(path.join(outDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}\n</urlset>\n`);
await writeFile(path.join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${publicBase}sitemap.xml\n`);
const notFoundUrl = `${publicBase}404.html`;
const notFoundDescription = 'The requested page could not be found. Browse the portfolio home or project index.';
await writeFile(path.join(outDir, '404.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" type="image/png" sizes="32x32" href="/ai-engineering-portfolio/assets/favicon.png"><title>Page not found · Christian Nuñez</title><meta name="description" content="${notFoundDescription}"><link rel="canonical" href="${notFoundUrl}"><meta property="og:type" content="website"><meta property="og:title" content="Page not found · Christian Nuñez"><meta property="og:description" content="${notFoundDescription}"><meta property="og:url" content="${notFoundUrl}"><meta name="twitter:card" content="summary"><meta name="twitter:title" content="Page not found · Christian Nuñez"><meta name="twitter:description" content="${notFoundDescription}"><link rel="stylesheet" href="/ai-engineering-portfolio/assets/style.css"><link rel="stylesheet" href="/ai-engineering-portfolio/assets/article.css"></head><body><main class="article-shell"><article class="article-content"><h1>Page not found</h1><p>The page may have moved. Browse the <a href="/ai-engineering-portfolio/">portfolio home</a> or <a href="/ai-engineering-portfolio/docs/project-index/">project index</a>.</p></article></main></body></html>\n`);
console.log(`Built ${sources.length} Markdown pages and site assets into _site.`);
