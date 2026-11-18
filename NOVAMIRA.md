# NOVAMIRA.md — conversie-instructie naar bewerkbare WordPress/CrocoBuilder-blokken

Doel: dit template foutloos vertalen naar native, visueel bewerkbare CrocoBuilder-elementen. Novamira MCP volgt deze regels bij de omzetting. De vaste volgorde staat in AGENTS.md en luidt: eerst Global Style Tools, dan assets en basisstructuur, daarna de Theme Builder, en ten slotte header, footer en secties.

## 0. Vereiste invoer

- **css/style.css is verplichte invoer.** Zonder dat bestand blijven berekende waarden (calc/clamp) onopgelost: bedenk ze niet, maar laat ze open tot de CSS er is. Reken vaste waarden altijd uit de werkelijke tokens in het aangeleverde bestand.
- **Inhoud is geen onderdeel van de conversie.** Ontbrekende bedrijfsgegevens, taalkeuzes, dienstnamen, FAQ-antwoorden of formuliervelden blijven [placeholders]; de converter verzint nooit inhoud.

## 1. Design tokens naar Global Styles

Importeer css/style.css in de CrocoBuilder Global Style Tools en vertaal het :root-blok 1-op-1. Belangrijke onderscheidingen:

- --color-bg: pagina-achtergrond; --color-bg-alt: afwisselende secties; --color-surface: kaarten en panelen.
- --color-on-primary en --color-on-accent zijn tekstkleuren-op-kleur: de accentkleur is licht en vraagt dus donkere tekst. Zet nooit automatisch witte tekst op accentkleuren; gebruik altijd de on-tokens.
- --color-border is decoratief; betekenisdragende randen gebruiken --color-border-strong (minimaal 3:1 op wit).
- Fonts: zelf gehoste woff2-bestanden uit /assets/fonts/ meenemen in de Global Styles (font-display: swap, maximaal twee families).

## 2. Berekende CSS-waarden naar builder-instellingen

Builders slaan padding en font-groottes op als vaste getallen. Reken elke waarde uit het aangeleverde css/style.css; de getallen hieronder gelden voor de standaard-tokens en wijken af zodra de klant het :root-blok aanpast:

- calc(var(--spacing-unit) * 1) tot 3 wordt 8px, 16px en 24px (bij --spacing-unit: 8px); --space-section: 5rem wordt 80px desktop en 48px mobiel.
- clamp()-fontgroottes: gebruik de mobiele minimale waarde en de desktop maximale waarde in de responsive instellingen van de builder (bijv. h1: 32px mobiel tot 48px desktop).

## 3. Grids naar native builder-kolommen

Auto-fit en minmax() kunnen niet als waarde in de invoervelden van een visuele builder; CrocoBuilder Grid ondersteunt wél een handmatige kolomdefinitie via CSS Grid-sporen. Tel per sectie het aantal kaart-elementen en zet de kolommen handmatig:

- 3 kaarten (article of figure) naar een 3-koloms grid op desktop en 1 kolom op mobiel.
- 2 kaarten naar 2 kolommen desktop, 1 kolom mobiel.

## 4. Secties en data-section-attributen

Elke sectie draagt een anker-id (ook de hero: id="hero") én een **data-section-attribuut** met het sectielabel. Gebruik het label als naam van het bijbehorende CrocoBuilder-blok. Elke sectie wordt een **Block met tag section**, met het oorspronkelijke id, het data-section-attribuut en de classes als blokattributen; het "data-section-label" uit oudere versies van dit bestand bestaat niet in de HTML. Kaarten binnen een sectie komen in een Grid-element, elke kaart apart als Block met tag article (of figure). Vaste labels en hun vertaling:

- hero, services, reviews, about, faq, contact: like-for-like omzetten.
- page-header: paginakop-blok.
- text: tekstblok (paragraafsectie).
- team: personeels-/team-grid (afbeelding met naam en rol).
- pricing: prijzentabel of prijskaarten-grid.
- gallery: afbeeldingen-grid met lightbox.
- cta: CTA-banner-blok (achtergrondkleur, kop, link).
- posts: blog-/berichtengrid (JetEngine CPT-loop indien regel 7 dat voorschrijft).
- form: JetFormBuilder-formulier, geplaatst volgens regel 5.
- map: kaart-blok (embed volgens de klik-om-te-laden-regel).

## 5. Knoppen (Link), navigatie, FAQ (Collection+Accordion) en formulieren (JetFormBuilder)

- CrocoBuilder kent géén apart Button- of Form-element: elementen met classes btn en btn--primary worden **Link-elementen** met die classes; de tekstkleur komt uit --color-on-primary. Een submitknoop binnen een formulier hoort bij het formulier zelf (JetFormBuilder).
- Navigatie-CTA: pas de btn-classes toe op het WordPress-menu-item (extra CSS-klassen), of plaats de CTA als aparte Link-element naast het Nav Menu-element; op mobiel blijft de CTA altijd zichtbaar als knop. Submenu's maximaal één niveau diep.
- FAQ-secties (details/summary) worden een **Collection-element met gedrag Accordion** (Accordion is een gedrag van Collection, geen eigen element): leg vast welk item bij start open staat en of meerdere items tegelijk open kunnen.
- Reviews (figure/blockquote) worden een quote- of testimonial-blok.
- Formulieren zijn géén CrocoBuilder-element: bouw het formulier in **JetFormBuilder** en plaats het via het JetForm-blok of de JetFormBuilder-shortcode. Velden met labels, browser-validatie, honeypot als verborgen veld, privacyzin en (indien van toepassing) een niet-vooraf-aangevinkt akkoordveld. Verwerken gebeurt via de bestaande n8n-webhook of Forms-integratie, zonder capture-diensten van derden.

## 6. Externe inhoud en taal

- Embeds (YouTube, Maps, Calendly) volgens de klik-om-te-laden-regel: statische link naar de bron, de iframe laadt pas na klik, altijd met title en loading="lazy".
- Statistieken blijven cookieloos: geen cookie-consent-plugin nodig.
- Meertalige sites worden met WPML of Polylang omgezet; taalwissel als tekstlinks, hreflang's blijven gevuld.

## 7. Wanneer een JetEngine-CPT?

- Statische, eenmalige kaarten op een one-pager blijven statische CrocoBuilder-elementen.
- Maak pas een JetEngine-CPT met velden en Listing Grid als items **afzonderlijk beheerd, hergebruikt of op archiefpagina's getoond** moeten worden (bijv. blogposts, teamleden, portfolio). Verzonnen CPT's voor drie statische dienstkaarten zijn fout.

## 8. Volgorde van de omzetting

1. css/style.css importeren in de Global Style Tools (tokens landen dus eerst).
2. Assets uploaden naar de WordPress Media Library (beschrijvende bestandsnamen worden de mediatitel); pagina's aanmaken; JetEngine-CPT's alléén indien regel 7 dat voorschrijft.
3. In de CrocoBuilder **Theme Builder eerst het paginatemplate (of conditieknooppunt) aanmaken en de weergaveconditie instellen**.
4. Header en footer bouwen en aan dat template toewijzen.
5. De body opbouwen: per pagina de secties (gevonden via de data-section-attributen) omzetten volgens de regels hierboven.
