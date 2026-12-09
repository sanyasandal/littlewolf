// Little Wolf form archetype — the wholesale inquiry form is the site's HubSpot embed
// (embed-passthrough, dynamic-features row 16): same portal, form and region as the live page.
const target = document.querySelector('.embed-form');
if (target) {
  const { region, portalId, formId } = target.dataset;
  const s = document.createElement('script');
  s.src = 'https://js.hsforms.net/forms/embed/v2.js';
  s.async = true;
  s.onload = () => window.hbspt.forms.create({ region, portalId, formId, target: `#${target.id}` });
  document.head.append(s);
}
