/*
 * Little Wolf featured rows — the source theme's "featured products" band: an illustration
 * on the right (60 %), the title and a circle "Shop now" on the left; the whole row is one
 * link (card-as-link: the authored link's href is read, the row is wrapped, the inner anchor
 * is unwrapped — EW6).
 * Authoring: one row per feature — cell 1 the image, cell 2 the title paragraph + the link.
 */

function el(tag, className, ...children) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.append(...children);
  return node;
}

function setAspect(row, img) {
  // mobile: the image box keeps the image's own aspect ratio (theme: (100vw - 30px) × h/w)
  const w = Number(img.getAttribute('width'));
  const h = Number(img.getAttribute('height'));
  const apply = (rw, rh) => row.style.setProperty('--ratio', (rh / rw).toFixed(5));
  if (w && h) apply(w, h);
  else if (img.complete && img.naturalWidth) apply(img.naturalWidth, img.naturalHeight);
  else img.addEventListener('load', () => apply(img.naturalWidth, img.naturalHeight), { once: true });
}

export default function decorate(block) {
  [...block.querySelectorAll(':scope > div')].forEach((row) => {
    if (row.classList.contains('feature')) return;
    const cells = [...row.children];
    const media = cells.find((c) => c.querySelector('picture, img'));
    const copy = cells.find((c) => c !== media);
    row.className = 'feature';
    if (media) {
      media.className = 'feature-image';
      const img = media.querySelector('img');
      if (img) setAspect(row, img);
    }
    if (!copy) return;
    copy.className = 'feature-copy';

    const link = copy.querySelector('a[href]');
    const linkP = link && link.closest('p');
    const title = [...copy.children].find((c) => c !== linkP && c.textContent.trim());
    const titleBox = el('div', 'feature-title');
    const buttonBox = el('div', 'feature-button');
    if (title) titleBox.append(title);
    // merch variant: any further paragraph (the price) sits between title and button
    const extra = [...copy.children].filter((c) => c !== linkP && c.textContent.trim());
    const priceBox = extra.length ? el('div', 'feature-price', ...extra) : null;
    if (linkP) buttonBox.append(linkP);
    copy.prepend(...[titleBox, priceBox, buttonBox].filter(Boolean));

    if (link) {
      // as on the source: the illustration and the copy are two links to the same page
      const href = link.getAttribute('href');
      const label = title ? title.textContent.trim() : '';
      if (media) {
        const imageLink = el('a', 'feature-image-link');
        imageLink.href = href;
        if (label) imageLink.setAttribute('aria-label', label);
        media.before(imageLink);
        imageLink.append(media);
      }
      const rowLink = el('a', 'feature-link');
      rowLink.href = href;
      if (label) rowLink.setAttribute('aria-label', label);
      copy.before(rowLink);
      rowLink.append(copy);
      const circle = el('span', 'circle');
      circle.append(...link.childNodes);
      link.replaceWith(circle);
    }
  });
}
