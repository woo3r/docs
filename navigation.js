/* Lets the "On this page" heading collapse the page outline.
 */
(() => {
  const bound = new WeakSet();
  let collapsed = false;

  function enhanceTableOfContents() {
    const nav = document.querySelector('#table-of-contents nav');
    const button = nav?.querySelector('h2 button');
    const list = nav?.querySelector('#table-of-contents-content');
    if (!button || !list) return;

    const update = () => {
      const expanded = String(!collapsed);
      if (button.getAttribute('aria-expanded') !== expanded) {
        button.setAttribute('aria-expanded', expanded);
        button.setAttribute('aria-controls', list.id);
        // Mintlify's original button scrolls to the top; ours toggles the list.
        button.removeAttribute('aria-describedby');
        button.title = collapsed ? 'Expand page outline' : 'Collapse page outline';
        nav.dataset.cureCollapsed = String(collapsed);
      }
    };
    update();

    if (bound.has(button)) return;
    bound.add(button);
    button.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      collapsed = !collapsed;
      update();
    }, {capture: true});
  }

  function start() {
    enhanceTableOfContents();
    // Reconnect the toggle after Mintlify replaces navigation during SPA visits.
    new MutationObserver(enhanceTableOfContents).observe(document.body, {
      childList: true,
      subtree: true,
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, {once: true});
  } else {
    start();
  }
})();
