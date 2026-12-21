// Rendering can change the position of every section below a diagram.
async function renderDiagrams() {
  const fragment = location.hash;
  const controller = new AbortController();
  const cancel = () => controller.abort();
  for (const type of ['pointerdown', 'wheel', 'touchstart', 'keydown', 'pagehide']) {
    window.addEventListener(type, cancel, { signal: controller.signal, passive: true, once: true });
  }
  if (window.mermaid) {
    mermaid.initialize({
      startOnLoad: false,
      theme: 'base',
      themeVariables: {
        primaryColor: '#ffffff',
        primaryTextColor: '#0b1d18',
        primaryBorderColor: '#386957',
        lineColor: '#345246',
        secondaryColor: '#edf5f0',
        secondaryBorderColor: '#00644b',
        tertiaryColor: '#f3f3ef',
        fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
        fontSize: '14px',
      },
      flowchart: { htmlLabels: false },
    });
  }
  for (const [i, block] of document.querySelectorAll('.mermaid-block').entries()) {
    const node = block.querySelector('.mermaid-diagram');
    const source = block.querySelector('.diagram-source pre code').textContent;
    try {
      const { svg, bindFunctions } = await mermaid.render('portfolio-diagram-' + (i + 1), source);
      node.innerHTML = svg;
      bindFunctions?.(node);
    } catch {
      node.textContent = 'Diagram preview unavailable. Expand the source below.';
      block.querySelector('.zoom-diagram')?.remove();
    }
  }
  await document.fonts.ready;
  if (fragment && location.hash === fragment && !controller.signal.aborted) {
    const target = document.getElementById(fragment.slice(1));
    if (target?.matches('h2, h3, h4, footer')) target.scrollIntoView();
  }
  controller.abort();
}

renderDiagrams();
