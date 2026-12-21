const emailButton = document.querySelector('#email-reveal');
if (emailButton) {
  emailButton.hidden = false;
  emailButton.addEventListener('click', () => {
    const user = ['cjn', '119'].join('.');
    const host = ['gmail', 'com'].join('.');
    const address = `${user}@${host}`;
    const link = document.createElement('a');
    link.href = `mailto:${address}`;
    link.textContent = address;
    link.setAttribute('aria-label', `Email ${address}`);
    emailButton.replaceWith(link);
    link.focus();
  }, { once: true });
}

const filters = document.querySelector('.filters');
if (filters) {
  const buttons = [...filters.querySelectorAll('button')];
  const entries = [...document.querySelectorAll('#cases [data-topic]')];
  const status = document.querySelector('#result-count');
  const fragment = (button) => button.dataset.filter.toLowerCase().replaceAll(' ', '-');

  function select(button) {
    buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    let count = 0;
    for (const entry of entries) {
      entry.hidden = !!button.dataset.filter && entry.dataset.topic !== button.dataset.filter;
      if (!entry.hidden) count++;
    }
    status.textContent = button.dataset.filter
      ? `${count} case studies in ${button.dataset.filter}`
      : `Showing all ${count} case studies`;
  }

  function restoreFilter() {
    select(buttons.find(item => fragment(item) === location.hash.slice(1)) ?? buttons[0]);
  }
  buttons.forEach(button => button.addEventListener('click', () => {
    select(button);
    const url = location.href.split('#')[0];
    history.replaceState(null, '', button.dataset.filter ? url + '#' + fragment(button) : url);
  }));
  restoreFilter();
  window.addEventListener('hashchange', restoreFilter);
  filters.hidden = false;
}

const contents = document.querySelector('.toc details');
if (contents) {
  const items = [...contents.querySelectorAll('a')].map(link => ({
    link, heading: document.getElementById(decodeURIComponent(link.hash.slice(1))),
  })).filter(item => item.heading);
  const compact = matchMedia('(max-width: 850px)');
  const adapt = () => { contents.open = !compact.matches; };
  adapt();
  compact.addEventListener('change', adapt);
  contents.addEventListener('click', event => {
    if (compact.matches && event.target.closest('a')) contents.open = false;
  });
  let current;
  let pending = false;
  function highlight() {
    pending = false;
    const threshold = Math.min(160, innerHeight * .23);
    const active = items.findLast(item => item.heading.getBoundingClientRect().top <= threshold) ?? items[0];
    if (!active || active === current) return;
    current?.link.removeAttribute('aria-current');
    current = active;
    current.link.setAttribute('aria-current', 'location');
    const box = contents.parentElement;
    const y = active.link.getBoundingClientRect().top - box.getBoundingClientRect().top;
    if (y < 0 || y + active.link.offsetHeight > box.clientHeight) {
      box.scrollTop += y - box.clientHeight / 2;
    }
  }
  function queueHighlight() {
    if (!pending) requestAnimationFrame(highlight);
    pending = true;
  }
  window.addEventListener('scroll', queueHighlight, { passive: true });
  window.addEventListener('resize', queueHighlight);
  new ResizeObserver(queueHighlight).observe(document.querySelector('article'));
  highlight();
}

// Keep diagrams fully visible by default on small screens. The expanded view can be panned.
for (const diagram of document.querySelectorAll('.mermaid-diagram, .diagram-figure')) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'zoom-diagram';
  button.textContent = 'Enlarge diagram';
  button.setAttribute('aria-expanded', 'false');
  button.addEventListener('click', () => {
    const zoomed = diagram.classList.toggle('enlarged');
    button.textContent = zoomed ? 'Fit diagram to screen' : 'Enlarge diagram';
    button.setAttribute('aria-expanded', String(zoomed));
    diagram.scrollLeft = 0;
  });
  if (diagram.matches('.diagram-figure')) diagram.append(button);
  else diagram.after(button);
}
