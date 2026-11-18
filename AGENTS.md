# AGENTS.md — code-standaard voor deze repo

Dit bestand is de bron van waarheid voor alle AI-tools die aan deze repo werken (Mistral Code CLI, GitHub Copilot, Cursor, Vibe CLI, Cline, Devin, Claude, Novamira). De instructiebestanden .github/copilot-instructions.md en .cursor/rules/ verwijzen hiernaartoe; wijzig regels dus alleen hier.

## HTML-code-basis (CrocoBuilder-ready)

1. **Semantische HTML5 zonder onnodige wrappers.** Gebruik section, header, nav, article en footer, met per onderdeel precies één container-div (Flex of Grid) erin. Dit komt 1-op-1 overeen met CrocoBuilder Block- en Grid-elementen (en met Spectra- en Divi 5-containers).
2. **Eén centraal CSS-bestand met design tokens.** Alle styling zit in css/style.css. Kleuren, typografie, radius en spacing staan als tokens bovenaan in :root, inclusief de tekst-op-kleur-tokens (--color-on-primary, --color-on-accent: accentkleur is licht en vraagt donkere tekst) en de twee rand-tokens (--color-border voor decoratieve randen, --color-border-strong, minimaal 3:1, voor betekenisdragende randen). Voor een nieuwe klant pas je alléén het token-blok aan. Elk onderdeel krijgt een duidelijke, herbruikbare BEM-class.
3. **Geen Tailwind-utility-soep en geen inline styles.** Schone component-classes zetten vele malen sneller om naar visueel bewerkbare stijlregels.

## Structuurconventies

- Elke sectie krijgt een anker-id, ook de hero (id="hero"), en een data-section-attribuut. Vaste labels: de one-pager-set hero, services, reviews, about, faq, contact; voor uitgebreide pagina's aanvullend: page-header, text, team, pricing, gallery, cta, posts, form, map. Nieuwe labels voeg je eerst hier toe, met de vertaling in NOVAMIRA.md.
- Elke klikbare actie krijgt expliciete knop-classes (btn btn--primary), nooit een kale link als CTA. Dit geldt óók voor de navigatie-CTA. Tekstkleur via de on-tokens.
- Heading-structuur: precies één h1 per pagina (in de hero of een page-header); sectietitel h2, kaarttitel h3; sla geen niveaus over. Het niveau volgt de structuur, de grootte zit in de class: de 404 heeft terecht een h1 met section__title-opmaak.
- Optioneel reviews-blok tussen diensten en over: klantquotes als figure/blockquote met figcaption.
- Responsive: op smalle schermen alleen de --space-section-token overschrijven; de primaire navigatie-CTA blijft op mobiel altijd zichtbaar; navigatie wikkelt zonder horizontale scrollbalk (ook op 360px). Navigatie vanaf circa 5 items krijgt een vast mobiel patroon dat zonder JS werkt, met de CTA erbuiten zichtbaar; submenu's maximaal één niveau diep.
- Astro is bewust geen onderdeel van de v1-basis, maar een logische latere stap: dezelfde tokens en BEM-classes zijn 1-op-1 herbruikbaar met scoped component-CSS.

## Paginastructuur en paden

- Multi-pagina-sites: vaste mappenstructuur met per pagina <pagina>/index.html, namen in kebab-case.
- Zodra een site op een eigen domein draait: interne links en assets root-relatief (/css/style.css, /#contact) en links zonder .html-extensie (Pages stuurt anders elke klik via een redirect). In deze template-repo blijven de demo-paden relatief vanwege de github.io-submap.
- De actieve paginalink krijgt aria-current="page".
- Header en footer staan tussen vaste comment-markers (header:start t/m header:end, footer:start t/m footer:end) en zijn op alle pagina's identiek; wijzigingen altijd op álle pagina's doorvoeren.

## Componentregels

- **Formulieren**: alleen native HTML-formulier (method post) naar een eigen endpoint (Cloudflare Pages Function of n8n-webhook), dat zonder JS werkt en doorstuurt naar een bedankpagina met noindex. Elk veld krijgt een label for; browser-validatie via required, type="email" en autocomplete; honeypot-veld in plaats van captcha; privacyzin bij de verzendknop; akkoord-vinkje alleen als de gegevens voor meer dan beantwoorden gebruikt worden en nooit vooraf aangevinkt. BEM: form__field, form__label, form__input, form__error. Conversie: JetFormBuilder (zie NOVAMIRA.md).
- **Afbeeldingen**: altijd een img-element met width en height. Alt beschrijft wat het beeld doet; decoratieve beelden krijgen alt="". loading="lazy", behalve de hero-afbeelding (fetchpriority="high"). Formaat WebP, maximaal circa 2000px breed, bestanden in /assets/img/ met beschrijvende namen (die worden de titels in de Media Library). figure/figcaption alleen bij een inhoudelijk onderschrift. De hero-afbeelding is een img met class hero__media, nooit een CSS-achtergrond: een img-element is in een builder visueel bewerkbaar, een achtergrond niet.
- **Externe embeds** (YouTube, Maps, Calendly, widgets): klik-om-te-laden. Eerst een statische afbeelding met een gewone link naar de bron; de iframe (met title en loading="lazy") laadt pas na klik. Eigen widgets zijn een extra laag op de pagina: de HTML bevat altijd een fallback-link, het script staat in /js/ met defer. Statistieken alleen cookieloos; is er toch een consent-balk, dan een eigen lichte balk met een even zichtbare weigeren-knop.
- **Fonts en iconen**: fonts zelf gehost als woff2 in /assets/fonts/ (font-display: swap, maximaal twee families, gekoppeld aan --font-family); iconen als inline SVG met aria-hidden="true", nooit icon-fonts. Het CDN-verbod blijft van kracht.
- **Mededelingsbalk** (bijvoorbeeld vakantiesluiting): statisch als aside.notice met aria-label boven de header; de tekst staat altijd in de HTML; wegdrukken mag alleen als JS-extra.
- **Breadcrumbs** (vanaf het tweede paginaniveau): nav.breadcrumbs met ol, laatste item aria-current="page", plus een BreadcrumbList in de JSON-LD.

## Meertaligheid (alleen bij een meertalige klant)

- Per taal een map (/en/, /ro/) met eigen lang-attribuut; hreflang-links inclusief x-default op elke pagina.
- Taalwissel als gewone links met de taalnaam in die taal zelf, geen vlaggen.
- Vaste UI-teksten ("Direct naar inhoud", aria-labels, 404-tekst) en og:locale gaan mee in de vertaling. Conversie richting WPML/Polylang staat in NOVAMORA.md. [NOVAMIRA.md]
- Andertalige woorden binnen een pagina krijgen lang op het element.

## Head-checklist per pagina

- Titel: [Pagina] — [Bedrijfsnaam]
- Absolute canonical; absolute og:url; og:image 1200x630 in /assets/; og:locale; twitter:card.
- favicon.svg en favicon.ico in de root; apple-touch-icon.png 180px toevoegen.

## Placeholders, indexering en livegang

- Placeholder-notatie: alles tussen blokhaken, ook e-mailadressen en URL's in JSON-LD (mailto:[e-mailadres], [https://domein.nl/]). Zoek vóór livegang op openend blokhaakje en op het woord voorbeeld.
- Wettelijk: de footer bevat altijd bedrijfsnaam, vestigingsadres, e-mail, KvK-nummer en btw-id, plus een link naar de privacypagina (verplichte vermelding bij online dienstverlening). De privacypagina is een vaste templatepagina; definitieve teksten laten juridisch checken.
- Per klant: sitemap.xml met absolute URL's van alle indexeerbare pagina's (zonder 404 en bedankpagina); de Sitemap-regel in robots.txt activeren; _headers houdt :project.pages.dev op noindex zodat alleen het productiedomein geïndexeerd wordt.
- Relaunch: vóór het koppelen van het domein de oude URL's inventariseren (oude sitemap of crawl) en elk een 301 geven via _redirects (Cloudflare Pages) of .htaccess (eigen server).
- Pages CMS bij meerdere pagina's: per pagina een entry in .pages.yml; de klant bewerkt tekst en beelden, nooit head, header of footer.
- Go-live-checklist: geen placeholders meer; JSON-LD gevalideerd; sitemap, robots.txt en llms.txt actueel; redirects getest; .pages.yml bewust aan of uit.

## Aanvullende regels

- Kerninhoud staat altijd statisch in de HTML; de pagina moet zonder JavaScript volledig leesbaar zijn (embeds volgen de embed-regel hierboven).
- FAQ's als native details/summary-elementen.
- Geen CDN-afhankelijkheden: geen scripts of fonts van derden waarvan de werking afhangt.
- Toegankelijkheid: skip-link direct na body (href naar id="main" op main), tekstcontrast ruim boven 3:1, randen: decoratief = --color-border, betekenisdragend = --color-border-strong, prefers-reduced-motion respecteren, zichtbare focusstijlen.
- SEO: JSON-LD-blokken (LocalBusiness en FAQPage) uit dezelfde placeholders vullen als de FAQ-sectie.

## Werkwijze

- Eén klus = één branch; merge pas naar main na controle.
- Eerst een audit-prompt (alleen rapporteren, niets wijzigen), daarna een fix-prompt met diff per wijziging; niets pushen zonder akkoord.
- Nooit twee AI-tools tegelijk actief op dezelfde repo.

## CrocoBuilder-omzetting (waar van toepassing)

1. Importeer :root-tokens en basis-classes in CrocoBuilder Global Style Tools (CSS/JSON-import of MCP).
2. Laat Novamira eerst assets naar de WordPress Media Library uploaden en de benodigde pagina's en JetEngine CPT's aanmaken.
3. Maak header en footer eerst als globale templates via de CrocoBuilder Theme Builder (MCP-koppeling), en zet daarna per pagina de HTML-secties om naar native Block-, Grid- en Link-elementen gekoppeld aan de geïmporteerde classes.
4. De gedetailleerde vertaalregels staan in NOVAMIRA.md; volg die bij elke omzetting.
