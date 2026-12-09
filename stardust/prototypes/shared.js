// Little Wolf shared chrome behaviour (gated on the home archetype) — lifted from the theme JS:
// header .scrolled past the top banner and .solid 50px later; side-nav push drawer (body.browsing).
const header = document.querySelector('.header');
const banner = header.querySelector('.top-banner');
const onScroll = () => {
  const y = window.scrollY;
  const offset = banner.offsetHeight;
  header.classList.toggle('scrolled', y > offset);
  header.classList.toggle('solid', y > offset + 50);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

const sideNav = document.querySelector('.side-nav');
document.querySelectorAll('.menu-toggle').forEach((a) => a.addEventListener('click', (e) => {
  e.preventDefault();
  document.body.classList.add('browsing');
}));
sideNav.querySelector('.close').addEventListener('click', (e) => {
  e.preventDefault();
  document.body.classList.remove('browsing');
});

