import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

/*
 * Little Wolf footer — template-slotted from the authored /footer document.
 * Section 1: one column per heading (links list · social links · newsletter heading).
 * Section 2: the bottom row (copyright · powered by).
 * The newsletter form is definition-driven and posts to the Shopify customer endpoint
 * (interim tier — stardust/first-page/dynamic-features.md row 3).
 * @ew-exempt newsletter form: placeholder "Your email" and the "join" submit carry no authored copy
 */

const NEWSLETTER_ACTION = 'https://little-wolf-coffee-roasters.myshopify.com/contact#newsletterFooter';

function el(tag, className, ...children) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.append(...children);
  return node;
}

function hidden(name, value) {
  const input = el('input');
  input.type = 'hidden';
  input.name = name;
  input.value = value;
  return input;
}

function newsletterForm() {
  const form = el('form');
  form.method = 'post';
  form.action = NEWSLETTER_ACTION;
  form.id = 'newsletterFooter';
  form.acceptCharset = 'UTF-8';
  const email = el('input');
  email.type = 'email';
  email.name = 'contact[email]';
  email.placeholder = 'Your email';
  email.required = true;
  email.setAttribute('aria-label', 'Your email');
  email.setAttribute('autocorrect', 'off');
  email.setAttribute('autocapitalize', 'off');
  const submit = el('input');
  submit.type = 'submit';
  submit.value = 'join';
  form.append(
    hidden('form_type', 'customer'),
    hidden('utf8', '✓'),
    hidden('contact[tags]', 'newsletter'),
    email,
    submit,
  );
  return form;
}

export default async function decorate(block) {
  const footerMeta = getMetadata('footer');
  const footerPath = footerMeta ? new URL(footerMeta, window.location).pathname : '/footer';
  const fragment = await loadFragment(footerPath);
  if (!fragment) return;

  const [topSec, bottomSec] = fragment.querySelectorAll(':scope > .section');

  const top = el('div', 'top');
  if (topSec) {
    const wrapper = topSec.querySelector('.default-content-wrapper') || topSec;
    let col;
    [...wrapper.children].forEach((child) => {
      if (/^H[1-6]$/.test(child.tagName) || !col) {
        col = el('div', 'col');
        top.append(col);
      }
      col.append(child);
    });
    top.querySelectorAll('.col').forEach((c) => {
      const social = c.querySelector('p a .icon') && c.querySelector('p');
      if (social) {
        c.classList.add('center');
        social.classList.add('connect');
        social.querySelectorAll('a').forEach((a) => a.setAttribute('target', '_blank'));
      }
    });
    const last = top.lastElementChild;
    if (last && !last.querySelector('ul, .connect')) last.append(newsletterForm());
  }

  const bottom = el('div', 'bottom');
  if (bottomSec) {
    const wrapper = bottomSec.querySelector('.default-content-wrapper') || bottomSec;
    const [leftP, rightP] = wrapper.children;
    if (leftP) bottom.append(el('div', 'left', leftP));
    if (rightP) {
      rightP.querySelectorAll('a').forEach((a) => {
        a.setAttribute('target', '_blank');
        a.setAttribute('rel', 'nofollow');
      });
      bottom.append(el('div', 'right', rightP));
    }
  }

  block.textContent = '';
  block.append(top, bottom);
}
