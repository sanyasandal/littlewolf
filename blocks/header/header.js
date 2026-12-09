import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

/*
 * Little Wolf header — template-slotted from the authored /nav document.
 * /nav sections, in order: brand (logo link) · nav links (list) · tools (sign in, search, cart)
 * · top banner (app link) · social links. Behaviour lifted from the source theme JS:
 * .scrolled past the top banner, .solid 50px later; the hamburger opens the side nav
 * (body.browsing pushes the page 400px).
 */

const INSTRUMENTATION = ['data-prose-index', 'data-image-index', 'data-block-index'];

function stripInstrumentation(root) {
  [root, ...root.querySelectorAll('*')].forEach((node) => {
    INSTRUMENTATION.forEach((attr) => node.removeAttribute(attr));
    if (node.id) node.removeAttribute('id');
  });
  return root;
}

function el(tag, className, ...children) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.append(...children);
  return node;
}

function iconSpan(name) {
  return el('span', `icon icon-${name}`);
}

/** Tool links (sign in, search, cart) keep their authored text, visually hidden. */
function decorateTool(a) {
  const href = a.getAttribute('href') || '';
  let kind = 'search';
  if (/account|login/.test(href)) kind = 'user';
  else if (/cart/.test(href)) kind = 'cart';
  a.classList.add(`${kind}-link`);
  a.setAttribute('aria-label', a.textContent.trim());
  const label = el('span', 'sr-only');
  label.append(...a.childNodes);
  a.append(iconSpan(kind), label);
  return a;
}

function closeDrawer() {
  document.body.classList.remove('browsing');
}

export default async function decorate(block) {
  const navMeta = getMetadata('nav');
  const navPath = navMeta ? new URL(navMeta, window.location).pathname : '/nav';
  const fragment = await loadFragment(navPath);
  if (!fragment) return;

  const sections = [...fragment.querySelectorAll(':scope > .section')];
  const [brandSec, linksSec, toolsSec, bannerSec, socialSec] = sections;

  // top banner (app link)
  const banner = el('div', 'top-banner');
  const bannerLink = bannerSec && bannerSec.querySelector('a');
  if (bannerLink) {
    const label = el('span', 'sr-only');
    label.append(...bannerLink.childNodes);
    bannerLink.append(label);
    banner.append(bannerLink);
  }

  // bar: menu toggle (left), tools (right), logo (center)
  const menuToggle = el('button', 'menu-toggle', iconSpan('menu'));
  menuToggle.type = 'button';
  menuToggle.setAttribute('aria-label', 'MENU');
  menuToggle.setAttribute('aria-controls', 'side-nav');
  menuToggle.setAttribute('aria-expanded', 'false');
  const left = el('div', 'left', menuToggle);

  const right = el('div', 'right');
  const toolList = toolsSec && toolsSec.querySelector('ul');
  if (toolList) {
    toolList.classList.add('tools');
    toolList.querySelectorAll(':scope > li').forEach((li) => {
      const a = li.querySelector('a');
      if (a) decorateTool(a);
    });
    right.append(toolList);
  }

  const center = el('div', 'center');
  const brandLink = brandSec && brandSec.querySelector('a');
  if (brandLink) {
    brandLink.classList.add('logo');
    const brandP = brandLink.closest('p');
    center.append(brandP || brandLink);
  }

  const bar = el('div', 'bar', left, right, center);

  // main nav
  const mainNav = el('nav', 'main-nav');
  mainNav.setAttribute('aria-label', 'Secondary');
  const linkList = linksSec && linksSec.querySelector('ul');
  if (linkList) {
    linkList.querySelectorAll(':scope > li > a, :scope > li > p > a').forEach((a) => {
      const p = a.parentElement.tagName === 'P' ? a.parentElement : null;
      if (p) p.replaceWith(a);
      const span = document.createElement('span');
      span.append(...a.childNodes);
      a.append(span);
      // the theme marks the link whose path is the current page
      if (a.pathname === window.location.pathname) a.classList.add('active');
    });
    mainNav.append(linkList);
  }

  const relative = el('div', 'relative', bar, mainNav);

  // fixed compact bar: presentational clone, hidden from assistive tech
  const fixedBar = stripInstrumentation(bar.cloneNode(true));
  fixedBar.classList.add('fixed');
  fixedBar.setAttribute('aria-hidden', 'true');
  fixedBar.querySelectorAll('a, button').forEach((c) => c.setAttribute('tabindex', '-1'));

  // side nav drawer: presentational copy of the nav links + sign in, then the social links
  const sideNav = el('nav', 'side-nav');
  sideNav.id = 'side-nav';
  sideNav.setAttribute('aria-label', 'Primary');
  const close = el('button', 'close', iconSpan('close'));
  close.type = 'button';
  close.setAttribute('aria-label', 'Close');
  const sideList = el('ul');
  if (linkList) {
    linkList.querySelectorAll(':scope > li > a').forEach((a) => {
      const copy = stripInstrumentation(a.cloneNode(true));
      copy.textContent = a.textContent;
      sideList.append(el('li', '', copy));
    });
  }
  const signIn = toolList && toolList.querySelector('.user-link');
  if (signIn) {
    const copy = el('a', '', el('span', '', signIn.getAttribute('aria-label')));
    copy.href = signIn.getAttribute('href');
    sideList.append(el('li', '', copy));
  }
  const extra = el('div', 'extra');
  const social = socialSec && socialSec.querySelector('p, ul');
  if (social) {
    social.classList.add('connect');
    social.querySelectorAll('a').forEach((a) => a.setAttribute('target', '_blank'));
    extra.append(social);
  }
  const inner = el('div', 'inner', close, el('div', 'menu', sideList), extra);
  sideNav.append(inner);

  block.textContent = '';
  block.append(banner, relative, fixedBar, sideNav);

  // drawer
  const open = () => {
    document.body.classList.add('browsing');
    menuToggle.setAttribute('aria-expanded', 'true');
  };
  block.querySelectorAll('.menu-toggle').forEach((t) => t.addEventListener('click', open));
  close.addEventListener('click', () => {
    closeDrawer();
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.focus();
  });
  window.addEventListener('keydown', (e) => {
    if (e.code === 'Escape' && document.body.classList.contains('browsing')) {
      closeDrawer();
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  });

  // scroll morph
  const onScroll = () => {
    const y = window.scrollY;
    const offset = banner.offsetHeight;
    block.classList.toggle('scrolled', y > offset);
    block.classList.toggle('solid', y > offset + 50);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}
