# NOVAMIRA.md — conversie-instructie naar bewerkbare WordPress/CrocoBuilder-blokken

Doel: dit template foutloos vertalen naar native, visueel bewerkbare CrocoBuilder-elementen. Novamira MCP volgt deze regels bij de omzetting. De vaste volgorde staat in AGENTS.md en luidt: eerst Global Style Tools, dan assets en basisstructuur, daarna header, footer en secties.

## 1. Design tokens naar Global Styles

Importeer css/style.css in de CrocoBuilder Global Style Tools en vertaal het :root-blok 1-op-1. Belangrijke onderscheidingen:

- --color-bg: pagina-achtergrond; --color-bg-alt: afwisselende secties; --color-surface: kaarten en panelen.
- --color-on-primary en --color-on-accent zijn tekstkleuren-op-kleur: de accentkleur is licht en vraagt dus donkere tekst. Zet nooit automatisch witte tekst op accentkleuren; gebruik altijd de on-tokens.
- --color-border is decoratief (kaarten en panelen hebben ook schaduw); betekenisdragende randen gebruiken --color-border-strong (minimaal 3:1 op wit).
- Fonts: laad zelf-gehoste woff2-bestanden uit /assets/fonts/ via de builder-optie voor eigen fonts, nooit via Google Fonts.

## 2. Berekende CSS-waarden naar builder-instellingen

Builders slaan padding en font-groottes op als vaste getallen. Vertaal bij omzetting:

- calc(var(--spacing-unit) * 1) tot 3 naar 8px, 16px en 24px; --space-section: 5rem naar 80px desktop en 48px mobiel.
- clamp()-fontgroottes: gebruik de mobiele minimale waarde en de desktop maximale waarde in de responsive instellingen van de builder (bijv. h1: 32px mobiel tot 48px desktop).

## 3. Grids naar native builder-kolommen

Auto-fit en minmax() bestaan niet in visuele builders. Tel per sectie het aantal kaart-elementen:

- 3 kaarten (article of figure) naar een 3-koloms grid op desktop en 1 kolom op mobiel.
- 2 kaarten naar 2 kolommen desktop, 1 kolom mobiel.

Zo blijft de layout voor de klant klikbaar bewerkbaar in plaats van verstopt in custom CSS.

## 4. Sectie-ankers en -labels

Elke sectie draagt een anker-id (ook de hero: id="hero") en een data-section-attribuut. Gebruik het label als naam van het bijbehorende CrocoBuilder-blok. Vertaaltabel:

- One-pager: hero, services, reviews, about, faq, contact.
- Uitgebreide pagina's: page-header (page-hero-blok), text (tekstblok), team (teamgrid), pricing (prijsblok), gallery (galerij-grid), cta (CTA-banner), posts (berichtenloop), form (zie paragraaf 5), map (kaart-embed).
- Nieuwe labels: eerst vastleggen in AGENTS.md, dan hier toevoegen.

## 5. Knoppen, navigatie, formulieren en FAQ

- Elementen met classes btn en btn--primary zijn knop-elementen (Button), geen tekstlinks; de tekstkleur komt uit --color-on-primary.
- De primaire navigatie-CTA draagt dezelfde knop-classes met compacte padding; vertaal dat naar een builder-menu waarin de CTA ook op mobiel zichtbaar blijft als knop. Submenu's maximaal één niveau diep; bij een groter menu het vaste mobiele patroon (zonder JS) overnemen in het builder-menu.
- Formulieren worden een JetFormBuilder-formulier: neem de velden één voor één over (label, naam, verplicht, type e-mail, autocomplete); de honeypot valt weg want JetFormBuilder heeft eigen spaminstellingen; de bedankpagina krijgt noindex.
- FAQ-secties (details/summary) worden een native accordion-blok; reviews (figure/blockquote) worden een quote- of testimonial-blok.

## 6. Breadcrumbs

Vanaf het tweede paginaniveau: nav.breadcrumbs (ol, laatste item actief) wordt een native breadcrumb-blok; de BreadcrumbList-JSON-LD neem je mee in de schema-instellingen.

## 7. Meertaligheid (indien van toepassing)

Taalmappen worden een meertalige plugin-setup (WPML of Polylang); vertaal de vaste UI-teksten en og:locale mee.

## 8. Volgorde van de omzetting

1. css/style.css importeren in de Global Style Tools (tokens landen dus eerst).
2. Assets uploaden naar de WordPress Media Library; pagina's en eventuele JetEngine CPT's aanmaken.
3. Header en footer als globale templates via de Theme Builder.
4. Per pagina de secties (gevonden via de data-section-attributen) omzetten naar Block-, Grid- en Link-elementen volgens de regels hierboven.
