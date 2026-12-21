import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Marked } from 'marked';
import { renderCatalog, renderContents, renderTable, siteFrame } from './presentation.mjs';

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
const home = await readFile(path.join(siteDir, 'index.html'), 'utf8');
const frame = siteFrame(home, basePath);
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

function createRenderer(sourcePath, headings, diagrams) {
  const headingIds = new Map();
  const renderer = {
    heading({ tokens, depth }) {
      const text = tokens.map((token) => token.text ?? token.raw ?? '').join('').replace(/<[^>]*>/g, '');
      const base = slugify(text);
      const count = headingIds.get(base) ?? 0;
      headingIds.set(base, count + 1);
      const id = count ? `${base}-${count}` : base;
      if (depth === 2) headings.push({ id, text });
      return `<h${depth} id="${attrEscape(id)}" aria-label="${attrEscape(text)}">${this.parser.parseInline(tokens)}<a class="heading-anchor" href="#${attrEscape(id)}" aria-label="Link to ${attrEscape(text)}">#</a></h${depth}>\n`;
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
      if (sourcePath === 'docs/project-index.md' && token.header[0]?.text === 'Case study') {
        if (token.rows.length !== caseFiles.length) throw new Error('The catalog needs one row per case study.');
        return renderCatalog(token.rows, href => rewriteHref(href, sourcePath), attrEscape);
      }
      return renderTable(token, tokens => this.parser.parseInline(tokens), htmlEscape);
    },
    code({ text, lang }) {
      if (lang?.trim().toLowerCase() === 'mermaid') {
        const index = diagrams.length + 1;
        diagrams.push(text);
        return `<figure class="mermaid-block"><div class="mermaid-diagram" tabindex="0" role="img" aria-label="Architecture diagram ${index}"></div><noscript><figcaption class="diagram-note">Diagram preview needs JavaScript; expand the source below.</figcaption></noscript><details class="diagram-source"><summary>View diagram source</summary><pre><code>${htmlEscape(text)}</code></pre></details></figure>\n`;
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
  const headings = [];
  const renderer = createRenderer(`docs/${item.file}`, headings, diagrams);
  const marked = new Marked({ renderer, gfm: true, breaks: false });
  let content = (await marked.parse(markdown)).replace(/^\s*<h1[^>]*>[\s\S]*?<\/h1>\s*/, '');
  const { title, description, canonical } = getHead(markdown, item.file);
  // Embedded screenshots use paths relative to their Markdown file on GitHub.
  content = content.replaceAll('src="../../site/assets/', `src="${basePath}assets/`);
  const isIndex = item.slug === 'project-index';
  const lede = content.match(/^<p>[\s\S]*?<\/p>/)?.[0] ?? '';
  content = content.slice(lede.length);
  const toc = item.kind === 'case' ? renderContents(headings, attrEscape) : '';
  const crumb = item.kind === 'case' ? item.slug.slice(0, 2) : 'Reference';
  const indexUrl = siteUrl('project-index', 'reference');
  const breadcrumb = isIndex ? '' : `<nav class="breadcrumbs" aria-label="Breadcrumb"><a href="${indexUrl}">Case studies</a><span aria-hidden="true">/</span><span aria-current="page">${crumb}</span></nav>`;
  const header = isIndex ? frame.header.replace(`href="${indexUrl}"`, `href="${indexUrl}" aria-current="page"`) : frame.header;
  const html = template
    .replace('{{PAGE_KIND}}', isIndex ? 'case-index' : item.kind)
    .replace('{{HEADER}}', header)
    .replace('{{FOOTER}}', frame.footer)
    .replace('{{LEDE}}', lede)
    .replace('{{CONTENTS}}', toc)
    .replaceAll('{{TITLE}}', attrEscape(`${title} · Christian Nuñez`))
    .replaceAll('{{DESCRIPTION}}', attrEscape(description))
    .replaceAll('{{CANONICAL}}', attrEscape(canonical))
    .replace('{{BREADCRUMB}}', breadcrumb)
    .replace('{{HEADING}}', htmlEscape(title))
    .replace('{{CONTENT}}', content)
    .replace('{{SOURCE_URL}}', `${repoBlob}docs/${item.file}`)
    .replace('{{PAGINATION}}', await paginationFor(index))
    .replace('{{MERMAID_HEAD}}', diagrams.length
      ? `<script src="${basePath}assets/vendor/mermaid.min.js" defer></script>
  <script src="${basePath}assets/diagrams.js" defer></script>` : '');
  await writeFile(path.join(outputDir, 'index.html'), html);
}

// Keep the source-authored index metadata as the single canonical set; add only Person JSON-LD.
const indexPath = path.join(outDir, 'index.html');
let indexHtml = home;
const indexUrl = publicBase;
const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Christian Nuñez',
  knowsAbout: ['AI systems', 'Workflow automation', 'Data products', 'Analytics engineering', 'Software evaluation', 'Business intelligence', 'Information retrieval', 'HR analytics'],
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
const notFound = template
  .replaceAll('{{TITLE}}', 'Page not found · Christian Nuñez')
  .replaceAll('{{DESCRIPTION}}', notFoundDescription)
  .replaceAll('{{CANONICAL}}', notFoundUrl)
  .replace('{{PAGE_KIND}}', 'not-found')
  .replace('{{HEADER}}', frame.header)
  .replace('{{FOOTER}}', frame.footer)
  .replace('{{BREADCRUMB}}', '<p class="kicker">Error 404</p>')
  .replace('{{HEADING}}', 'Page not found')
  .replace('{{LEDE}}', `<p>Try the <a href="${basePath}">portfolio homepage</a> or browse <a href="${siteUrl('project-index','reference')}">all case studies</a>.</p>`)
  .replace(/<div class="reading-layout">[\s\S]*?<\/article>/, '</article>')
  .replace(/{{(?:PAGINATION|MERMAID_HEAD)}}/g, '');
await writeFile(path.join(outDir, '404.html'), notFound);
console.log(`Built ${sources.length} Markdown pages and site assets into _site.`);
