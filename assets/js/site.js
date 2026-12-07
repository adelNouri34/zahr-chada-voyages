/* Zahr Chada Voyages — mise en page commune, langues FR / EN / ES et interactions (version 3 « Horizon »).
   Toutes les pages chargent ce fichier. Les textes sont écrits dans chaque page :
   <span class="en">…</span><span class="fr">…</span><span class="es">…</span>
   Le CSS masque les langues inactives. Le français est la langue principale. Un texte sans version espagnole
   s'affiche en anglais quand l'espagnol est choisi. */
(function () {
  'use strict';

  /* ---------- Langue ---------- */
  const root = document.documentElement;
  const LANGS = ['fr', 'en', 'es'];
  function getLang() {
    const q = new URLSearchParams(location.search).get('lang');
    if (LANGS.includes(q)) return q;
    try { const s = localStorage.getItem('zc-lang'); if (LANGS.includes(s)) return s; } catch (e) {}
    return 'fr';
  }
  let lang = getLang();
  const applyLangClass = l => { root.classList.toggle('fr', l === 'fr'); root.classList.toggle('es', l === 'es'); root.lang = l; };
  applyLangClass(lang);

  /* ---------- Mode couleur : « classic » (par défaut) ou « fresh » ---------- */
  let mode = 'classic';
  try { if (localStorage.getItem('zc-theme') === 'fresh') mode = 'fresh'; } catch (e) {}
  root.classList.toggle('fresh', mode === 'fresh');

  const T = (en, fr, es) => `<span class="en">${en}</span><span class="fr">${fr}</span>${es ? `<span class="es">${es}</span>` : ''}`;

  /* ---------- Données communes ---------- */
  const MEDIA = 'assets/media';
  const WA_NUMBERS = [
    { href: 'https://wa.me/212664000335', tel: '+212664000335', label: '+212 6 64 00 03 35' },
    { href: 'https://wa.me/212664292890', tel: '+212664292890', label: '+212 6 64 29 28 90' },
  ];
  const WA = WA_NUMBERS[0].href;
  const OFFICE = { tel: '+212524434903', label: '+212 5 24 43 49 03' };
  const EMAIL = 'contact@zahrchada.com';
  const IG = 'https://www.instagram.com/zahr_chada/';
  const FB = 'https://facebook.com/people/ZAHR-CHADA/61587691662890/';

  /* Les six catégories de services (mêmes noms partout : menu, pied de page, formulaire) */
  const SERVICES = [
    ['organises', 'Organised trips', 'Voyages organisés', 'Viajes organizados', 'Ready-made programmes, travel with peace of mind', 'Des programmes préparés pour voyager en toute sérénité', 'Programas preparados para viajar con tranquilidad'],
    ['sur-mesure', 'Tailor-made trips', 'Voyages sur mesure', 'Viajes a medida', 'Your wishes, your pace, your budget', 'Vos envies, votre rythme, votre budget', 'Sus deseos, su ritmo, su presupuesto'],
    ['receptif', 'Inbound tourism in Morocco', 'Tourisme réceptif au Maroc', 'Turismo receptivo en Marruecos', 'Circuits, hotels, transfers, excursions', 'Circuits, hébergements, transferts, excursions', 'Circuitos, alojamientos, traslados, excursiones'],
    ['affaires', 'Business &amp; corporate travel', 'Voyages d’affaires et entreprises', 'Viajes de negocios y empresas', 'Tickets, seminars, incentives, events', 'Billetterie, séminaires, incentives, événements', 'Billetes, seminarios, incentivos, eventos'],
    ['excursions', 'Excursions &amp; discoveries', 'Excursions et découvertes', 'Excursiones y descubrimientos', 'Day trips and multi-day getaways', 'Escapades à la journée ou sur plusieurs jours', 'Escapadas de un día o de varios días'],
    ['omra', 'Umrah &amp; spiritual journeys', 'Omra et voyages spirituels', 'Umrah y viajes espirituales', 'Preparation, services and support', 'Préparation, prestations et accompagnement', 'Preparación, servicios y acompañamiento'],
  ];
  const svcHref = s => (s[0] === 'omra' ? 'umrah.html' : `services.html#${s[0]}`);

  const icon = {
    user: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg>',
    ig: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    fb: '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 8h3V4h-3c-2.8 0-4 1.8-4 4.4V11H7v4h3v7h4v-7h3l1-4h-4V8.6c0-.4.3-.6.6-.6z"/></svg>',
    wa: '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.4 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.6-.1 1.1z"/></svg>',
    phone: '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>',
    mail: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
    pin: '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.3 7 13 7 13s7-7.7 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>',
    chev: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',
    arrow: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  };

  /* ---------- En-tête ---------- */
  const page = document.body.dataset.page || '';
  const cur = p => (p === page ? ' aria-current="page"' : '');

  const headerHTML = `
  <header class="hz-header" id="hzHeader">
    <div class="hz-topbar">
      <div class="hz-wrap hz-topbar-in">
        <p class="hz-tagline">${T('Travel agency in Marrakech · Inbound agency in Morocco', 'Agence de voyages à Marrakech · Agence réceptive au Maroc', 'Agencia de viajes en Marrakech · Agencia receptiva en Marruecos')}</p>
        <div class="hz-topbar-contacts">
          ${WA_NUMBERS.map(n => `<a href="${n.href}" target="_blank" rel="noopener">${icon.wa}<span>${n.label}</span></a>`).join('')}
          <a href="mailto:${EMAIL}" class="hz-top-mail">${icon.mail}<span>${EMAIL}</span></a>
        </div>
      </div>
    </div>
    <div class="hz-bar">
      <div class="hz-wrap hz-bar-in">
        <a class="hz-brand" href="index.html" aria-label="Zahr Chada Voyages – ${'agence de voyages à Marrakech'}"><img class="hz-logo-w" src="${MEDIA}/assets/site/img/logo-blanc.svg" alt=""><img class="hz-logo-c" src="${MEDIA}/assets/site/img/logo-teal.svg" alt="Zahr Chada Voyages – agence de voyages à Marrakech"></a>
        <nav class="hz-nav" id="hzNav" aria-label="Menu">
          <div class="hz-dd">
            <a href="services.html"${cur('services')} class="hz-dd-toggle">${T('Our services', 'Nos services', 'Servicios')} ${icon.chev}</a>
            <div class="hz-dd-menu">
              ${SERVICES.map(s => `<a href="${svcHref(s)}"><b>${T(s[1], s[2], s[3])}</b><small>${T(s[4], s[5], s[6])}</small></a>`).join('')}
              <a href="services.html" class="hz-dd-all">${T('All our services', 'Tous nos services', 'Todos nuestros servicios')} ${icon.arrow}</a>
            </div>
          </div>
          <a href="tours.html"${cur('tours')}>${T('Destinations', 'Destinations', 'Destinos')}</a>
          <a href="agencies.html"${cur('agencies')} class="hz-nav-dmc">${T('Inbound Morocco · DMC', 'Réceptif au Maroc', 'Receptivo en Marruecos')}</a>
          <a href="about.html"${cur('about')}>${T('About us', 'À propos', 'Quiénes somos')}</a>
          <a href="blog.html"${cur('blog')}>Blog</a>
          <a href="contact.html"${cur('contact')}>Contact</a>
          <div class="hz-nav-extra">
            <div class="hz-nav-account">
              <a href="#login" data-account="login" class="hz-btn hz-btn-soft">${T('Log in', 'Se connecter', 'Iniciar sesión')}</a>
              <a href="#register" data-account="register" class="hz-btn hz-btn-dark">${T('Sign up', 'S’inscrire', 'Registrarse')}</a>
            </div>
            <div class="hz-social">
              <a href="${WA}" class="soc-wa" aria-label="WhatsApp" target="_blank" rel="noopener">${icon.wa}</a>
              <a href="${FB}" class="soc-fb" aria-label="Facebook" target="_blank" rel="noopener">${icon.fb}</a>
              <a href="${IG}" class="soc-ig" aria-label="Instagram" target="_blank" rel="noopener">${icon.ig}</a>
            </div>
          </div>
        </nav>
        <div class="hz-actions">
          <div class="hz-social hz-social-bar">
            <a href="${WA}" class="soc-wa" aria-label="WhatsApp" target="_blank" rel="noopener">${icon.wa}</a>
            <a href="${FB}" class="soc-fb" aria-label="Facebook" target="_blank" rel="noopener">${icon.fb}</a>
            <a href="${IG}" class="soc-ig" aria-label="Instagram" target="_blank" rel="noopener">${icon.ig}</a>
          </div>
          <div class="hz-lang" role="group" aria-label="Langue / Language / Idioma">
            <button type="button" data-lang="fr">FR</button><button type="button" data-lang="en">EN</button><button type="button" data-lang="es">ES</button>
          </div>
          <a href="#login" class="hz-btn hz-btn-soft hz-login" data-account="login">${icon.user}<span>${T('Log in', 'Se connecter', 'Iniciar sesión')}</span></a>
          <a href="#register" class="hz-btn hz-btn-dark hz-signup" data-account="register">${T('Sign up', 'S’inscrire', 'Registrarse')}</a>
          <button class="hz-burger" aria-label="Menu" aria-controls="hzNav" aria-expanded="false"><span></span><span></span><span></span></button>
        </div>
      </div>
    </div>
  </header>`;

  /* ---------- Pied de page ---------- */
  const footerHTML = `
  <div class="hz-footer" role="contentinfo">
    <div class="hz-wrap">
      <div class="hz-foot-top">
        <div class="hz-foot-brand">
          <img src="${MEDIA}/assets/site/img/logo-blanc.svg" alt="Zahr Chada Voyages" class="hz-foot-logo">
          <p>${T('Travel agency in Marrakech: trips in Morocco and abroad, and an inbound service for travel agencies and tour operators.', 'Agence de voyages à Marrakech : voyages au Maroc et à l’international, et activité réceptive pour les agences et tour-opérateurs.', 'Agencia de viajes en Marrakech: viajes por Marruecos y al extranjero, y servicio receptivo para agencias y turoperadores.')}</p>
          <div class="hz-social hz-social-dark">
            <a href="${WA}" class="soc-wa" aria-label="WhatsApp" target="_blank" rel="noopener">${icon.wa}</a>
            <a href="${FB}" class="soc-fb" aria-label="Facebook" target="_blank" rel="noopener">${icon.fb}</a>
            <a href="${IG}" class="soc-ig" aria-label="Instagram" target="_blank" rel="noopener">${icon.ig}</a>
          </div>
        </div>
        <div class="hz-foot-col">
          <h4>${T('Our services', 'Nos services', 'Servicios')}</h4>
          <ul>${SERVICES.map(s => `<li><a href="${svcHref(s)}">${T(s[1], s[2], s[3])}</a></li>`).join('')}</ul>
        </div>
        <div class="hz-foot-col">
          <h4>${T('The agency', 'L’agence', 'La agencia')}</h4>
          <ul>
            <li><a href="agencies.html">${T('Inbound Morocco · DMC', 'Réceptif au Maroc', 'Receptivo en Marruecos')}</a></li>
            <li><a href="tours.html">${T('Destinations &amp; experiences', 'Destinations et expériences', 'Destinos y experiencias')}</a></li>
            <li><a href="about.html">${T('About us', 'À propos de nous', 'Quiénes somos')}</a></li>
            <li><a href="blog.html">Blog</a></li>
            <li><a href="contact.html">Contact</a></li>
          </ul>
        </div>
        <div class="hz-foot-col hz-foot-contact">
          <h4>${T('Contact us', 'Nous contacter', 'Contáctenos')}</h4>
          <ul>
            <li>${icon.pin}<span>Lotissement Arset Bata N°36, Bureau N°46<br>Guéliz, Marrakech, ${T('Morocco', 'Maroc', 'Marruecos')}</span></li>
            ${WA_NUMBERS.map(n => `<li>${icon.wa}<a href="${n.href}" target="_blank" rel="noopener">${n.label} <small>WhatsApp</small></a></li>`).join('')}
            <li>${icon.phone}<a href="tel:${OFFICE.tel}">${OFFICE.label} <small>${T('Office', 'Bureau', 'Oficina')}</small></a></li>
            <li>${icon.mail}<a href="mailto:${EMAIL}">${EMAIL}</a></li>
          </ul>
        </div>
      </div>
      <div class="hz-foot-news">
        <div>
          <h4>${T('Get our offers', 'Recevez nos offres', 'Reciba nuestras ofertas')}</h4>
          <p>${T('New departures and travel ideas, once a month.', 'Nouveaux départs et idées de voyage, une fois par mois.', 'Nuevas salidas e ideas de viaje, una vez al mes.')}</p>
        </div>
        <form class="hz-news-form" novalidate>
          <input type="email" required placeholder="Email" aria-label="Email">
          <button type="submit" class="hz-btn hz-btn-accent">${T('Subscribe', 'S’abonner', 'Suscribirme')}</button>
          <p class="hz-news-ok" hidden>${T('Thank you, you are subscribed.', 'Merci, votre inscription est enregistrée.', 'Gracias, su suscripción está registrada.')}</p>
        </form>
      </div>
      <div class="hz-foot-bottom">
        <span>© 2026 Zahr Chada Voyages · ${T('Travel agency in Marrakech', 'Agence de voyages à Marrakech', 'Agencia de viajes en Marrakech')}</span>
        <span><a href="legal.html">${T('Legal notice', 'Mentions légales', 'Aviso legal')}</a> · <a href="credits.html">${T('Photo credits', 'Crédits photos', 'Créditos fotográficos')}</a></span>
      </div>
    </div>
  </div>
  <div class="hz-wa" id="hzWa">
    <div class="hz-wa-menu" id="hzWaMenu" hidden>
      <p>${T('Chat with us on WhatsApp', 'Écrivez-nous sur WhatsApp', 'Escríbanos por WhatsApp')}</p>
      ${WA_NUMBERS.map(n => `<a href="${n.href}" target="_blank" rel="noopener">${icon.wa}<span>${n.label}</span></a>`).join('')}
    </div>
    <button type="button" class="hz-wa-btn" aria-label="WhatsApp" aria-expanded="false" aria-controls="hzWaMenu">${icon.wa.replace(/width="17" height="17"/, 'width="26" height="26"')}</button>
  </div>`;

  /* ---------- Blocs partagés (data-include="…") ---------- */
  const OPTS = [...SERVICES.map(s => [s[0], s[1], s[2], s[3]]), ['agence', 'Travel agency / Tour operator', 'Agence / Tour-opérateur', 'Agencia / Turoperador'], ['autre', 'Other request', 'Autre demande', 'Otra solicitud']];
  const formHTML = `
  <form class="hz-form" id="form" novalidate>
    <div class="hz-field hz-field-full">
      <label for="f-type">${T('Your request concerns', 'Votre demande concerne', 'Su solicitud se refiere a')}</label>
      <select id="f-type" name="type">
        <option value="">${T('Choose…', 'Choisir…', 'Elegir…')}</option>
        ${OPTS.map(o => `<option value="${o[0]}" data-en="${o[1].replace('&amp;', '&')}" data-fr="${o[2].replace('&amp;', '&')}" data-es="${o[3].replace('&amp;', '&')}">${o[2]}</option>`).join('')}
      </select>
    </div>
    <div class="hz-b2b" hidden>
      <div class="hz-field"><label for="f-agency">${T('Agency name *', 'Nom de l’agence *', 'Nombre de la agencia *')}</label><input id="f-agency" name="agency" autocomplete="organization"></div>
      <div class="hz-field"><label for="f-country">${T('Country *', 'Pays *', 'País *')}</label><input id="f-country" name="country" autocomplete="country-name"></div>
      <div class="hz-field hz-field-full"><label for="f-volume">${T('Estimated volume', 'Volume estimé', 'Volumen estimado')}</label><input id="f-volume" name="volume" data-ph-en="e.g. 10 groups a year, 300 travellers" data-ph-fr="ex. 10 groupes par an, 300 voyageurs" data-ph-es="p. ej. 10 grupos al año, 300 viajeros"></div>
    </div>
    <div class="hz-field"><label for="f-name">${T('Full name *', 'Nom complet *', 'Nombre completo *')}</label><input id="f-name" name="name" required autocomplete="name"></div>
    <div class="hz-field"><label for="f-phone">${T('Phone / WhatsApp *', 'Téléphone / WhatsApp *', 'Teléfono / WhatsApp *')}</label><input id="f-phone" name="phone" type="tel" required autocomplete="tel"></div>
    <div class="hz-field"><label for="f-mail">${T('Email (optional)', 'E-mail (facultatif)', 'Correo electrónico (opcional)')}</label><input id="f-mail" name="email" type="email" autocomplete="email"></div>
    <div class="hz-field"><label for="f-pax">${T('Travellers', 'Voyageurs', 'Viajeros')}</label><input id="f-pax" name="pax" type="number" min="1"></div>
    <div class="hz-field"><label for="f-dest">${T('Destination or experience', 'Destination ou expérience', 'Destino o experiencia')}</label><input id="f-dest" name="dest"></div>
    <div class="hz-field"><label for="f-date">${T('Preferred date', 'Date souhaitée', 'Fecha deseada')}</label><input id="f-date" name="date" type="date"></div>
    <div class="hz-field hz-field-full"><label for="f-msg">${T('Your project (budget, expectations…)', 'Votre projet (budget, attentes…)', 'Su proyecto (presupuesto, expectativas…)')}</label><textarea id="f-msg" name="msg" rows="4"></textarea></div>
    <label class="hz-consent hz-field-full"><input type="checkbox" id="f-consent" required>
      <span>${T('I agree that Zahr Chada Voyages uses my details to reply to my request, in line with Moroccan law 09-08 and the GDPR. *', 'J’accepte que Zahr Chada Voyages utilise mes coordonnées pour répondre à ma demande, conformément à la loi 09-08 et au RGPD. *', 'Acepto que Zahr Chada Voyages utilice mis datos para responder a mi solicitud, conforme a la ley marroquí 09-08 y al RGPD. *')}</span></label>
    <div class="hz-form-foot hz-field-full">
      <button class="hz-btn hz-btn-accent hz-btn-lg" type="submit">${T('Send my request', 'Envoyer ma demande', 'Enviar mi solicitud')} ${icon.arrow}</button>
      <small>${T('We usually reply within 24 working hours.', 'Nous répondons en général sous 24 heures ouvrées.', 'Respondemos normalmente en 24 horas laborables.')}</small>
    </div>
    <div class="hz-form-ok hz-field-full" id="formOk" hidden>${T('Thank you! Our team will contact you very soon.', 'Merci ! Notre équipe vous contacte très rapidement.', '¡Gracias! Nuestro equipo le contactará muy pronto.')}</div>
  </form>`;

  const post = (img, en, fr, es) => `<a class="hz-insta-item" href="${IG}" target="_blank" rel="noopener"><img loading="lazy" src="${MEDIA}/assets/site/img/insta/${img}" alt="${fr}" data-alt-en="${en}" data-alt-es="${es}"></a>`;
  const instagramHTML = `
  <section class="hz-section hz-insta">
    <div class="hz-wrap">
      <div class="hz-head hz-head-row">
        <div>
          <p class="hz-kicker">@zahr_chada</p>
          <h2>${T('Our latest trips <em>in pictures</em>', 'Nos derniers voyages <em>en images</em>', 'Nuestros últimos viajes <em>en imágenes</em>')}</h2>
        </div>
        <a href="${IG}" class="hz-btn hz-btn-line" target="_blank" rel="noopener">${icon.ig} ${T('Follow us on Instagram', 'Suivez-nous sur Instagram', 'Síganos en Instagram')}</a>
      </div>
      <div class="hz-insta-grid">
        ${post('post-1.webp', 'Grand Tour of Morocco programme poster', 'Affiche du programme Grand Tour du Maroc', 'Cartel del programa Gran Tour de Marruecos')}
        ${post('post-2.webp', 'Casablanca and Rabat programme poster', 'Affiche du programme Casablanca et Rabat', 'Cartel del programa Casablanca y Rabat')}
        <a class="hz-insta-item hz-insta-reel" href="${IG}" target="_blank" rel="noopener"><video muted loop playsinline preload="none" data-src="${MEDIA}/assets/site/video/grand-tour.mp4" poster="${MEDIA}/assets/site/video/grand-tour-poster.webp" aria-label="Reel"></video><b>Reel</b></a>
        ${post('post-4.webp', 'From the Atlas to the Sahara programme poster', 'Affiche du programme De l’Atlas au Sahara', 'Cartel del programa Del Atlas al Sáhara')}
        ${post('post-6.webp', 'Dakhla experiences poster', 'Affiche des expériences à Dakhla', 'Cartel de experiencias en Dajla')}
      </div>
    </div>
  </section>`;

  const ctaHTML = `
  <section class="hz-cta">
    <video muted loop playsinline preload="none" data-src="https://videos.pexels.com/video-files/39890022/17014402_1280_720_30fps.mp4" poster="https://images.unsplash.com/photo-1770970389629-86cac3ef3e12?auto=format&fit=crop&w=1600&q=70" aria-hidden="true"></video>
    <div class="hz-wrap hz-cta-in">
      <h2>${T('Every project deserves special attention.', 'Chaque projet mérite une attention particulière.', 'Cada proyecto merece una atención especial.')}</h2>
      <p>${T('Contact us and let’s build your next trip together.', 'Contactez-nous et construisons ensemble votre prochain voyage.', 'Contáctenos y construyamos juntos su próximo viaje.')}</p>
      <div class="hz-cta-acts">
        <a href="contact.html#form" class="hz-btn hz-btn-accent hz-btn-lg">${T('Plan your trip', 'Organiser votre séjour', 'Organizar su viaje')} ${icon.arrow}</a>
        ${WA_NUMBERS.map(n => `<a href="${n.href}" class="hz-btn hz-btn-glass" target="_blank" rel="noopener">${icon.wa} ${n.label}</a>`).join('')}
      </div>
    </div>
  </section>`;

  const contactSectionHTML = `
  <section class="hz-section hz-contact-block" id="contact">
    <div class="hz-wrap hz-contact-grid">
      <div>
        <p class="hz-kicker">Contact</p>
        <h2>${T('Let’s talk about <em>your next trip</em>', 'Parlons de <em>votre prochain voyage</em>', 'Hablemos de <em>su próximo viaje</em>')}</h2>
        <p class="hz-lead">${T('Our team is listening: tell us about your project and we will propose a suitable solution.', 'Notre équipe est à votre écoute : parlez-nous de votre projet, nous vous proposons une solution adaptée.', 'Nuestro equipo le escucha: cuéntenos su proyecto y le propondremos una solución adaptada.')}</p>
        <ul class="hz-contact-list">
          ${WA_NUMBERS.map(n => `<li><span class="hz-ic">${icon.wa}</span><div><small>WhatsApp</small><a href="${n.href}" target="_blank" rel="noopener">${n.label}</a></div></li>`).join('')}
          <li><span class="hz-ic">${icon.phone}</span><div><small>${T('Office', 'Bureau', 'Oficina')}</small><a href="tel:${OFFICE.tel}">${OFFICE.label}</a></div></li>
          <li><span class="hz-ic">${icon.mail}</span><div><small>E-mail</small><a href="mailto:${EMAIL}">${EMAIL}</a></div></li>
        </ul>
      </div>
      <div class="hz-card hz-form-card">${formHTML}</div>
    </div>
  </section>`;

  const BLOCKS = { form: formHTML, contact: contactSectionHTML, instagram: instagramHTML, cta: ctaHTML };

  /* ---------- Montage ---------- */
  document.body.insertAdjacentHTML('afterbegin', headerHTML);
  document.body.insertAdjacentHTML('beforeend', footerHTML);
  document.querySelectorAll('[data-include]').forEach(el => {
    const html = BLOCKS[el.dataset.include];
    if (html) el.outerHTML = html;
  });

  /* Sélecteur du mode couleur : flottant, hors de la barre de navigation */
  document.body.insertAdjacentHTML('beforeend', `
  <div class="mode-float">
    <button type="button" class="mode" aria-label="Colour mode" title="Colour mode"><i class="sw sw-a"></i><i class="sw sw-b"></i></button>
    <span class="mode-tip">${T('Colour mode', 'Mode couleur', 'Modo de color')}</span>
  </div>`);

  /* Fenêtre compte client (démo) : onglets Se connecter / S'inscrire */
  document.body.insertAdjacentHTML('beforeend', `
  <div class="acc-modal" id="accModal" role="dialog" aria-modal="true" aria-labelledby="accTitle" hidden>
    <div class="acc-box">
      <button type="button" class="acc-close" aria-label="Close">✕</button>
      <img src="${MEDIA}/assets/site/img/logo-teal.svg" alt="Zahr Chada Voyages" class="acc-logo">
      <div class="acc-tabs" role="tablist">
        <button type="button" role="tab" data-acc-tab="login">${T('Log in', 'Se connecter', 'Iniciar sesión')}</button>
        <button type="button" role="tab" data-acc-tab="register">${T('Sign up', 'S’inscrire', 'Registrarse')}</button>
      </div>
      <form class="acc-form" data-acc-panel="login" novalidate>
        <h3 id="accTitle">${T('Welcome back', 'Bon retour parmi nous', 'Bienvenido de nuevo')}</h3>
        <div class="field"><label for="acc-l-mail">E-mail</label><input id="acc-l-mail" type="email" required autocomplete="email"></div>
        <div class="field"><label for="acc-l-pass">${T('Password', 'Mot de passe', 'Contraseña')}</label><input id="acc-l-pass" type="password" required autocomplete="current-password"></div>
        <a href="#" class="acc-forgot">${T('Forgot your password?', 'Mot de passe oublié ?', '¿Olvidó su contraseña?')}</a>
        <button class="hz-btn hz-btn-dark" type="submit">${T('Log in', 'Se connecter', 'Iniciar sesión')}</button>
        <p class="acc-switch">${T('No account yet?', 'Pas encore de compte ?', '¿Aún no tiene cuenta?')} <a href="#register" data-acc-tab="register">${T('Sign up', 'S’inscrire', 'Registrarse')}</a></p>
      </form>
      <form class="acc-form" data-acc-panel="register" novalidate hidden>
        <h3>${T('Create your account', 'Créez votre compte', 'Cree su cuenta')}</h3>
        <div class="acc-row">
          <div class="field"><label for="acc-r-first">${T('First name', 'Prénom', 'Nombre')}</label><input id="acc-r-first" required autocomplete="given-name"></div>
          <div class="field"><label for="acc-r-last">${T('Last name', 'Nom', 'Apellidos')}</label><input id="acc-r-last" required autocomplete="family-name"></div>
        </div>
        <div class="field"><label for="acc-r-mail">E-mail</label><input id="acc-r-mail" type="email" required autocomplete="email"></div>
        <div class="field"><label for="acc-r-phone">${T('Phone', 'Téléphone', 'Teléfono')}</label><input id="acc-r-phone" type="tel" autocomplete="tel"></div>
        <div class="field"><label for="acc-r-pass">${T('Password', 'Mot de passe', 'Contraseña')}</label><input id="acc-r-pass" type="password" required autocomplete="new-password"></div>
        <button class="hz-btn hz-btn-dark" type="submit">${T('Create my account', 'Créer mon compte', 'Crear mi cuenta')}</button>
        <p class="acc-switch">${T('Already have an account?', 'Déjà un compte ?', '¿Ya tiene cuenta?')} <a href="#login" data-acc-tab="login">${T('Log in', 'Se connecter', 'Iniciar sesión')}</a></p>
      </form>
      <p class="acc-ok" hidden>${T('Demo only: customer accounts will be connected to the booking system.', 'Démo : les comptes clients seront reliés au système de réservation.', 'Demostración: las cuentas de cliente se conectarán al sistema de reservas.')}</p>
    </div>
  </div>`);

  /* ---------- Espagnol : un texte sans version espagnole s'affiche en anglais ---------- */
  function markSpanishFallbacks() {
    document.querySelectorAll('.en').forEach(en => {
      let n = en.nextElementSibling, hasEs = false;
      for (let i = 0; i < 2 && n; i++, n = n.nextElementSibling) if (n.classList.contains('es')) { hasEs = true; break; }
      en.classList.toggle('es-fb', !hasEs);
    });
  }
  markSpanishFallbacks();

  /* ---------- Changement de langue ---------- */
  function setLang(l) {
    lang = l;
    applyLangClass(l);
    document.querySelectorAll('[data-lang]').forEach(b => { b.classList.toggle('active', b.dataset.lang === l); b.setAttribute('aria-pressed', b.dataset.lang === l); });
    const t = document.querySelector('title');
    if (t) {
      // Nouvelles pages : titre en français + data-en / data-es. Fiches tour/articles : titre anglais + data-fr.
      if (!t.dataset.en) t.dataset.en = t.textContent;
      if (!t.dataset.fr) t.dataset.fr = t.textContent;
      t.textContent = t.dataset[l] || t.dataset.en;
    }
    const md = document.querySelector('meta[name="description"]');
    if (md) { if (!md.dataset.base) md.dataset.base = md.content; md.content = (l === 'en' && md.dataset.en) || (l === 'es' && md.dataset.es) || md.dataset.base; }
    document.querySelectorAll('[data-ph-en]').forEach(i => { i.placeholder = (l === 'fr' && i.dataset.phFr) || (l === 'es' && i.dataset.phEs) || i.dataset.phEn; });
    document.querySelectorAll('option[data-fr]').forEach(o => { o.textContent = o.dataset[l] || o.dataset.fr; });
    document.querySelectorAll('img[data-alt-en]').forEach(i => { if (!i.dataset.altFr) i.dataset.altFr = i.alt; i.alt = (l === 'en' && i.dataset.altEn) || (l === 'es' && i.dataset.altEs) || i.dataset.altFr; });
    try { localStorage.setItem('zc-lang', l); } catch (e) {}
  }
  document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
  setLang(lang);

  /* ---------- Mode couleur ---------- */
  const modeBtn = document.querySelector('.mode');
  function setMode(m) {
    mode = m;
    root.classList.toggle('fresh', m === 'fresh');
    modeBtn.setAttribute('aria-pressed', m === 'fresh');
    try { localStorage.setItem('zc-theme', m); } catch (e) {}
  }
  modeBtn.addEventListener('click', () => setMode(mode === 'fresh' ? 'classic' : 'fresh'));
  setMode(mode);

  /* ---------- Fenêtre compte client ---------- */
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
    closeNav();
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

  /* ---------- Menu mobile ---------- */
  const burger = document.querySelector('.hz-burger');
  const nav = document.getElementById('hzNav');
  function closeNav() { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); document.body.classList.remove('hz-nav-open'); }
  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
    document.body.classList.toggle('hz-nav-open', open);
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { if (!a.classList.contains('hz-dd-toggle') || innerWidth > 1100) closeNav(); }));
  const ddToggle = nav.querySelector('.hz-dd-toggle');
  ddToggle.addEventListener('click', e => {
    if (innerWidth <= 1100) { e.preventDefault(); ddToggle.parentElement.classList.toggle('open'); }
  });

  /* En-tête : bande de contact repliée au défilement */
  const header = document.getElementById('hzHeader');
  // Pages avec un héros plein écran : en-tête transparent sur l'image, blanc au défilement
  if (document.querySelector('.hz-hero, .hz-phero')) document.body.classList.add('hz-over');
  const onScroll = () => header.classList.toggle('scrolled', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Bouton WhatsApp flottant : choix entre les deux numéros ---------- */
  const waBtn = document.querySelector('.hz-wa-btn'), waMenu = document.getElementById('hzWaMenu');
  waBtn.addEventListener('click', () => { const open = waMenu.hidden; waMenu.hidden = !open; waBtn.setAttribute('aria-expanded', open); });
  document.addEventListener('click', e => { if (!e.target.closest('#hzWa')) { waMenu.hidden = true; waBtn.setAttribute('aria-expanded', 'false'); } });

  /* ---------- Newsletter (démo) ---------- */
  document.querySelectorAll('.hz-news-form').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    const i = f.querySelector('input');
    if (!i.checkValidity()) { i.reportValidity(); return; }
    f.querySelector('.hz-news-ok').hidden = false;
    i.value = '';
  }));

  /* ---------- Apparition au défilement ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: .1 });
    reveals.forEach(el => io.observe(el));
  } else reveals.forEach(el => el.classList.add('in'));

  /* ---------- Vidéos différées ---------- */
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
  document.querySelectorAll('[data-video-toggle]').forEach(btn => {
    const v = document.getElementById(btn.dataset.videoToggle);
    if (!v) return;
    btn.addEventListener('click', () => {
      if (v.paused) { v.play(); btn.classList.remove('is-paused'); } else { v.pause(); btn.classList.add('is-paused'); }
    });
  });

  /* ---------- Filtres : <button data-filter="groupe:valeur"> / éléments data-groupe="valeur" ---------- */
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

  /* ---------- Formulaire de demande ---------- */
  const form = document.getElementById('form');
  if (form) {
    const type = form.querySelector('#f-type');
    const b2b = form.querySelector('.hz-b2b');
    const syncType = () => {
      const pro = type.value === 'agence';
      b2b.hidden = !pro;
      form.querySelector('#f-agency').required = pro;
      form.querySelector('#f-country').required = pro;
    };
    type.addEventListener('change', syncType);
    const qp = new URLSearchParams(location.search);
    const preset = qp.get('type') || qp.get('service') || form.closest('[data-form-type]')?.dataset.formType || '';
    if (preset && [...type.options].some(o => o.value === preset)) type.value = preset;
    syncType();
    if (qp.get('dest')) form.querySelector('#f-dest').value = qp.get('dest');
    form.addEventListener('submit', e => {
      e.preventDefault();
      const req = [...form.querySelectorAll('[required]')];
      let ok = true;
      req.forEach(i => {
        const bad = i.type === 'checkbox' ? !i.checked : !i.value.trim();
        i.closest('.hz-field, .hz-consent')?.classList.toggle('is-invalid', bad);
        if (bad) ok = false;
      });
      if (!ok) { form.querySelector('.is-invalid input, .is-invalid select')?.focus(); return; }
      document.getElementById('formOk').hidden = false;
      form.reset();
      syncType();
    });
  }
})();
