/*
 * Shared accordion builder (FAQ band, product tabs) — the theme's <details> accordions as a
 * keyboard-operable disclosure. The authored title node is MOVED into the header (EW1/EW7: never
 * hosted in <summary>/<button>); the answer nodes move into the panel.
 */

let uid = 0;

function el(tag, className, ...children) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.append(...children);
  return node;
}

/**
 * Turns a row (title cell, body cell) into an accordion item, in place.
 * @param {Element} row the block row
 * @param {Element} titleCell cell holding the authored title
 * @param {Element} bodyCell cell holding the authored answer
 * @param {{icon?: string}} opts optional leading icon name
 */
// eslint-disable-next-line import/prefer-default-export
export function buildAccordionItem(row, titleCell, bodyCell, opts = {}) {
  uid += 1;
  const panelId = `accordion-panel-${uid}`;
  const header = el('div', 'accordion-header');
  header.setAttribute('role', 'button');
  header.setAttribute('tabindex', '0');
  header.setAttribute('aria-expanded', 'false');
  header.setAttribute('aria-controls', panelId);
  if (opts.icon) header.append(el('span', `icon icon-${opts.icon}`));
  const title = el('div', 'accordion-title');
  title.append(...titleCell.childNodes);
  // the theme marks the plus glyph as an <h3> too (role parity)
  const plus = el('h3', 'accordion-plus', '+');
  plus.setAttribute('aria-hidden', 'true');
  header.append(title, plus);
  const panel = el('div', 'accordion-panel');
  panel.id = panelId;
  panel.hidden = true;
  if (bodyCell) panel.append(...bodyCell.childNodes);
  row.className = 'accordion-item';
  row.textContent = '';
  row.append(header, panel);
  const toggle = () => {
    const open = header.getAttribute('aria-expanded') !== 'true';
    header.setAttribute('aria-expanded', String(open));
    panel.hidden = !open;
    row.classList.toggle('open', open);
  };
  header.addEventListener('click', toggle);
  header.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle();
    }
  });
  return row;
}
