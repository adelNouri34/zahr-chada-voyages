/* Zahr Chada Voyages — shared layout, EN/FR switch and interactions.
   Every page loads this file. Bilingual text is written inline in each page:
   <span class="en">…</span><span class="fr">…</span>  (CSS hides the inactive language).
   Content (texts, logo, photos, videos) belongs to Zahr Chada Voyages and is served from the agency's media server. */
(function () {
  'use strict';

  /* ---------- Language ---------- */
  const root = document.documentElement;
  function getLang() {
    const q = new URLSearchParams(location.search).get('lang');
    if (q === 'fr' || q === 'en') return q;
    try { const s = localStorage.getItem('zc-lang'); if (s === 'fr' || s === 'en') return s; } catch (e) {}
    return (navigator.language || 'en').toLowerCase().startsWith('fr') ? 'fr' : 'en';
  }
  let lang = getLang();
  root.classList.toggle('fr', lang === 'fr');
  root.lang = lang;

  /* ---------- Colour mode: "classic" (cream, default) or "fresh" (white + turquoise) ---------- */
  let mode = 'classic';
  try { if (localStorage.getItem('zc-theme') === 'fresh') mode = 'fresh'; } catch (e) {}
  root.classList.toggle('fresh', mode === 'fresh');

  const T = (en, fr) => `<span class="en">${en}</span><span class="fr">${fr}</span>`;

  /* ---------- Shared data ---------- */
  const MEDIA = '../assets/media';
  const WA = 'https://wa.me/212642443620';
  const IG = 'https://www.instagram.com/zahr_chada/';
  const FB = 'https://facebook.com/people/ZAHR-CHADA/61587691662890/';

  const SERVICES = [
    ['transfers', 'Arrivals &amp; Transfers', 'Accueil &amp; Transferts', 'Airport welcome, private transportation', 'Accueil aéroport, transport privé'],
    ['accommodation', 'Accommodation', 'Hébergement', 'Hotels, riads, desert camps, eco-lodges', 'Hôtels, riads, camps du désert, écolodges'],
    ['experiences', 'Food &amp; Experiences', 'Gastronomie &amp; Expériences', 'Local food, guided excursions, activities', 'Cuisine locale, excursions guidées, activités'],
    ['circuits', 'Circuits &amp; Stays', 'Circuits &amp; Séjours', 'Group stays, tailor-made circuits', 'Séjours de groupe, circuits sur mesure'],
    ['groups', 'Groups &amp; Seminars', 'Groupes &amp; Séminaires', 'Companies, associations, schools', 'Entreprises, associations, écoles'],
    ['flights', 'Flight Tickets', 'Billets d’avion', 'Domestic &amp; international flights', 'Vols nationaux &amp; internationaux'],
    ['visa', 'Visa Assistance', 'Assistance Visa', 'File, appointment, follow-up', 'Dossier, rendez-vous, suivi'],
  ];

  const icon = {
    user: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg>',
    ig: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    fb: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M14 8h3V4h-3c-2.8 0-4 1.8-4 4.4V11H7v4h3v7h4v-7h3l1-4h-4V8.6c0-.4.3-.6.6-.6z"/></svg>',
    wa: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.4 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.6-.1 1.1z"/></svg>',
  };

  /* ---------- Header (same form as version 2: logo | centred menu | language + account) ---------- */
  const page = document.body.dataset.page || '';
  const cur = p => (p === page ? ' aria-current="page"' : '');
  const LANGS = ['en', 'fr'];
  const LANG_NAMES = { en: 'English', fr: 'Français' };
  const globe = '<svg class="hz-ls-globe" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.7"/><path d="M3.5 12h17M12 3.5c2.2 2.4 3.5 5.3 3.5 8.5s-1.3 6.1-3.5 8.5M12 3.5C9.8 5.9 8.5 8.8 8.5 12s1.3 6.1 3.5 8.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
  const localeHTML = variant => `
          <div class="hz-ls hz-ls--${variant}">
            <button type="button" class="hz-ls-trigger" aria-haspopup="dialog" aria-expanded="false" aria-label="Language / Langue">
              ${globe}<span class="hz-ls-current"></span>${variant === 'pill' ? '<svg class="hz-ls-chev" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m6 9 6 6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' : ''}
            </button>
            <div class="hz-ls-backdrop" hidden></div>
            <div class="hz-ls-panel" role="dialog" aria-label="Language / Langue" hidden>
              <div class="hz-ls-head"><strong>${T('Language', 'Langue')}</strong><button type="button" class="hz-ls-close" aria-label="Close / Fermer"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button></div>
              <ul class="hz-ls-list">
                ${LANGS.map(l => `<li><button type="button" class="hz-ls-opt" data-lang="${l}" lang="${l}"><span class="hz-ls-badge">${l.toUpperCase()}</span><span class="hz-ls-name">${LANG_NAMES[l]}</span><svg class="hz-ls-check" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m5 12 5 5L20 7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button></li>`).join('')}
              </ul>
            </div>
          </div>`;

  const SUB = [...SERVICES.map(s => [`services.html#${s[0]}`, T(s[1], s[2])]), ['umrah.html', T('Umrah &amp; Hajj', 'Omra &amp; Hajj')]];
  const NAV = [
    ['tours.html', 'tours', T('Journeys', 'Voyages')],
    ['agencies.html', 'agencies', T('For Agencies', 'Pour les agences')],
    ['blog.html', 'blog', 'Blog'],
    ['about.html', 'about', T('About', 'À propos')],
    ['contact.html', 'contact', 'Contact'],
  ];

  const headerHTML = `
  <header class="hz-header" id="hzHeader">
    <div class="hz-wrap hz-hd-bar">
      <a class="hz-brand" href="index.html" aria-label="Zahr Chada – Your travel partner in Morocco"><img class="hz-logo-w" src="${MEDIA}/assets/site/img/logo-blanc.svg" alt=""><img class="hz-logo-c" src="${MEDIA}/assets/site/img/logo-teal.svg" alt="Zahr Chada – Your travel partner in Morocco"></a>

      <nav class="hz-hd-nav" aria-label="Menu">
        <div class="hz-hd-item">
          <a href="services.html" class="hz-hd-link${page === 'services' ? ' is-active' : ''}"${cur('services')}>Services<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M5 7.5L10 12.5L15 7.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
          <div class="hz-hd-sub">
            ${SUB.map(s => `<a href="${s[0]}" class="hz-hd-sublink">${s[1]}</a>`).join('')}
          </div>
        </div>
        ${NAV.map(n => `<div class="hz-hd-item"><a href="${n[0]}" class="hz-hd-link${page === n[1] ? ' is-active' : ''}"${cur(n[1])}>${n[2]}</a></div>`).join('')}
      </nav>

      <div class="hz-hd-actions">
        ${localeHTML('pill')}
        <a href="#login" class="hz-hd-login" data-account="login">${T('Log in', 'Se connecter')}</a>
        <a href="#register" class="hz-hd-cta" data-account="register">${T('Sign up', 'S’inscrire')}</a>
      </div>

      <div class="hz-hd-mobile">
        ${localeHTML('icon')}
        <a href="#login" class="hz-hd-icon" data-account="login" aria-label="Log in / Se connecter">${icon.user}</a>
      </div>

      <button type="button" class="hz-burger" aria-label="Menu" aria-controls="hzDrawer" aria-expanded="false"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg></button>
    </div>

    <div class="hz-drawer" id="hzDrawer" hidden>
      <div class="hz-drawer-panel">
        <div class="hz-drawer-head">
          <span>Menu</span>
          <button type="button" class="hz-drawer-close" aria-label="Close / Fermer"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button>
        </div>
        <nav class="hz-drawer-nav" aria-label="Menu">
          <div>
            <a href="services.html"${cur('services')}>Services</a>
            <div class="hz-drawer-sub">${SUB.map(s => `<a href="${s[0]}">${s[1]}</a>`).join('')}</div>
          </div>
          ${NAV.map(n => `<div><a href="${n[0]}"${cur(n[1])}>${n[2]}</a></div>`).join('')}
        </nav>
        <div class="hz-drawer-foot">
          <div class="hz-drawer-account">
            <a href="#login" data-account="login" class="hz-hd-login">${T('Log in', 'Se connecter')}</a>
            <a href="#register" data-account="register" class="hz-hd-cta">${T('Sign up', 'S’inscrire')}</a>
          </div>
          <div class="hz-social">
            <a href="${WA}" class="soc-wa" aria-label="WhatsApp" target="_blank" rel="noopener">${icon.wa}</a>
            <a href="${FB}" class="soc-fb" aria-label="Facebook" target="_blank" rel="noopener">${icon.fb}</a>
            <a href="${IG}" class="soc-ig" aria-label="Instagram" target="_blank" rel="noopener">${icon.ig}</a>
          </div>
        </div>
      </div>
    </div>
  </header>`;

  /* ---------- Footer ---------- */
  const footerHTML = `
  <footer><div class="wrap">
    <div class="foot-top">
      <div>
        <img src="${MEDIA}/assets/site/img/logo-blanc.svg" alt="Zahr Chada – Your travel partner in Morocco" class="foot-logo">
        <p class="foot-promise">${T('Clear organization. <em>Warm hospitality.</em> Smooth delivery — every time.', 'Une organisation claire. <em>Une hospitalité chaleureuse.</em> Une exécution fluide — à chaque fois.')}</p>
      </div>
      <div class="foot-cta">
        <a href="contact.html#form" class="btn btn-clay">${T('Request a proposal', 'Demander une proposition')}</a>
        <a href="${WA}" class="btn foot-wa">${icon.wa} WhatsApp</a>
      </div>
    </div>
    <div class="grid">
      <div>
        <p style="max-width:36ch;margin-top:0">${T('Based in Marrakech, we design and coordinate travel experiences across Morocco for groups, families, couples and agencies who need a trusted partner on the ground.', 'Basés à Marrakech, nous concevons et coordonnons des expériences de voyage à travers le Maroc pour les groupes, les familles, les couples et les agences qui ont besoin d’un partenaire de confiance sur le terrain.')}</p>
        <p class="foot-addr">Lotissement Arset Bata N°36, Bureau N°46<br>Gueliz, Marrakech, ${T('Morocco', 'Maroc')}</p>
        <div class="foot-social"><a href="${IG}" aria-label="Instagram">${icon.ig}</a><a href="${FB}" aria-label="Facebook">${icon.fb}</a><a href="${WA}" aria-label="WhatsApp">${icon.wa}</a></div>
      </div>
      <div><h4>Services</h4><ul>
        ${SERVICES.map(s => `<li><a href="services.html#${s[0]}">${T(s[1], s[2])}</a></li>`).join('')}
        <li><a href="umrah.html">${T('Umrah &amp; Hajj', 'Omra &amp; Hajj')}</a></li></ul></div>
      <div><h4>${T('Journeys', 'Voyages')}</h4><ul>
        <li><a href="tours.html">${T('All destinations', 'Toutes les destinations')}</a></li>
        <li><a href="tour-sahara.html">${T('Marrakech to M’Hamid Sahara Experience', 'Expérience Sahara de Marrakech à M’Hamid')}</a></li>
        <li><a href="tour-dakhla.html">${T('Marrakech + Dakhla Escape', 'Évasion Marrakech + Dakhla')}</a></li>
        <li><a href="tour-grand-tour.html">${T('Grand Tour of Morocco', 'Grand Tour du Maroc')}</a></li>
        <li><a href="agencies.html">${T('For agencies', 'Pour les agences')}</a></li>
        <li><a href="blog.html">Blog</a></li></ul></div>
      <div class="foot-card"><h4>${T('Get our offers', 'Recevez nos offres')}</h4>
        <p>${T('New departures and travel ideas, once a month.', 'Nouveaux départs et idées de voyage, une fois par mois.')}</p>
        <form class="foot-news" onsubmit="event.preventDefault();this.innerHTML='<p style=\\'color:#fff\\'>✓</p>'"><input type="email" required placeholder="Email" aria-label="Email"><button type="submit" aria-label="OK">→</button></form>
        <ul style="margin-top:18px">
          <li><a href="tel:+212642443620">+212 6 42 44 36 20</a></li>
          <li><a href="tel:+212524434903">+212 5 24 43 49 03</a></li>
          <li><a href="mailto:contact@zahrchada.com">contact@zahrchada.com</a></li></ul></div>
    </div>
    <div class="foot-word" aria-hidden="true">ZAHR CHADA</div>
    <div class="bottom">
      <span>© 2026 Zahr Chada Voyages · Gueliz, Marrakech</span>
      <span><a href="about.html">${T('About', 'À propos')}</a> · <a href="legal.html">${T('Legal notice', 'Mentions légales')}</a> · <a href="credits.html">${T('Photo credits', 'Crédits photos')}</a></span>
    </div>
  </div></footer>
  <a class="wa" href="${WA}" aria-label="WhatsApp">${icon.wa.replace(/18/g, '24')}</a>`;

  /* ---------- Shared blocks (data-include="…") ---------- */
  const PICKS = [
    ['Transfers', 'Transfers', 'Transferts'],
    ['Accommodation', 'Accommodation', 'Hébergement'],
    ['Experiences', 'Experiences', 'Expériences'],
    ['Circuits', 'Circuits', 'Circuits'],
    ['Groups', 'Groups', 'Groupes'],
    ['Flights', 'Flights', 'Vols'],
    ['Visa', 'Visa', 'Visa'],
    ['Umrah', 'Umrah', 'Omra'],
    ['International', 'International', 'International'],
    ['Agency', 'Agency', 'Agence'],
    ['Other', 'Other', 'Autre'],
  ];
  const formHTML = `
  <form class="quote" id="form" novalidate>
    <h3>${T('Which service are you interested in?', 'Quel service vous intéresse ?')}</h3>
    <div class="pick">
      ${PICKS.map(p => `<label><input type="checkbox" name="svc" value="${p[0]}"><span>${T(p[1], p[2])}</span></label>`).join('')}
    </div>
    <div class="fields">
      <div class="field"><label for="f-name">${T('Full name *', 'Nom complet *')}</label><input id="f-name" name="name" required autocomplete="name"></div>
      <div class="field"><label for="f-phone">${T('Phone / WhatsApp *', 'Téléphone / WhatsApp *')}</label><input id="f-phone" name="phone" type="tel" required autocomplete="tel"></div>
      <div class="field"><label for="f-mail">Email</label><input id="f-mail" name="email" type="email" autocomplete="email"></div>
      <div class="field"><label for="f-pax">${T('Travelers', 'Voyageurs')}</label><input id="f-pax" name="pax" type="number" min="1"></div>
      <div class="field"><label for="f-dest">${T('Destination or experience', 'Destination ou expérience')}</label><input id="f-dest" name="dest"></div>
      <div class="field"><label for="f-date">${T('Preferred date', 'Date souhaitée')}</label><input id="f-date" name="date" type="date"></div>
      <div class="field full"><label for="f-msg">${T('Your project (travelers, budget, expectations…)', 'Votre projet (voyageurs, budget, attentes…)')}</label><textarea id="f-msg" name="msg"></textarea></div>
    </div>
    <div class="form-foot">
      <small>${T('Your request goes straight to our team — an advisor replies quickly.', 'Votre demande arrive directement à notre équipe — un conseiller vous répond rapidement.')}</small>
      <button class="btn btn-clay" type="submit">${T('Send my request', 'Envoyer ma demande')}</button>
    </div>
    <div class="form-ok" id="formOk">${T('Thank you! An advisor will contact you very soon.', 'Merci ! Un conseiller vous contacte très rapidement.')}</div>
  </form>`;

  const contactSectionHTML = `
  <section class="contact" id="contact"><div class="wrap">
    <div class="reveal">
      <span class="eyebrow">Contact</span>
      <h2>${T('Let’s talk about <em>your project.</em>', 'Parlons de <em>votre projet.</em>')}</h2>
      <p class="lead">${T('Tell us about your travelers, your dates and your budget. An advisor replies quickly with a personalized proposal, with no commitment.', 'Parlez-nous de vos voyageurs, de vos dates et de votre budget. Un conseiller vous répond rapidement avec une proposition personnalisée, sans engagement.')}</p>
      <div class="c-items">
        <a class="c-item" href="${WA}"><span class="ic">${icon.wa}</span><div><small>WhatsApp</small><span>+212 6 42 44 36 20</span></div></a>
        <a class="c-item" href="tel:+212524434903"><span class="ic">☎</span><div><small>${T('Office', 'Bureau')}</small><span>+212 5 24 43 49 03</span></div></a>
        <a class="c-item" href="mailto:contact@zahrchada.com"><span class="ic">✉</span><div><small>Email</small><span>contact@zahrchada.com</span></div></a>
        <div class="c-item"><span class="ic">⌂</span><div><small>${T('Agency', 'Agence')}</small><span>Lotissement Arset Bata N°36, Bureau N°46, Gueliz, Marrakech, ${T('Morocco', 'Maroc')}</span></div></div>
      </div>
      <div class="foot-social" style="margin-top:24px"><a href="${IG}" aria-label="Instagram">${icon.ig}</a><a href="${FB}" aria-label="Facebook">${icon.fb}</a></div>
    </div>
    <div class="reveal">${formHTML}</div>
  </div></section>`;

  const post = (img, alt) => `<a class="reel" href="${IG}"><img loading="lazy" src="${MEDIA}/assets/site/img/insta/${img}" alt="${alt}"></a>`;
  const instagramHTML = `
  <section class="instagram"><div class="wrap">
    <div class="section-head reveal">
      <div>
        <span class="eyebrow">@zahr_chada</span>
        <h2>${T('Our latest departures <em>in pictures.</em>', 'Nos derniers départs <em>en images.</em>')}</h2>
      </div>
      <a href="${IG}" class="btn btn-line">${icon.ig} ${T('Follow on Instagram', 'Suivre sur Instagram')}</a>
    </div>
    <div class="reels reveal">
      ${post('post-1.webp', 'Instagram post: Grand Tour of Morocco')}
      ${post('post-2.webp', 'Instagram post: Casablanca and Rabat')}
      <a class="reel" href="${IG}"><video muted loop playsinline preload="none" data-src="${MEDIA}/assets/site/video/grand-tour.mp4" poster="${MEDIA}/assets/site/video/grand-tour-poster.webp"></video><b class="rtag">Reel</b></a>
      ${post('post-4.webp', 'Instagram post: from the Atlas to the Sahara')}
      ${post('post-6.webp', 'Instagram post: experiences in Dakhla')}
    </div>
  </div></section>`;

  const ctaHTML = `
  <section class="cta-video">
    ${page === 'home' ? '<video muted loop playsinline preload="none" data-src="https://videos.pexels.com/video-files/39890022/17014402_1280_720_30fps.mp4" poster="https://images.unsplash.com/photo-1770970389629-86cac3ef3e12?auto=format&fit=crop&w=1600&q=70" aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"></video>' : '<img src="${MEDIA}/assets/site/img/dunes-merzouga.webp" alt="Dunes of Merzouga at sunset" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">'}
    <div class="wrap reveal">
      <h2>${T('Morocco becomes more than a destination. <em>It becomes a story.</em>', 'Le Maroc devient plus qu’une destination. <em>Il devient une histoire.</em>')}</h2>
      <div class="acts">
        <a href="contact.html#form" class="btn btn-clay">${T('Request a proposal', 'Demander une proposition')}</a>
        <a href="${WA}" class="btn btn-line">${icon.wa} +212 6 42 44 36 20</a>
      </div>
    </div>
  </section>`;

  const BLOCKS = { form: formHTML, contact: contactSectionHTML, instagram: instagramHTML, cta: ctaHTML };

  /* ---------- Mount ---------- */
  document.body.insertAdjacentHTML('afterbegin', headerHTML);
  document.body.insertAdjacentHTML('beforeend', footerHTML);

  /* Colour mode switch: floating, outside the navigation bar */
  document.body.insertAdjacentHTML('beforeend', `
  <div class="mode-float">
    <button type="button" class="mode" aria-label="Colour mode" title="Colour mode"><i class="sw sw-a"></i><i class="sw sw-b"></i></button>
    <span class="mode-tip">${T('Colour mode', 'Mode couleur')}</span>
  </div>`);

  /* Customer account window (demo): Log in / Sign up tabs, like the customer page of the booking system */
  document.body.insertAdjacentHTML('beforeend', `
  <div class="acc-modal" id="accModal" role="dialog" aria-modal="true" aria-labelledby="accTitle" hidden>
    <div class="acc-box">
      <button type="button" class="acc-close" aria-label="Close">✕</button>
      <img src="${MEDIA}/assets/site/img/logo-teal.svg" alt="Zahr Chada" class="acc-logo">
      <div class="acc-tabs" role="tablist">
        <button type="button" role="tab" data-acc-tab="login">${T('Log in', 'Se connecter')}</button>
        <button type="button" role="tab" data-acc-tab="register">${T('Sign up', 'S’inscrire')}</button>
      </div>
      <form class="acc-form" data-acc-panel="login" novalidate>
        <h3 id="accTitle">${T('Welcome back', 'Bon retour parmi nous')}</h3>
        <div class="field"><label for="acc-l-mail">Email</label><input id="acc-l-mail" type="email" required autocomplete="email"></div>
        <div class="field"><label for="acc-l-pass">${T('Password', 'Mot de passe')}</label><input id="acc-l-pass" type="password" required autocomplete="current-password"></div>
        <a href="#" class="acc-forgot">${T('Forgot your password?', 'Mot de passe oublié ?')}</a>
        <button class="btn btn-clay" type="submit">${T('Log in', 'Se connecter')}</button>
        <p class="acc-switch">${T('No account yet?', 'Pas encore de compte ?')} <a href="#register" data-acc-tab="register">${T('Sign up', 'S’inscrire')}</a></p>
      </form>
      <form class="acc-form" data-acc-panel="register" novalidate hidden>
        <h3>${T('Create your account', 'Créez votre compte')}</h3>
        <div class="acc-row">
          <div class="field"><label for="acc-r-first">${T('First name', 'Prénom')}</label><input id="acc-r-first" required autocomplete="given-name"></div>
          <div class="field"><label for="acc-r-last">${T('Last name', 'Nom')}</label><input id="acc-r-last" required autocomplete="family-name"></div>
        </div>
        <div class="field"><label for="acc-r-mail">Email</label><input id="acc-r-mail" type="email" required autocomplete="email"></div>
        <div class="field"><label for="acc-r-phone">${T('Phone', 'Téléphone')}</label><input id="acc-r-phone" type="tel" autocomplete="tel"></div>
        <div class="field"><label for="acc-r-pass">${T('Password', 'Mot de passe')}</label><input id="acc-r-pass" type="password" required autocomplete="new-password"></div>
        <button class="btn btn-clay" type="submit">${T('Create my account', 'Créer mon compte')}</button>
        <p class="acc-switch">${T('Already have an account?', 'Déjà un compte ?')} <a href="#login" data-acc-tab="login">${T('Log in', 'Se connecter')}</a></p>
      </form>
      <p class="acc-ok" hidden>${T('Demo only: customer accounts will be connected to the booking system.', 'Démo : les comptes clients seront reliés au système de réservation.')}</p>
    </div>
  </div>`);
  document.querySelectorAll('[data-include]').forEach(el => {
    const html = BLOCKS[el.dataset.include];
    if (html) el.outerHTML = html;
  });

  /* ---------- Language switch ---------- */
  function setLang(l) {
    lang = l;
    root.classList.toggle('fr', l === 'fr');
    root.lang = l;
    document.querySelectorAll('[data-lang]').forEach(b => { b.classList.toggle('is-on', b.dataset.lang === l); b.setAttribute('aria-current', b.dataset.lang === l ? 'true' : 'false'); });
    document.querySelectorAll('.hz-ls-current').forEach(c => { c.textContent = l.toUpperCase(); });
    const t = document.querySelector('title');
    if (t) {
      if (!t.dataset.en) t.dataset.en = t.textContent;
      t.textContent = l === 'fr' && t.dataset.fr ? t.dataset.fr : t.dataset.en;
    }
    document.querySelectorAll('[data-ph-en]').forEach(i => { i.placeholder = l === 'fr' ? i.dataset.phFr : i.dataset.phEn; });
    try { localStorage.setItem('zc-lang', l); } catch (e) {}
  }
  document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
  setLang(lang);

  /* ---------- Colour mode switch ---------- */
  const modeBtn = document.querySelector('.mode');
  function setMode(m) {
    mode = m;
    root.classList.toggle('fresh', m === 'fresh');
    modeBtn.setAttribute('aria-pressed', m === 'fresh');
    try { localStorage.setItem('zc-theme', m); } catch (e) {}
  }
  modeBtn.addEventListener('click', () => setMode(mode === 'fresh' ? 'classic' : 'fresh'));
  setMode(mode);

  /* ---------- Customer account window ---------- */
  const acc = document.getElementById('accModal');
  function accTab(t) {
    acc.querySelectorAll('.acc-tabs [data-acc-tab]').forEach(b => { b.classList.toggle('active', b.dataset.accTab === t); b.setAttribute('aria-selected', b.dataset.accTab === t); });
    acc.querySelectorAll('[data-acc-panel]').forEach(p => { p.hidden = p.dataset.accPanel !== t; });
    acc.querySelector('.acc-ok').hidden = true;
  }
  function accOpen(t) {
    accTab(t);
    acc.hidden = false;
    document.body.style.overflow = 'hidden';
    setTimeout(() => acc.querySelector(`[data-acc-panel="${t}"] input`)?.focus(), 50);
  }
  function accClose() { acc.hidden = true; document.body.style.overflow = ''; }
  document.querySelectorAll('[data-account]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    if (!drawer.hidden) closeNav();
    accOpen(a.dataset.account);
  }));
  acc.querySelectorAll('[data-acc-tab]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); accTab(b.dataset.accTab); }));
  acc.querySelector('.acc-close').addEventListener('click', accClose);
  acc.addEventListener('click', e => { if (e.target === acc) accClose(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !acc.hidden) accClose(); });
  acc.querySelectorAll('.acc-form').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    if (!f.checkValidity()) { f.reportValidity(); return; }
    f.hidden = true;
    acc.querySelector('.acc-ok').hidden = false;
  }));

  /* ---------- Mobile menu: full-screen drawer (as in version 2) ---------- */
  const burger = document.querySelector('.hz-burger');
  const drawer = document.getElementById('hzDrawer');
  function closeNav() { drawer.hidden = true; drawer.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); document.body.classList.remove('hz-nav-open'); }
  function openNav() { drawer.hidden = false; requestAnimationFrame(() => drawer.classList.add('open')); burger.setAttribute('aria-expanded', 'true'); document.body.classList.add('hz-nav-open'); }
  burger.addEventListener('click', openNav);
  drawer.querySelector('.hz-drawer-close').addEventListener('click', closeNav);
  drawer.querySelectorAll('a:not([data-account])').forEach(a => a.addEventListener('click', closeNav));
  addEventListener('keydown', e => { if (e.key === 'Escape' && !drawer.hidden) closeNav(); });
  addEventListener('resize', () => { if (innerWidth >= 1200 && !drawer.hidden) closeNav(); });

  /* ---------- Language selector: panel (desktop) or bottom sheet (mobile) ---------- */
  const lsAll = [...document.querySelectorAll('.hz-ls')];
  function lsClose(ls) { ls.classList.remove('is-open'); ls.querySelector('.hz-ls-panel').hidden = true; ls.querySelector('.hz-ls-backdrop').hidden = true; ls.querySelector('.hz-ls-trigger').setAttribute('aria-expanded', 'false'); }
  lsAll.forEach(ls => {
    const trig = ls.querySelector('.hz-ls-trigger');
    trig.addEventListener('click', e => {
      e.stopPropagation();
      const open = !ls.classList.contains('is-open');
      lsAll.forEach(lsClose);
      if (open) { ls.classList.add('is-open'); ls.querySelector('.hz-ls-panel').hidden = false; ls.querySelector('.hz-ls-backdrop').hidden = false; trig.setAttribute('aria-expanded', 'true'); }
    });
    ls.querySelector('.hz-ls-close').addEventListener('click', () => lsClose(ls));
    ls.querySelector('.hz-ls-backdrop').addEventListener('click', () => lsClose(ls));
    ls.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => lsClose(ls)));
  });
  document.addEventListener('click', e => { if (!e.target.closest('.hz-ls')) lsAll.forEach(lsClose); });
  addEventListener('keydown', e => { if (e.key === 'Escape') lsAll.forEach(lsClose); });

  /* ---------- Header: transparent over full-screen photo heroes, white once scrolled ---------- */
  const hzHeader = document.getElementById('hzHeader');
  if (document.querySelector('.vhero, .phero:not(.plain), .blog-article-hero')) document.body.classList.add('hz-over');
  const onScroll = () => hzHeader.classList.toggle('scrolled', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Reveal on scroll ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: .1 });
    reveals.forEach(el => io.observe(el));
  } else reveals.forEach(el => el.classList.add('in'));

  /* ---------- Lazy videos ---------- */
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window) {
    const vo = new IntersectionObserver(es => es.forEach(e => {
      const v = e.target;
      if (e.isIntersecting) {
        if (!v.src) v.src = v.dataset.src;
        if (!reduce) v.play().catch(() => {});
      } else if (v.src) v.pause();
    }), { rootMargin: '200px' });
    document.querySelectorAll('video[data-src]').forEach(v => vo.observe(v));
  }
  if (reduce) document.querySelectorAll('video[autoplay]').forEach(v => { v.removeAttribute('autoplay'); v.pause(); });

  document.querySelectorAll('.vctrl').forEach(btn => {
    const v = btn.parentElement.querySelector('video');
    if (!v) return;
    btn.addEventListener('click', () => {
      if (v.paused) { v.play(); btn.textContent = '❚❚'; } else { v.pause(); btn.textContent = '▶'; }
    });
  });

  /* ---------- Filters: <button data-filter="group:value"> / items data-group="value" ---------- */
  document.querySelectorAll('[data-filter]').forEach(btn => btn.addEventListener('click', () => {
    const [group, value] = btn.dataset.filter.split(':');
    document.querySelectorAll(`[data-filter^="${group}:"]`).forEach(b => b.classList.toggle('active', b === btn));
    document.querySelectorAll(`[data-${group}]`).forEach(el => {
      if (el.hasAttribute('data-filter')) return;
      const show = value === 'all' || el.dataset[group].split(' ').includes(value);
      el.classList.toggle('hide', !show);
      if (show) el.classList.add('in');
    });
  }));

  /* ---------- Services tab panel (home) ---------- */
  const svcBtns = document.querySelectorAll('[data-svc]');
  svcBtns.forEach(b => b.addEventListener('click', () => {
    svcBtns.forEach(x => x.classList.toggle('active', x === b));
    document.querySelectorAll('[data-svc-panel]').forEach(p => { p.hidden = p.dataset.svcPanel !== b.dataset.svc; });
  }));

  /* ---------- Day-by-day highlight ---------- */
  const dayLinks = document.querySelectorAll('.days-nav a');
  if (dayLinks.length && 'IntersectionObserver' in window) {
    const dio = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) dayLinks.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
    }), { rootMargin: '-40% 0px -55% 0px' });
    document.querySelectorAll('.day[id]').forEach(d => dio.observe(d));
  }

  /* ---------- Form ---------- */
  const form = document.getElementById('form');
  if (form) {
    const qp = new URLSearchParams(location.search);
    const svc = (qp.get('service') || '').toLowerCase();
    if (svc) form.querySelectorAll('input[name=svc]').forEach(c => { if (svc.includes(c.value.toLowerCase().replace(/s$/, ''))) c.checked = true; });
    if (qp.get('dest')) form.querySelector('#f-dest').value = qp.get('dest');
    form.addEventListener('submit', e => {
      e.preventDefault();
      const name = form.querySelector('#f-name'), phone = form.querySelector('#f-phone');
      [name, phone].forEach(i => { i.style.borderColor = i.value.trim() ? '' : '#d9534f'; });
      if (!name.value.trim() || !phone.value.trim()) return;
      document.getElementById('formOk').style.display = 'block';
      form.reset();
    });
  }
})();
