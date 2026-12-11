/*
 * Little Wolf embed — a third-party form or app kept as-is (embed-passthrough), e.g. the careers
 * application form (HulkApps). Authoring: one cell with the embed URL as a link.
 * The frame resizes to the height the app posts ({height} messages, as on the source).
 */
export default function decorate(block) {
  const a = block.querySelector('a[href]');
  if (!a) return;
  const iframe = document.createElement('iframe');
  iframe.src = a.href;
  iframe.title = a.textContent.trim() || 'Embedded form';
  iframe.setAttribute('frameborder', '0');
  iframe.setAttribute('scrolling', 'no');
  block.textContent = '';
  block.append(iframe);
  window.addEventListener('message', (e) => {
    if (e.source !== iframe.contentWindow) return;
    let { data } = e;
    try {
      if (typeof data === 'string') data = JSON.parse(data);
    } catch { return; }
    if (data && Number(data.height) > 0) iframe.style.height = `${Number(data.height)}px`;
  });
}
