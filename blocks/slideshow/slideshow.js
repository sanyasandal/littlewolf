/*
 * Little Wolf slideshow — the source theme's Slick hero (3 slides, arrows, dots,
 * autoplay 5 s, slide 1200 ms, pause on hover / focus).
 * Authoring: one row per slide — cell 1 the image, cell 2 the copy (heading and/or a link).
 * A slide whose copy holds a link is clickable as a whole (stretched link).
 */

const AUTOPLAY_MS = 5000;

function el(tag, className, ...children) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.append(...children);
  return node;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .track')) return;
  const rows = [...block.querySelectorAll(':scope > div')];
  const track = el('div', 'track');

  rows.forEach((row, i) => {
    const cells = [...row.children];
    const media = cells.find((c) => c.querySelector('picture, img')) || null;
    const copy = cells.find((c) => c !== media) || el('div');
    row.className = 'slide';
    row.setAttribute('role', 'group');
    row.setAttribute('aria-roledescription', 'slide');
    row.setAttribute('aria-label', `${i + 1} of ${rows.length}`);
    if (media) media.className = 'slide-image';
    copy.className = 'slide-copy';
    if (copy.querySelector('a')) row.classList.add('linked');
    if (i === 0) {
      const img = row.querySelector('img');
      if (img) {
        img.loading = 'eager';
        img.fetchPriority = 'high';
      }
    }
    track.append(row);
  });

  const arrow = (dir, label) => {
    const b = el('button', `arrow ${dir}`, el('span', `icon icon-arrow-${dir === 'prev' ? 'left' : 'right'}`), label);
    b.type = 'button';
    b.setAttribute('aria-label', label);
    return b;
  };
  const prev = arrow('prev', 'Previous');
  const next = arrow('next', 'Next');

  // slick-dots: the Slick convention, so capture tooling resets both sides to slide 1
  const dots = el('ul', 'dots slick-dots');
  dots.setAttribute('role', 'tablist');
  const dotButtons = rows.map((_, i) => {
    const b = el('button', '', el('span', 'icon icon-dot'), `${i + 1}`);
    b.type = 'button';
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-label', `${i + 1} of ${rows.length}`);
    const li = el('li', '', b);
    li.setAttribute('role', 'presentation');
    dots.append(li);
    return b;
  });

  block.setAttribute('aria-roledescription', 'carousel');
  block.append(track, prev, next, dots);

  let index = 0;
  let timer;
  const go = (n) => {
    index = (n + rows.length) % rows.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    dotButtons.forEach((b, i) => {
      b.setAttribute('aria-selected', String(i === index));
      b.querySelector('.icon').className = `icon icon-${i === index ? 'dot-active' : 'dot'}`;
    });
    // off-screen slides are hidden from assistive tech and the tab order (as Slick does)
    rows.forEach((r, i) => {
      r.setAttribute('aria-hidden', String(i !== index));
      r.querySelectorAll('a').forEach((a) => a.setAttribute('tabindex', i === index ? '0' : '-1'));
    });
  };
  const restart = () => {
    clearInterval(timer);
    if (rows.length < 2) return;
    timer = setInterval(() => {
      if (block.matches(':hover') || block.contains(document.activeElement)) return;
      go(index + 1);
    }, AUTOPLAY_MS);
  };
  prev.addEventListener('click', () => { go(index - 1); restart(); });
  next.addEventListener('click', () => { go(index + 1); restart(); });
  dotButtons.forEach((b, i) => b.addEventListener('click', () => { go(i); restart(); }));
  go(0);
  restart();
}
