/*
 * Little Wolf product cards — the theme's collection grid tile (collections, the product page's
 * "You may also like" rail). The product art carries its own typography, so the title, price and
 * vendor stay in the DOM for assistive tech and search but are hidden like the theme's
 * without-title / without-price / without-vendor grid.
 * Authoring: one row per product — cell 1 the image, cell 2 the product link (its text is the
 * product title) and optionally the price, cell 3 an optional badge (New, Sold Out).
 * Card-as-link (EW6): the link's href wraps the card, the inner anchor is unwrapped.
 * Variant `paged`: 24 cards per page with the theme's pagination row (the source paginates
 * /collections/all and /collections/shop server-side; ?page=N keeps the same addresses).
 */

const PAGE_SIZE = 24;

function paginate(block) {
  const cards = [...block.querySelectorAll(':scope > .card')];
  const pages = Math.ceil(cards.length / PAGE_SIZE);
  if (pages < 2) return;
  const nav = document.createElement('div');
  nav.className = 'pagination';
  const current = Math.min(pages, Math.max(1, Number(new URLSearchParams(window.location.search).get('page')) || 1));
  cards.forEach((c, i) => { c.hidden = Math.floor(i / PAGE_SIZE) + 1 !== current; });
  const item = (cls, text, n) => {
    const span = document.createElement('span');
    span.className = cls;
    if (n) {
      const a = document.createElement('a');
      a.href = `?page=${n}`;
      a.textContent = text;
      span.append(a);
    } else span.textContent = text;
    return span;
  };
  if (current > 1) nav.append(item('prev', '←', current - 1), ' ');
  for (let n = 1; n <= pages; n += 1) {
    nav.append(n === current ? item('page current', `${n}`) : item('page', `${n}`, n), ' ');
  }
  if (current < pages) nav.append(item('next', '→', current + 1));
  block.after(nav);
}

function el(tag, className, ...children) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.append(...children);
  return node;
}

export default function decorate(block) {
  [...block.querySelectorAll(':scope > div')].forEach((row) => {
    if (row.querySelector(':scope > a.product-card')) return;
    const cells = [...row.children];
    const media = cells.find((c) => c.querySelector('picture, img'));
    const copy = cells.find((c) => c !== media && c.querySelector('a[href]'));
    const badge = cells.find((c) => c !== media && c !== copy && c.textContent.trim());
    const link = copy && copy.querySelector('a[href]');
    const card = el('a', 'product-card');
    if (link) {
      card.href = link.getAttribute('href');
      const label = el('span', 'title');
      label.append(...link.childNodes);
      link.replaceWith(label);
    }
    if (media) {
      media.className = 'card-image';
      card.append(media);
    }
    if (badge) {
      badge.className = 'card-tag';
      card.append(badge);
    }
    if (copy) {
      copy.className = 'card-info';
      card.append(copy);
    }
    row.className = 'card';
    row.textContent = '';
    row.append(card);
  });
  if (block.classList.contains('paged')) paginate(block);
}
