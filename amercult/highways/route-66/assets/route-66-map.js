/* Route 66 explorer. Leaflet 1.9.4 is vendored alongside this script. */
(() => {
  'use strict';
  const data = window.ROUTE66_LANDMARKS;
  const host = document.getElementById('route-map');
  const message = document.getElementById('map-message');
  if (!host || !data || !window.L) {
    if (message) message.textContent = 'The map could not load. Browse the landmark links below.';
    return;
  }
  const search = document.getElementById('landmark-search');
  const state = document.getElementById('landmark-state');
  const groups = [...document.querySelectorAll('input[name="landmark-layer"]')];
  const routeToggle = document.getElementById('route-line-toggle');
  const cards = [...document.querySelectorAll('.landmark-card')];
  const counter = document.getElementById('landmark-count');
  const empty = document.getElementById('landmark-empty');
  const reset = document.getElementById('reset-map');
  const fit = document.getElementById('fit-results');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const map = L.map(host, {scrollWheelZoom: false, minZoom: 3, maxZoom: 19,
    zoomAnimation: !reducedMotion, fadeAnimation: !reducedMotion, markerZoomAnimation: !reducedMotion});
  const config = window.ROUTE66_CONFIG;
  L.tileLayer(config.tileUrl, {maxZoom: 19, attribution: config.attribution}).on('tileerror', () => {
    message.textContent = 'Some background map tiles could not load. The route, markers, and landmark links still work.';
  }).addTo(map);
  L.control.scale({imperial: true, metric: false}).addTo(map);
  let routeLayer;
  if (window.ROUTE66_TRACE) {
    routeLayer = L.geoJSON(window.ROUTE66_TRACE, {interactive: false, style: {
      color: '#235874', weight: 3, opacity: .8
    }}).addTo(map);
  } else {
    routeToggle.checked = false;
    routeToggle.disabled = true;
    message.textContent = 'The route line could not load. Landmark markers and links are available.';
  }
  const markers = new Map();
  const features = new Map(data.features.map(f => [f.properties.poi_id, f]));
  const bounds = L.latLngBounds(data.features.map(f => [f.geometry.coordinates[1], f.geometry.coordinates[0]]));
  const labels = {attraction: 'Attraction / heritage site', lost: 'Lost landmark', relocated: 'Former location'};
  const symbols = {attraction: '●', lost: '×', relocated: '↗'};
  const element = (tag, text, className) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  };
  const popup = p => {
    const box = element('div', '', 'landmark-popup');
    box.append(element('p', labels[p.layer], 'popup-kind ' + p.layer));
    box.append(element('h3', p.name));
    box.append(element('p', p.city + ', ' + p.state, 'popup-location'));
    if (p.layer !== 'attraction') box.append(element('p', p.status + (p.loss_date ? ' · ' + p.loss_date : ' · Date not established'), 'popup-status'));
    box.append(element('p', p.summary));
    if (p.layer !== 'attraction') box.append(element('p', 'Approximate former location.', 'popup-note'));
    const link = element('a', 'View landmark details →', 'popup-detail');
    link.href = p.detail_url;
    box.append(link);
    return box;
  };
  data.features.forEach(feature => {
    const p = feature.properties;
    const marker = L.marker([feature.geometry.coordinates[1], feature.geometry.coordinates[0]], {
      title: p.name + ' — ' + p.city + ', ' + p.state,
      alt: p.name + ' (' + labels[p.layer] + ')',
      icon: L.divIcon({className: 'route-marker ' + p.layer,
        html: '<span aria-hidden="true">' + symbols[p.layer] + '</span>', iconSize: [25, 25], iconAnchor: [12, 12]}),
      riseOnHover: true
    }).bindPopup(layer => {
      const options = layer.getPopup().options;
      options.maxWidth = Math.max(160, Math.min(280, map.getSize().x - 90));
      options.maxHeight = Math.max(160, map.getSize().y - 130);
      return popup(p);
    }, {minWidth: 160, autoPanPaddingTopLeft: [12, 72], autoPanPaddingBottomRight: [12, 12]});
    marker.on('popupopen', () => {
      const url = new URL(window.location.href);
      url.hash = 'landmark=' + encodeURIComponent(p.poi_id);
      history.replaceState(null, '', url);
      cards.forEach(card => card.classList.toggle('selected', card.dataset.id === p.poi_id));
    });
    markers.set(p.poi_id, marker);
  });
  map.on('resize', () => markers.forEach(marker => {
    if (marker.isPopupOpen()) marker.getPopup().update();
  }));
  const normalize = text => text.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '');
  let visible = [];
  function applyFilters() {
    const term = normalize(search.value.trim());
    const active = new Set(groups.filter(input => input.checked).map(input => input.value));
    visible = data.features.filter(f => {
      const p = f.properties;
      return active.has(p.layer) && (!state.value || p.state === state.value) &&
        normalize([p.name, p.city, p.state, p.state_name, p.category, p.summary].join(' ')).includes(term);
    });
    const ids = new Set(visible.map(f => f.properties.poi_id));
    markers.forEach((marker, id) => {
      if (ids.has(id) && !map.hasLayer(marker)) marker.addTo(map);
      else if (!ids.has(id) && map.hasLayer(marker)) map.removeLayer(marker);
    });
    cards.forEach(card => { card.hidden = !ids.has(card.dataset.id); });
    counter.textContent = visible.length + ' of ' + data.features.length + ' places';
    empty.hidden = visible.length !== 0;
    fit.disabled = visible.length === 0;
  }
  function clearFilters() {
    search.value = '';
    state.value = '';
    groups.forEach(input => { input.checked = true; });
    applyFilters();
  }
  function showLandmark(id, ensureVisible = false) {
    const feature = features.get(id);
    if (!feature) return;
    if (ensureVisible) clearFilters();
    const marker = markers.get(id);
    map.setView(marker.getLatLng(), 14, {animate: false});
    marker.openPopup();
  }
  search.addEventListener('input', applyFilters);
  state.addEventListener('change', applyFilters);
  groups.forEach(input => input.addEventListener('change', applyFilters));
  routeToggle.addEventListener('change', () => {
    if (!routeLayer) return;
    if (routeToggle.checked) routeLayer.addTo(map); else map.removeLayer(routeLayer);
  });
  reset.addEventListener('click', () => {
    clearFilters();
    if (routeLayer) { routeToggle.checked = true; routeLayer.addTo(map); }
    map.closePopup();
    cards.forEach(card => card.classList.remove('selected'));
    const url = new URL(window.location.href); url.hash = 'explore'; history.replaceState(null, '', url);
    map.fitBounds(bounds, {padding: [24, 24], animate: false});
  });
  fit.addEventListener('click', () => {
    if (visible.length) map.fitBounds(L.latLngBounds(visible.map(f =>
      [f.geometry.coordinates[1], f.geometry.coordinates[0]])), {padding: [35, 35], maxZoom: 14, animate: false});
  });
  document.querySelectorAll('[data-show-landmark]').forEach(button => {
    button.hidden = false;
    button.addEventListener('click', () => {
      showLandmark(button.dataset.showLandmark);
      host.scrollIntoView({behavior: reducedMotion ? 'auto' : 'smooth', block: 'center'});
      const link = markers.get(button.dataset.showLandmark).getPopup().getElement().querySelector('.popup-detail');
      if (link) link.focus({preventScroll: true});
    });
  });
  const readHash = () => {
    if (location.hash.startsWith('#landmark=')) {
      const id = new URLSearchParams(location.hash.slice(1)).get('landmark');
      if (features.has(id)) {
        showLandmark(id, true);
        host.scrollIntoView({behavior: 'instant', block: 'center'});
      }
    }
  };
  window.addEventListener('hashchange', readHash);
  document.getElementById('explorer-controls').disabled = false;
  applyFilters();
  map.fitBounds(bounds, {padding: [24, 24], animate: false});
  readHash();
})();
