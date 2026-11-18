# NOVAMIRA.md — conversie-instructie naar bewerkbare WordPress/CrocoBuilder-blokken

Doel: dit template foutloos vertalen naar native, visueel bewerkbare CrocoBuilder-elementen. Novamira MCP volgt deze regels bij de omzetting. De vaste volgorde staat in AGENTS.md en luidt: eerst Global Style Tools, dan assets en basisstructuur, daarna header, footer en secties.

## 1. Design tokens naar Global Styles

Importeer css/style.css in de CrocoBuilder Global Style Tools en vertaal het :root-blok 1-op-1. Belangrijke onderscheidingen:

- --color-bg: pagina-achtergrond; --color-bg-alt: afwisselende secties; --color-surface: kaarten en panelen.
- --color-on-primary en --color-on-accent zijn tekstkleuren-op-kleur: de accentkleur is licht en vraagt dus donkere tekst. Zet nooit automatisch witte tekst op accentkleuren; gebruik altijd de on-tokens.
- --color-border is decoratief (kaarten en panelen hebben ook schaduw); betekenisdragende randen gebruiken --color-border-strong (minimaal 3:1 op wit).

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

Elke sectie draagt een anker-id (ook de hero: id="hero") én een data-section-attribuut met het sectielabel: data-section="hero|services|reviews|about|faq|contact". Gebruik het label als naam van het bijbehorende CrocoBuilder-blok (en eventueel als sectie-preset), zodat de omzetting voorspelbaar en herhaalbaar is.

## 5. Knoppen, navigatie en FAQ

- Elementen met classes btn en btn--primary zijn knop-elementen (Button), geen tekstlinks; de tekstkleur komt uit --color-on-primary.
- De primaire navigatie-CTA draagt eveneens de knop-classes (btn btn--primary) met compacte padding in de navigatie; vertaal dat naar een builder-menu waarin de CTA ook op mobiel zichtbaar blijft als knop.
- FAQ-secties (details/summary) worden een native accordion-blok; reviews (figure/blockquote) worden een quote- of testimonial-blok.

## 6. Volgorde van de omzetting

1. css/style.css importeren in de Global Style Tools (tokens landen dus eerst).
2. Assets uploaden naar de WordPress Media Library; pagina's en eventuele JetEngine CPT's aanmaken.
3. Header en footer als globale templates via de Theme Builder.
4. Per pagina de secties (gevonden via de data-section-attributen) omzetten naar Block-, Grid- en Link-elementen volgens de regels hierboven.
