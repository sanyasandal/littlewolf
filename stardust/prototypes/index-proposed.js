// Little Wolf home prototype — slideshow (autoplay 5 s, slide 1200 ms, Slick pauseOnHover/Focus)
// and the Google map (zoom 15, cloud mapId, geocoded marker). Chrome behaviour: shared.js.

const slideshow = document.querySelector('.slideshow');
if (slideshow) {
  const track = slideshow.querySelector('.track');
  const dots = [...slideshow.querySelectorAll('.dots button')];
  const count = dots.length;
  let index = 0;
  let timer;
  const go = (i) => {
    index = (i + count) % count;
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((d, n) => d.setAttribute('aria-selected', String(n === index)));
  };
  const restart = () => {
    clearInterval(timer);
    // Slick defaults: pauseOnHover + pauseOnFocus
    timer = setInterval(() => {
      if (slideshow.matches(':hover') || slideshow.contains(document.activeElement)) return;
      go(index + 1);
    }, 5000);
  };
  slideshow.querySelector('.prev').addEventListener('click', () => { go(index - 1); restart(); });
  slideshow.querySelector('.next').addEventListener('click', () => { go(index + 1); restart(); });
  dots.forEach((d, n) => d.addEventListener('click', () => { go(n); restart(); }));
  restart();
}

const mapEl = document.querySelector('.map-container');
if (mapEl) {
  const { apiKey, mapId, address, zoom } = mapEl.dataset;
  window.lwInitMap = () => {
    const { google } = window;
    new google.maps.Geocoder().geocode({ address }, (results, status) => {
      if (status !== 'OK' || !results[0]) return;
      const center = results[0].geometry.location;
      const map = new google.maps.Map(mapEl, {
        zoom: Number(zoom),
        center,
        draggable: true,
        clickableIcons: false,
        scrollwheel: false,
        disableDoubleClickZoom: true,
        disableDefaultUI: true,
        zoomControl: true,
        mapId,
      });
      // eslint-disable-next-line no-new
      new google.maps.Marker({ map, position: center });
    });
  };
  const s = document.createElement('script');
  s.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&callback=lwInitMap`;
  s.async = true;
  document.head.append(s);
}
