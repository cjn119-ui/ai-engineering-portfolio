import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Marked } from 'marked';
import { renderCatalog, renderContents, renderTable, siteFrame } from './presentation.mjs';

const identity = text => text;
const md = new Marked();
const escape = value => value.replaceAll('&','&amp;').replaceAll('<','&lt;');
const catalog = md.lexer(`| Case study | Summary | Area |
| --- | --- | --- |
| [01 · Coordination](case-studies/01-coordination.md) | A < B | AI systems |
| [02 · Report](case-studies/02-report.md) | Analysis | Data products |`)[0];

test('catalog preserves static links and safely escapes summaries before JS runs', () => {
  const html = renderCatalog(catalog.rows, href => '/site/' + href, escape);
  assert.equal((html.match(/<li data-topic=/g) ?? []).length, 2);
  assert.match(html, /<h2>Coordination<\/h2>/);
  assert.match(html, /href="\/site\/case-studies\/02-report.md"/);
  assert.match(html, /A &lt; B/);
  assert.match(html, /aria-label="Filter case studies" hidden/);
  assert.match(html, /data-filter="Data products"/);
});

test('invalid index entries fail the build instead of disappearing from the filters', () => {
  const [link, summary] = catalog.rows[0];
  assert.throws(() => renderCatalog([[link, summary, { text: 'Other' }]], identity, escape), /Invalid project index row/);
  assert.throws(() => renderCatalog([[{ text: '', tokens: [] }, summary, { text: 'Evaluation' }]], identity, escape), /Invalid project index row/);
});

test('section links match generated headings and a single section needs no rail', () => {
  const one = [{ id: 'evidence', text: 'Evidence' }];
  assert.equal(renderContents(one, escape), '');
  const two = renderContents([...one, { id: 'evidence-1', text: 'More & less' }], escape);
  assert.match(two, /href="#evidence"/);
  assert.match(two, /href="#evidence-1">More &amp; less/);
});

test('table headers remain associated with cells in compact layouts', () => {
  const html = renderTable(catalog, tokens => md.parseInline(tokens[0].raw), escape);
  assert.match(html, /<th scope="col">Area<\/th>/);
  assert.match(html, /<span class="cell-key" aria-hidden="true">Area<\/span><span>AI systems<\/span>/);
  assert.match(html, /data-columns="3"/);
});

test('long reference tables keep the supporting links and labels', () => {
  const data = md.lexer('| Skill | Project |\n| --- | --- |\n| Analytics | [Report](report.md) |')[0];
  const html = renderTable(data, tokens => md.parseInline(tokens[0].raw), escape);
  assert.match(html, /<summary>Analytics<\/summary>/);
  assert.match(html, /<dt>Project<\/dt><dd><a href="report.md">Report<\/a>/);
});

test('subpage navigation resolves home sections while contact stays local', () => {
  const { header, footer } = siteFrame('<header><a href="#top">Home</a><a href="#experience">Experience</a><a href="#contact">Contact</a></header><footer>Footer</footer>', '/site/');
  assert.match(header, /href="\/site\/"/);
  assert.match(header, /href="\/site\/#experience"/);
  assert.match(header, /href="#contact"/);
  assert.equal(footer, '<footer>Footer</footer>');
});
