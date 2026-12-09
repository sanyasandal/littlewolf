// HubSpot embedded form (embed-passthrough, dynamic-features row 16): the live portal/form/region
// come from the authored widget link (?region=…&portal=…&form=…).
export default async function decorate(widget) {
  const target = widget.querySelector('.hubspot-form-target');
  const { region, portal, form } = widget.dataset;
  if (!target || !portal || !form) return;
  target.id = `hs-${form}`;
  await new Promise((resolve, reject) => {
    if (window.hbspt) { resolve(); return; }
    const s = document.createElement('script');
    s.src = 'https://js.hsforms.net/forms/embed/v2.js';
    s.onload = resolve;
    s.onerror = reject;
    document.head.append(s);
  });
  window.hbspt.forms.create({
    region, portalId: portal, formId: form, target: `#${target.id}`,
  });
}
