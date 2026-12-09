// Article share circles (Facebook, Twitter) for the current page — the theme's .share row.
export default function decorate(widget) {
  const url = encodeURIComponent(window.location.href.split('#')[0]);
  const title = encodeURIComponent(document.querySelector('main h1')?.textContent.trim() || document.title);
  const fb = widget.querySelector('.facebook');
  const tw = widget.querySelector('.twitter');
  if (fb) fb.href = `https://www.facebook.com/sharer.php?u=${url}`;
  if (tw) tw.href = `https://twitter.com/share?text=${title}&url=${url}`;
}
