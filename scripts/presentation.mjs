// Keep the same links and summaries on GitHub and on the filterable site.
export function renderCatalog(rows, linkFor, escape) {
  const categories = ['AI systems', 'Automation', 'Data products', 'Evaluation', 'Reliability'];
  const filters = ['All', ...categories].map((label, i) =>
    `<button type="button" data-filter="${i ? label : ''}" aria-controls="cases" aria-pressed="${i === 0}">${label}</button>`
  ).join('');
  const studies = rows.map(([name, summary, topic]) => {
    const link = name.tokens[0];
    const match = link?.text?.match(/^(\d{2}) · (.+)$/);
    if (link?.type !== 'link' || !match || !categories.includes(topic?.text)) {
      throw new Error(`Invalid project index row: ${name.text}. Check its number, link and category.`);
    }
    const [, number, title] = match;
    return `<li data-topic="${topic.text}"><a class="case-entry arrow" href="${escape(linkFor(link.href))}">
      <span class="case-number">${number}</span>
      <div><h2>${escape(title)}</h2><p>${escape(summary.text)}</p></div>
      <span class="topic">${topic.text}</span>
    </a></li>`;
  }).join('\n');
  return `<div class="filters" role="group" aria-label="Filter case studies" hidden>${filters}</div>
    <p id="result-count" class="sr-only" role="status"></p>
    <ul class="catalog" id="cases">${studies}</ul>\n`;
}

// The long skills and contribution matrices are easier to read one project at a time.
export function renderTable({header, rows}, inline, escape) {
  const labels = header.map(cell => escape(cell.text));
  if (['Skill', 'Work area'].includes(header[0].text)) {
    const projects = rows.map(([name, ...fields]) => {
      const details = fields.map((cell, i) =>
        `<div><dt>${labels[i + 1]}</dt><dd>${inline(cell.tokens)}</dd></div>`
      ).join('');
      return `<details><summary>${inline(name.tokens)}</summary><dl>${details}</dl></details>`;
    }).join('\n');
    return `<div class="reference-list">${projects}</div>\n`;
  }
  const head = header.map(cell => `<th scope="col">${inline(cell.tokens)}</th>`).join('');
  const body = rows.map(row => {
    const cells = row.map((cell, i) =>
      `<td role="cell"><span class="cell-key" aria-hidden="true">${labels[i]}</span><span>${inline(cell.tokens)}</span></td>`
    ).join('');
    return `<tr role="row">${cells}</tr>`;
  }).join('\n');
  return `<div class="table-scroll" data-columns="${labels.length}">
    <table role="table">
      <thead role="rowgroup"><tr role="row">${head}</tr></thead>
      <tbody role="rowgroup">${body}</tbody>
    </table>
  </div>\n`;
}

export function renderContents(headings, escape) {
  if (headings.length < 2) return '';
  const links = headings.map(({id, text}) =>
    `<a href="#${escape(id)}">${escape(text)}</a>`
  ).join('\n');
  return `<nav class="toc" aria-label="On this page"><details open>
    <summary>On this page</summary><div>${links}</div>
  </details></nav>`;
}

export function siteFrame(home, base) {
  const header = home.match(/<header\b[\s\S]*?<\/header>/)?.[0];
  const footer = home.match(/<footer\b[\s\S]*?<\/footer>/)?.[0];
  if (!header || !footer) throw new Error('Missing site header or footer in site/index.html');
  return {
    header: header.replace('href="#top"', `href="${base}"`)
      .replace(/href="#(work|experience)"/g, `href="${base}#$1"`),
    footer,
  };
}
