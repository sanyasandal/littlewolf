// HubSpot embedded form (embed-passthrough, dynamic-features row 16). The form renders in
// /widgets/hubspot-frame.html (HubSpot writes its form through document.write, which the page's
// Trusted Types policy blocks); the frame reports its height. Ids come from the widget link.
export default function decorate(widget) {
  const frame = widget.querySelector('.hubspot-frame');
  const { region, portal, form } = widget.dataset;
  if (!frame || !portal || !form) return;
  const q = new URLSearchParams({ region: region || 'na1', portal, form });
  frame.src = `${window.hlx.codeBasePath}/widgets/hubspot-frame.html?${q}`;
  window.addEventListener('message', (e) => {
    if (e.source !== frame.contentWindow || !e.data || !e.data.hubspotFrame) return;
    frame.style.height = `${e.data.height}px`;
  });
}
