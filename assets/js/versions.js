/* Sélecteur de version (présentation au client) : onglet fixé au bord gauche, qui ouvre la même page
   dans l'autre version (version 1 = dossier v1/, version 2 = racine du site), dans la même langue.
   Pour le retirer : supprimer ce fichier et la balise <script src="…versions.js"> des pages. */
(function () {
  const inV1 = /\/v1\//.test(location.pathname);
  const page = location.pathname.split('/').pop() || 'index.html';
  let lang = 'fr';
  try { lang = localStorage.getItem('zc-lang') || document.documentElement.lang || 'fr'; } catch (e) {}
  const q = '?lang=' + encodeURIComponent(lang) + location.hash;
  const L = {
    fr: ['Version', 'Comparer les versions'],
    en: ['Version', 'Compare versions'],
    es: ['Versión', 'Comparar versiones']
  }[lang] || ['Version', 'Compare versions'];
  const v1 = (inV1 ? '' : 'v1/') + page + q.replace('lang=es', 'lang=en');
  const v2 = (inV1 ? '../' : '') + page + q;

  const css = document.createElement('style');
  css.textContent =
    '.zv{position:fixed;left:0;top:50%;transform:translateY(-50%);z-index:2147483000;display:flex;flex-direction:column;gap:4px;padding:6px 6px 6px 4px;' +
    'background:rgba(15,23,42,.82);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border-radius:0 14px 14px 0;box-shadow:0 10px 30px -10px rgba(0,0,0,.5);' +
    'font:600 12px/1 "Open Sans",system-ui,sans-serif}' +
    '.zv a{display:flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:10px;color:rgba(255,255,255,.75);text-decoration:none;transition:background .2s,color .2s}' +
    '.zv a:hover{background:rgba(255,255,255,.14);color:#fff}' +
    '.zv a[aria-current]{background:#fff;color:#0f172a}' +
    '.zv span{writing-mode:vertical-rl;transform:rotate(180deg);margin:4px auto 2px;color:rgba(255,255,255,.55);font-size:10px;letter-spacing:.12em;text-transform:uppercase}' +
    '@media (max-width:760px){.zv{top:auto;bottom:86px;transform:none;padding:5px 5px 5px 3px}.zv a{width:30px;height:30px}.zv span{display:none}}' +
    '@media print{.zv{display:none}}';
  document.head.appendChild(css);

  const nav = document.createElement('nav');
  nav.className = 'zv';
  nav.setAttribute('aria-label', L[1]);
  nav.innerHTML =
    '<span aria-hidden="true">' + L[0] + '</span>' +
    '<a href="' + v1 + '" title="' + L[0] + ' 1"' + (inV1 ? ' aria-current="page"' : '') + '>V1</a>' +
    '<a href="' + v2 + '" title="' + L[0] + ' 2"' + (inV1 ? '' : ' aria-current="page"') + '>V2</a>';
  // la langue a pu changer depuis le chargement : on la relit au clic
  nav.addEventListener('click', e => { const a = e.target.closest('a'); if (!a) return;
    let l = lang; try { l = localStorage.getItem('zc-lang') || l; } catch (err) {}
    if (l === 'es' && a.getAttribute('aria-current') === null && !inV1 && a.textContent === 'V1') l = 'en'; // la version 1 n'a pas d'espagnol
    a.href = a.getAttribute('href').replace(/lang=[a-z]+/, 'lang=' + l); });
  document.body.appendChild(nav);
})();
