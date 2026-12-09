/*
 * Little Wolf map — the source theme's map section: a Google map (Maps JS, the site's cloud
 * map style, zoom 15, a marker on the geocoded address) behind a translucent info card.
 * Authoring: one cell with the card — heading, address lines, and the directions link
 * (https://maps.google.com?daddr=<address>); the map centres on that daddr address.
 */

const API_KEY = 'AIzaSyBKEx8zeO0So20g-cbaGjA9SSW4Z6nPAIQ';
const MAP_ID = '1814adab743a69f2';
const ZOOM = 15;

let mapsApi;
function loadMapsApi() {
  if (!mapsApi) {
    mapsApi = new Promise((resolve, reject) => {
      const cb = `lwMaps${Date.now()}`;
      window[cb] = () => resolve(window.google);
      const s = document.createElement('script');
      s.src = `https://maps.googleapis.com/maps/api/js?key=${API_KEY}&callback=${cb}`;
      s.async = true;
      s.onerror = reject;
      document.head.append(s);
    });
  }
  return mapsApi;
}

async function renderMap(container, address) {
  const google = await loadMapsApi();
  new google.maps.Geocoder().geocode({ address }, (results, status) => {
    if (status !== 'OK' || !results[0]) {
      container.classList.add('error');
      return;
    }
    const center = results[0].geometry.location;
    const map = new google.maps.Map(container, {
      zoom: ZOOM,
      center,
      draggable: true,
      clickableIcons: false,
      scrollwheel: false,
      disableDoubleClickZoom: true,
      disableDefaultUI: true,
      zoomControl: true,
      mapId: MAP_ID,
    });
    // eslint-disable-next-line no-new
    new google.maps.Marker({ map, position: center });
  });
}

export default function decorate(block) {
  if (block.querySelector('.map-canvas')) return;
  const card = block.querySelector(':scope > div > div');
  if (!card) return;
  card.className = 'info';
  const directions = card.querySelector('a[href*="daddr="]');
  if (directions) directions.setAttribute('target', '_blank');
  let address = '';
  try {
    address = new URL(directions.href).searchParams.get('daddr') || '';
  } catch { /* no directions link */ }

  const container = document.createElement('div');
  container.className = 'map-canvas';
  block.prepend(container);
  block.append(card);
  block.querySelectorAll(':scope > div:not(.map-canvas):empty').forEach((d) => d.remove());
  block.querySelectorAll(':scope > div:not(.map-canvas, .info)').forEach((d) => {
    if (!d.textContent.trim()) d.remove();
  });

  if (address) renderMap(container, address).catch(() => container.classList.add('error'));
}
