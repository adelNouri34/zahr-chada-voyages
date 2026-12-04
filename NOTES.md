# Zahr Chada Voyages: maquette v2 (full site, EN/FR)

## How to open it
The pages need a small local server, because the browser blocks some videos when a file is opened straight from disk.
- In the Claude app, start the **site** preview: http://localhost:5180
- In a terminal, from this folder: `npx serve .` (or `python -m http.server`)

To switch language, use the **EN / FR** buttons in the header (your choice is remembered), or add `?lang=fr` to any URL.

## Pages (16)
| Page | File |
|---|---|
| Home | index.html |
| Services: transfers, riads, experiences (13 activities), circuits, groups, flights, visa | services.html |
| Journeys overview (Morocco + abroad) | tours.html |
| Sahara 6 days, day by day | tour-sahara.html |
| Marrakech + Dakhla 6 days, day by day | tour-dakhla.html |
| Grand tour 7 days, day by day | tour-grand-tour.html |
| Umrah & Hajj | umrah.html |
| For travel agencies (B2B) | agencies.html |
| About | about.html |
| Journal (blog) | blog.html |
| Article: the first night in a riad | article-riad.html |
| Article: Dakhla | article-dakhla.html |
| Article: 24 hours in Erg Chigaga | article-chigaga.html |
| Contact (form, FAQ, map) | contact.html |
| Legal notice & privacy | legal.html |
| Photo & video credits | credits.html |

Shared files:
- `assets/css/style.css` + `assets/css/pages.css`: the design system.
- `assets/js/site.js`: header, footer, menu, EN/FR switch, form, Instagram reels, video CTA, filters, lazy-loaded videos.

## Look & feel: matched to the reference
`assets/css/theme.css`, loaded last on every page, gives the site the reference's visual style:
- fonts: Bricolage Grotesque + Instrument Sans
- colours: cream #F3F0EA, ink #07141C, teal #0A4F5C, turquoise #2BB3BF
- floating white pill menu and a framed rounded video hero
- white "chip" section labels and turquoise pill buttons with a glow
- framed sections with 32px corners, and a fade-up scroll animation

To go back to the earlier terracotta design, remove the theme.css link from the pages.

## Round 2: client remarks applied
- **Text:** identical to the reference in English; the French is our translation.
- **Photos, videos, logo and Instagram:** the agency's own, as the client confirmed they belong to Zahr Chada. They are copied into this project under `assets/media/` (95 files, about 38 MB, same folder structure as the agency's server), so the site no longer depends on zahrchada.si-sandbox.com.
- **Fonts:** now different from the reference: Outfit for titles, Manrope for text.
- **Design and code:** our own (theme.css + brand.css).
- **Credits:** the Wikimedia Commons photos keep their attribution on credits.html, as their licences require.

Facts that belong to the client are kept as they are: services, contact details, address and itinerary places (real geography).

## To do before launch
1. Replace the stock photos and videos with the client's own media.
2. Use the client's official logo.
3. Add real testimonials, team photos and names. The current ones are marked placeholders.
4. Connect the form to email, WhatsApp or a CRM. It is a demo for now.
5. Complete legal.html (company IDs, licence, hosting).
6. Confirm the opening hours, the stats on the home page and the FAQ answers.
7. Do not reuse any file (code, text, images, video) from the other agency's site.

## Round 3: client style remarks applied
- **Footer:** new layout: logo, a big promise line and two buttons on top, links in four columns, the offers block in a card, a gradient "ZAHR CHADA" wordmark, and a rounded bottom bar (site.js + brand.css).
- **Instagram:** the reel is a tall 9:16 card in the middle, so the whole video shows; two posts sit on each side. On phones the reel comes first, at full width.
- **Restyled sections:** Stories from the road (editorial layout), The Morocco your clients will remember (Experiences cards with text over the photo), Everything you need (dark version), Four promises (about.html, dark, numbered), We are your local hands… (agencies.html, two columns with staggered cards). The home "For travel agencies" box also got a photo + quote layout.
- **"Why Zahr Chada" statement:** only the text style changed (centered, highlighted key phrases).

## Colour modes
- A two-swatch button in the header switches between **mode 1 (classic, cream)**, the default, and **mode 2 (fresh, white + light turquoise)**. The choice is saved in the browser (`zc-theme`) and applies on every page.
- Mode 2 is `html.fresh` in brand.css. It swaps `--paper` to white and `--sand` to #EAF7F8, and frames the light sections with the turquoise gradient.
- On agencies.html, "We are your local hands…" and "Everything your clients need…" use the page background in mode 1, and white / the turquoise gradient in mode 2.

## Version 2 (main) — new design + client report, sections 2 and 3
- The previous site is saved in the `version1` branch.
- New "Médina" design: `assets/css/zh-chrome.css` (colours, fonts, FR/EN/ES rules, header, footer, floating buttons; loaded on every page) and `assets/css/zh.css` (page components). Fonts: Fraunces + DM Sans.
- Tour pages and blog articles keep their design (old CSS + tour-detail.css / blog-detail.css); they only get the new header/footer, the 3 languages and the new WhatsApp numbers.
- Languages: French (main, default), English, Spanish. Texts are written `<span class="en">…</span><span class="fr">…</span><span class="es">…</span>`; a text without Spanish shows in English.
- New structure: Nos services (6 categories), Destinations, Réceptif au Maroc (agencies.html, highlighted), À propos, Blog, Contact; Omra attached to Nos services.
- SEO identity: « agence de voyages à Marrakech », « agence réceptive Maroc » in titles, descriptions, H1/chapô; Schema.org TravelAgency; hreflang fr/en/es.
- WhatsApp: +212 6 64 00 03 35 and +212 6 64 29 28 90 (the floating button offers both).
- Form: type « Agence / Tour-opérateur » shows agency name, country, estimated volume; consent checkbox; reply time under the button.
- To validate with the client: EN/ES translations, the reply time (« sous 24 heures ouvrées »), photos for Fès/Essaouira/Ouarzazate, team photo and legal information (placeholders on About and Legal notice).
