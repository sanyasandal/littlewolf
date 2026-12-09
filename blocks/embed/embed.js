/*
 * Little Wolf embed — a third-party form or app kept as-is (embed-passthrough), e.g. the careers
 * application form (HulkApps). Authoring: one cell with the embed URL as a link.
 */
export default function decorate(block) {
  const a = block.querySelector('a[href]');
  if (!a) return;
  const iframe = document.createElement('iframe');
  iframe.src = a.href;
  iframe.title = a.textContent.trim() || 'Embedded form';
  iframe.loading = 'lazy';
  iframe.setAttribute('frameborder', '0');
  block.textContent = '';
  block.append(iframe);
}
