import { buildAccordionItem } from '../../scripts/accordion.js';

/*
 * Little Wolf product detail — the theme's product template: image left, buy box right
 * (delivery countdown, title, price, option pills, Add to cart, description, collapsible tabs).
 * Authoring, one row each:
 *   image · title (h1) · Price | price · Compare at | price (optional) ·
 *   <Option name> | list of values — when it is the only option, each value is a link to the
 *   variant's Shopify cart-add URL followed by its price ("8oz – $20.00"); with several options
 *   the values are plain text and a "Variants | list" row links each combination
 *   ("S / Blue – $43.00") · Subscription | list of purchase options ("One time purchase", then
 *   each plan link with its saving,
 *   e.g. "Subscribe & Save 5% – 5%", nested list = delivery frequencies) + a manage link ·
 *   Availability | Unavailable (optional) · Description | rich text ·
 *   Delivery | countdown sentence prefix · any other "Tab | content" row becomes a collapsible tab
 *   (its title carries its icon, e.g. ":leaf: Farm Info").
 * Commerce stays on Shopify (interim tier, dynamic-features rows 1–2): Add to cart opens the
 * selected variant's cart permalink.
 * @ew-exempt row keys "Price", "Compare at", "Variants", "Subscription", "Availability",
 *   "Description", "Delivery" are labels for authors, not page copy
 */

// next roast-and-ship cut-off: Tuesday 00:00 in the shop's time zone (America/New_York), derived
// from the live delivery-timer readouts (owner D4 confirms the schedule)
const SHIP_WEEKDAY = 2; // Tuesday
const SHOP_TZ = 'America/New_York';

function el(tag, className, ...children) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.append(...children);
  return node;
}

function tzOffsetMinutes(date) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: SHOP_TZ,
    hourCycle: 'h23',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).formatToParts(date).reduce((o, p) => ({ ...o, [p.type]: Number(p.value) }), {});
  const asUtc = Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute);
  return Math.round((asUtc - date.getTime()) / 60000);
}

function nextShip(now) {
  const local = new Date(now.getTime() + tzOffsetMinutes(now) * 60000);
  let days = (SHIP_WEEKDAY - local.getUTCDay() + 7) % 7;
  if (days === 0) days = 7;
  const target = Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate() + days);
  return new Date(target - tzOffsetMinutes(new Date(target)) * 60000);
}

function countdownText(now = new Date()) {
  let s = Math.max(0, Math.floor((nextShip(now) - now) / 1000));
  const d = Math.floor(s / 86400);
  s -= d * 86400;
  const h = Math.floor(s / 3600);
  s -= h * 3600;
  const m = Math.floor(s / 60);
  return { days: `${d} Day(s),`, rest: ` ${h} hours, ${m} minutes`, seconds: `, ${s - m * 60} seconds` };
}

function keyOf(row) {
  const cells = [...row.children];
  if (cells.length < 2) return null;
  return cells[0].textContent.trim().toLowerCase();
}

export default function decorate(block) {
  if (block.querySelector(':scope > .item')) return;
  const rows = [...block.querySelectorAll(':scope > div')];
  const left = el('div', 'left');
  const right = el('div', 'right');
  const timer = el('div', 'delivery-timer');
  const titleRow = el('div', 'row title-row');
  const priceRow = el('div', 'row price-row');
  const variantRow = el('div', 'row variant-row');
  const buyRow = el('div', 'row buy-row');
  const tabs = el('div', 'tabs accordion');
  let priceNode;
  let unavailable;
  let plans;
  const options = [];
  const variants = [];
  const axes = [];
  const hiddenVariants = el('div', 'variant-index');

  rows.forEach((row) => {
    const cells = [...row.children];
    const key = keyOf(row);
    if (row.querySelector('picture, img') && !key) {
      const media = cells.find((c) => c.querySelector('picture, img'));
      const pictures = [...media.querySelectorAll('picture, img:not(picture img)')];
      if (pictures.length > 1) {
        // gallery: the authored pictures are the thumbnails; the main frame shows the selected one
        const thumbs = el('div', 'thumbnails');
        const frame = el('div', 'frame');
        pictures.forEach((pic, i) => {
          // as on the source, each thumbnail links to its full-size image
          const t = el('a', `thumb${i === 0 ? ' selected' : ''}`);
          const img = pic.tagName === 'IMG' ? pic : pic.querySelector('img');
          t.href = img ? img.getAttribute('src') : '';
          t.setAttribute('aria-label', img && img.alt ? img.alt : `Image ${i + 1}`);
          t.append(pic);
          thumbs.append(t);
        });
        const show = (i) => {
          const pic = thumbs.children[i].querySelector('picture, img');
          frame.textContent = '';
          frame.append(pic.cloneNode(true));
          [...thumbs.children].forEach((t, n) => t.classList.toggle('selected', n === i));
        };
        [...thumbs.children].forEach((t, i) => t.addEventListener('click', (e) => {
          e.preventDefault();
          show(i);
        }));
        media.textContent = '';
        media.className = 'product-image gallery';
        media.append(thumbs, frame);
        show(0);
      } else {
        media.className = 'product-image';
      }
      left.append(media);
    } else if (row.querySelector('h1') && !key) {
      titleRow.append(...cells[0].childNodes);
    } else if (key === 'price') {
      priceNode = el('h2', 'price');
      const money = el('span', 'money');
      money.append(...cells[1].childNodes);
      priceNode.append(money);
      priceRow.append(priceNode);
    } else if (key === 'compare at') {
      const compare = el('h2', 'price striped');
      compare.append(...cells[1].childNodes);
      priceRow.prepend(compare);
    } else if (key === 'availability') {
      unavailable = el('span', '');
      unavailable.append(...cells[1].childNodes);
    } else if (key === 'variants') {
      cells[1].querySelectorAll('li').forEach((li) => {
        const a = li.querySelector('a[href]');
        if (!a) return;
        const priceText = el('span', 'variant-price');
        const combo = a.textContent.split('/').map((v) => v.trim());
        priceText.append(...li.childNodes);
        variants.push({
          combo, href: a.href, price: priceText.textContent.split(/[–-]\s*(?=\$)/).pop().trim(), node: priceText,
        });
      });
      hiddenVariants.append(...variants.map((v) => v.node));
    } else if (key === 'subscription') {
      [, plans] = cells;
    } else if (key === 'delivery') {
      timer.append(...cells[1].childNodes);
    } else if (key === 'description') {
      const desc = el('div', 'row description');
      desc.append(...cells[1].childNodes);
      buyRow.dataset.description = 'true';
      buyRow.append(desc);
    } else if (key && cells[1].querySelector('ul, ol')) {
      const label = el('label', 'option-label');
      label.append(...cells[0].childNodes);
      const pills = el('fieldset', 'variant-pills');
      const name = key.replace(/\W+/g, '-');
      const axis = [];
      cells[1].querySelectorAll('li').forEach((li, i) => {
        const a = li.querySelector('a[href]');
        const id = `${name}-${i}`;
        const input = el('input');
        input.type = 'radio';
        input.name = name;
        input.id = id;
        input.checked = i === 0;
        const pill = el('label');
        pill.htmlFor = id;
        if (li.querySelector('s, del')) {
          // a struck-through option is a sold-out variant
          pill.classList.add('disabled');
          li.querySelectorAll('s, del').forEach((x) => x.replaceWith(...x.childNodes));
        }
        if (a) {
          input.value = a.href;
          pill.append(...a.childNodes);
          a.remove();
          const priceText = el('span', 'variant-price');
          priceText.append(...li.childNodes);
          options.push({ input, price: priceText.textContent.replace(/^[\s–-]+/, '').trim() });
          pills.append(input, pill, priceText);
        } else {
          input.value = li.textContent.trim();
          pill.append(...li.childNodes);
          pills.append(input, pill);
        }
        axis.push(input);
      });
      axes.push(axis);
      if (!label.htmlFor && options[0]) label.htmlFor = options[0].input.id;
      variantRow.append(label, pills);
    } else if (key) {
      tabs.append(row);
      buildAccordionItem(row, cells[0], cells[1]);
      return;
    }
    row.remove();
  });

  const button = el('button', 'add-to-cart', el('span', '', 'Add to cart'));
  button.type = 'button';
  if (unavailable) {
    button.textContent = '';
    button.append(unavailable);
    button.disabled = true;
    button.classList.add('unavailable');
  }

  // purchase options (Skio): one-time + plans; a plan link carries its selling_plan id
  const purchase = [];
  let planBox;
  if (plans) {
    planBox = el('fieldset', 'plan-picker');
    const list = plans.querySelector('ul, ol');
    const manage = [...plans.querySelectorAll(':scope > p a, :scope > a')].pop();
    [...(list ? list.children : [])].forEach((li, i) => {
      const a = li.querySelector(':scope > a[href], :scope > p > a[href]');
      const freq = li.querySelector('ul, ol');
      const group = el('label', `plan-group${i === 0 ? ' selected' : ''}`);
      const radio = el('input');
      radio.type = 'radio';
      radio.name = 'purchase';
      radio.checked = i === 0;
      const name = el('span', 'plan-name');
      const saving = el('span', 'plan-saving');
      if (a) {
        name.append(...a.childNodes);
        a.remove();
      }
      if (freq) freq.remove();
      saving.append(...li.childNodes);
      if (!a) {
        name.append(...saving.childNodes);
      }
      const price = el('span', 'plan-price');
      group.append(radio, el('span', 'plan-dot'), name, price);
      const entry = {
        radio, group, price, href: a ? a.href : null, saving: saving.textContent.replace(/^[\s–-]+/, '').trim(),
      };
      if (saving.textContent.trim() && a) group.append(saving);
      if (freq) {
        const select = el('select', 'plan-frequency');
        select.setAttribute('aria-label', 'Delivery frequency');
        [...freq.querySelectorAll('li')].forEach((f) => {
          const fa = f.querySelector('a[href]');
          const opt = el('option');
          opt.textContent = f.textContent.trim();
          opt.value = fa ? fa.href : entry.href;
          select.append(opt);
        });
        entry.select = select;
        group.append(select);
      }
      purchase.push(entry);
      planBox.append(group);
    });
    if (manage) planBox.append(el('p', 'plan-manage', manage));
  }

  buyRow.prepend(button);
  if (planBox) buyRow.before(planBox);
  if (tabs.children.length) buyRow.append(tabs);
  if (hiddenVariants.children.length) buyRow.append(hiddenVariants);

  if (timer.childNodes.length) {
    const cd = el('span', 'countdown');
    const parts = countdownText();
    const days = el('span', 'days', parts.days);
    const rest = document.createTextNode(parts.rest);
    const secs = el('span', 'seconds', parts.seconds);
    cd.append(days, rest, secs);
    timer.append(' ', el('b', '', el('i', '', cd)), '.');
    setInterval(() => {
      const p = countdownText();
      days.textContent = p.days;
      rest.textContent = p.rest;
      secs.textContent = p.seconds;
    }, 1000);
    right.append(timer);
  }
  right.append(titleRow, priceRow);
  if (axes.length) right.append(variantRow);
  if (planBox) right.append(planBox);
  right.append(buyRow);

  // the selected variant: a single linked axis, or the combination of every axis
  const current = () => {
    if (variants.length) {
      const values = axes.map((axis) => (axis.find((r) => r.checked) || axis[0]).value);
      return variants.find((v) => v.combo.every((c, n) => c === values[n])) || variants[0];
    }
    const o = options.find((x) => x.input.checked) || options[0];
    return o ? { href: o.input.value, price: o.price } : null;
  };
  const money = (n) => `$${n.toFixed(2)}`;
  const amount = (t) => Number((t || '').replace(/[^0-9.]/g, ''));
  const refresh = () => {
    const v = current();
    if (!v) return;
    if (priceNode && v.price) priceNode.querySelector('.money').textContent = v.price;
    purchase.forEach((entry) => {
      const pct = /%$/.test(entry.saving) ? amount(entry.saving) : 0;
      const fixed = /^\$/.test(entry.saving) ? entry.saving : null;
      entry.price.textContent = fixed || money(amount(v.price) * (1 - pct / 100));
      entry.group.classList.toggle('selected', entry.radio.checked);
    });
  };
  [...axes.flat(), ...purchase.map((p) => p.radio)].forEach((r) => r.addEventListener('change', refresh));
  refresh();

  button.addEventListener('click', () => {
    const v = current();
    if (!v) return;
    const url = new URL(v.href);
    const plan = purchase.find((p) => p.radio.checked && p.href);
    if (plan) {
      const planUrl = new URL(plan.select ? plan.select.value : plan.href);
      const sp = planUrl.searchParams.get('selling_plan');
      if (sp) url.searchParams.set('selling_plan', sp);
    }
    window.location.href = url.href;
  });

  block.textContent = '';
  block.append(el('div', 'item', left, right));
}
