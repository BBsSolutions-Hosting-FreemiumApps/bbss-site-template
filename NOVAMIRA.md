# NOVAMIRA.md — conversie-instructie naar bewerkbare WordPress/CrocoBuilder-blokken

Doel: dit template foutloos vertalen naar native, visueel bewerkbare CrocoBuilder-elementen. Novamira MCP volgt deze regels bij de omzetting. De vaste volgorde staat in AGENTS.md en luidt: eerst Global Style Tools, dan assets en basisstructuur, daarna header, footer en secties.

## 1. Design tokens naar Global Styles

Importeer css/style.css in de CrocoBuilder Global Style Tools en vertaal het :root-blok 1-op-1. Belangrijke onderscheidingen:

- --color-bg: pagina-achtergrond; --color-bg-alt: afwisselende secties; --color-surface: kaarten en panelen.
- --color-on-primary en --color-on-accent zijn tekstkleuren-op-kleur: de accentkleur is licht en vraagt dus donkere tekst. Zet nooit automatisch witte tekst op accentkleuren; gebruik altijd de on-tokens.
- --color-border is decoratief; betekenisdragende randen gebruiken --color-border-strong (minimaal 3:1 op wit).
- Fonts: zelf gehoste woff2-bestanden uit /assets/fonts/ meenemen in de Global Styles (font-display: swap, maximaal twee families).

## 2. Berekende CSS-waarden naar builder-instellingen

Builders slaan padding en font-groottes op als vaste getallen. Vertaal bij omzetting:

- calc(var(--spacing-unit) * 1) tot 3 naar 8px, 16px en 24px; --space-section: 5rem naar 80px desktop en 48px mobiel.
- clamp()-fontgroottes: gebruik de mobiele minimale waarde en de desktop maximale waarde in de responsive instellingen van de builder (bijv. h1: 32px mobiel tot 48px desktop).

## 3. Grids naar native builder-kolommen

Auto-fit en minmax() bestaan niet in visuele builders. Tel per sectie het aantal kaart-elementen:

- 3 kaarten (article of figure) naar een 3-koloms grid op desktop en 1 kolom op mobiel.
- 2 kaarten naar 2 kolommen desktop, 1 kolom mobiel.

## 4. Sectie-ankers en -labels

Elke sectie draagt een anker-id (ook de hero: id="hero") én een data-section-attribuut met het sectielabel. Gebruik het label als naam van het bijbehorende CrocoBuilder-blok. Vaste labels en hun vertaling:

- hero, services, reviews, about, faq, contact: like-for-like omzetten naar Block/Grid/Link-elementen.
- page-header: paginakop-blok.
- text: tekstblok (paragraafsectie).
- team: personeels-/team-grid (afbeelding met naam en rol).
- pricing: prijzentabel of prijskaarten-grid.
- gallery: afbeeldingen-grid met lightbox.
- cta: CTA-banner-blok (achtergrondkleur, kop, knop).
- posts: blog-/berichtengrid (JetEngine CPT-loop indien van toepassing).
- form: JetFormBuilder-formulier (zie regel 5).
- map: kaart-blok (embed volgens de klik-om-te-laden-regel).

## 5. Knoppen, navigatie, FAQ en formulieren

- Elementen met classes btn en btn--primary zijn knop-elementen (Button), geen tekstlinks; de tekstkleur komt uit --color-on-primary.
- De primaire navigatie-CTA draagt eveneens de knop-classes met compacte padding; de CTA blijft in het builder-menu op mobiel zichtbaar als knop. Submenu's maximaal één niveau diep.
- FAQ-secties (details/summary) worden een native accordion-blok; reviews (figure/blockquote) worden een quote- of testimonial-blok.
- Formulieren worden JetFormBuilder-formuliers: velden met labels, browser-validatie, honeypot mee als verborgen veld, privacyzin en (indien van toepassing) een niet-vooraf-aangevinkt akkoordveld. Verwerken gebeurt via de bestaande n8n-webhook of Forms-integratie, zonder capture-diensten van derden.

## 6. Externe inhoud en taal

- Embeds (YouTube, Maps, Calendly) volgens de klik-om-te-laden-regel: statische link naar de bron, de iframe laadt pas na klik, altijd met title en loading="lazy".
- Statistieken blijven cookieloos: geen cookie-consent-plugin nodig.
- Meertalige sites worden met WPML of Polylang omgezet; taalwissel als tekstlinks, hreflang's blijven gevuld.

## 7. Volgorde van de omzetting

1. css/style.css importeren in de Global Style Tools (tokens landen dus eerst).
2. Assets uploaden naar de WordPress Media Library (beschrijvende bestandsnamen worden de mediatitel); pagina's en eventuele JetEngine CPT's aanmaken.
3. Header en footer als globale templates via de Theme Builder.
4. Per pagina de secties (gevonden via de data-section-labels) omzetten naar Block-, Grid- en Link-elementen volgens de regels hierboven.
