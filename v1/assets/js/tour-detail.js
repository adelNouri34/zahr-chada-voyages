/* Zahr Chada — fiche tour : comportements repris de la fiche tour de Lfen
   (onglets de sections tl-detail-tabs.js, accordéon du programme, galerie « lightboxed », carte des étapes Leaflet,
   bouton de partage, formulaire de demande, barre fixe mobile). */
(function () {
  'use strict';
  const fr = () => document.documentElement.classList.contains('fr');

  /* ---------- Onglets de sections (construits depuis [data-tl-tab-en]) ---------- */
  const nav = document.querySelector('[data-tl-dtabs]');
  const sections = [...document.querySelectorAll('[data-tl-tab-en]')];
  if (nav && sections.length) {
    const inner = nav.querySelector('.tl-dtabs__inner');
    sections.forEach((s, i) => {
      if (!s.id) s.id = 'sec-' + i;
      const a = document.createElement('a');
      a.className = 'tl-dtabs__link';
      a.href = '#' + s.id;
      a.setAttribute('role', 'listitem');
      a.innerHTML = `<span class="en">${s.dataset.tlTabEn}</span><span class="fr">${s.dataset.tlTabFr}</span>`;
      inner.appendChild(a);
    });
    nav.hidden = false;
    // Un seul menu à la fois : quand la barre d'onglets se fixe en haut, le menu principal se retire
    const sentinel = document.createElement('div');
    sentinel.setAttribute('aria-hidden', 'true');
    nav.before(sentinel);
    const stick = () => document.body.classList.toggle('dtabs-stuck', sentinel.getBoundingClientRect().top < 14);
    addEventListener('scroll', stick, { passive: true });
    addEventListener('resize', stick);
    stick();
    const links = [...inner.children];
    const onScroll = () => {
      let cur = 0;
      sections.forEach((s, i) => { if (s.getBoundingClientRect().top < 200) cur = i; });
      links.forEach((l, i) => l.classList.toggle('is-active', i === cur));
      const act = links[cur];
      if (act && (act.offsetLeft < inner.scrollLeft || act.offsetLeft + act.offsetWidth > inner.scrollLeft + inner.clientWidth)) {
        inner.scrollTo({ left: act.offsetLeft - 16, behavior: 'smooth' });
      }
    };
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Accordéon du programme ---------- */
  document.querySelectorAll('.clean-accordion-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const panel = document.getElementById(btn.dataset.targetPanel);
      const open = !panel.classList.contains('show');
      panel.classList.toggle('show', open);
      btn.classList.toggle('collapsed', !open);
      btn.setAttribute('aria-expanded', open);
      btn.closest('.program-card').classList.toggle('is-open', open);
    });
  });
  const allBtn = document.querySelector('[data-days-toggle]');
  if (allBtn) allBtn.addEventListener('click', () => {
    const btns = [...document.querySelectorAll('.clean-accordion-toggle')];
    const openAll = btns.some(b => b.getAttribute('aria-expanded') !== 'true');
    btns.forEach(b => { if ((b.getAttribute('aria-expanded') === 'true') !== openAll) b.click(); });
    allBtn.querySelector('.en').textContent = openAll ? 'Collapse all' : 'Expand all';
    allBtn.querySelector('.fr').textContent = openAll ? 'Tout replier' : 'Tout déplier';
  });

  /* ---------- Galerie : visionneuse ---------- */
  const photos = JSON.parse(document.getElementById('tour-photos')?.textContent || '[]');
  if (photos.length) {
    const lb = document.createElement('div');
    lb.className = 'zc-lightbox';
    lb.setAttribute('role', 'dialog');
    lb.innerHTML = '<img alt=""><button class="lb-prev" aria-label="Previous">‹</button><button class="lb-next" aria-label="Next">›</button><button class="lb-close" aria-label="Close">✕</button><div class="lb-count"></div>';
    document.body.appendChild(lb);
    let idx = 0;
    const img = lb.querySelector('img');
    const show = i => { idx = (i + photos.length) % photos.length; img.src = photos[idx]; lb.querySelector('.lb-count').textContent = (idx + 1) + ' / ' + photos.length; };
    const open = i => { show(i); lb.classList.add('open'); document.body.style.overflow = 'hidden'; };
    const close = () => { lb.classList.remove('open'); document.body.style.overflow = ''; };
    lb.querySelector('.lb-prev').onclick = () => show(idx - 1);
    lb.querySelector('.lb-next').onclick = () => show(idx + 1);
    lb.querySelector('.lb-close').onclick = close;
    lb.addEventListener('click', e => { if (e.target === lb) close(); });
    addEventListener('keydown', e => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
    });
    document.querySelectorAll('.clean-gallery img.lightboxed').forEach((el, i) => el.addEventListener('click', () => open(i)));
    document.querySelectorAll('.clean-gallery__all,.clean-gallery__more').forEach(b => b.addEventListener('click', () => open(b.classList.contains('clean-gallery__more') ? 4 : 0)));
  }

  /* ---------- Carte de l'itinéraire (Leaflet chargé au premier clic, comme sur Lfen) ---------- */
  const mapBtn = document.getElementById('timToggleBtn');
  const waypoints = JSON.parse(document.getElementById('tour-waypoints')?.textContent || '[]');
  if (mapBtn) {
    let map = null;
    const wrap = document.getElementById('timMapWrap');
    const loadLeaflet = () => new Promise((res, rej) => {
      if (window.L) return res();
      const css = document.createElement('link');
      css.rel = 'stylesheet';
      css.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(css);
      const s = document.createElement('script');
      s.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      s.onload = res; s.onerror = rej;
      document.head.appendChild(s);
    });
    mapBtn.addEventListener('click', async () => {
      const open = wrap.style.display === 'none';
      wrap.style.display = open ? '' : 'none';
      mapBtn.setAttribute('aria-expanded', open);
      mapBtn.querySelectorAll('.tim-toggle-label').forEach(l => { l.textContent = open ? l.dataset.labelHide : l.dataset.labelShow; });
      if (!open || map) return;
      try { await loadLeaflet(); } catch (e) { return; }
      map = L.map('timMap', { scrollWheelZoom: false });
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, attribution: '&copy; OpenStreetMap' }).addTo(map);
      const pts = waypoints.map(w => [w.lat, w.lng]);
      L.polyline(pts, { color: '#0A4F5C', weight: 3, dashArray: '6 8' }).addTo(map);
      waypoints.forEach(w => {
        L.marker([w.lat, w.lng], { icon: L.divIcon({ className: '', html: `<div class="tim-marker${w.departure ? ' tim-marker--departure' : ''}">${w.day}</div>`, iconSize: [30, 30], iconAnchor: [15, 15] }) })
          .addTo(map).bindPopup(`<b>${w.city}</b>`);
      });
      map.fitBounds(pts, { padding: [40, 40] });
    });
  }

  /* ---------- Partager ---------- */
  document.querySelectorAll('.share-btn').forEach(b => b.addEventListener('click', async () => {
    const data = { title: document.title, url: location.href };
    try {
      if (navigator.share) { await navigator.share(data); return; }
      await navigator.clipboard.writeText(location.href);
      b.classList.add('is-copied');
      setTimeout(() => b.classList.remove('is-copied'), 1800);
    } catch (e) {}
  }));

  /* ---------- Formulaire de demande (démo) ---------- */
  const form = document.querySelector('.inquiry-form');
  if (form) form.addEventListener('submit', e => {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    form.style.display = 'none';
    document.querySelector('.inquiry-ok').style.display = 'block';
  });

  /* ---------- Barre mobile : « Réserver » amène au formulaire ---------- */
  const cta = document.querySelector('.pkg-mobile-bar__cta');
  if (cta) cta.addEventListener('click', () => {
    document.getElementById('book')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => document.querySelector('.inquiry-form input')?.focus({ preventScroll: true }), 600);
  });
  void fr;
})();
