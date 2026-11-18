# AGENTS.md — code-standaard voor deze repo (v3)

Dit bestand is de bron van waarheid voor alle AI-tools die aan deze repo werken (Mistral Code CLI, GitHub Copilot, Cursor, Vibe CLI, Cline, Devin, Novamira). De instructiebestanden .github/copilot-instructions.md en .cursor/rules/ verwijzen hiernaartoe; wijzig regels dus alleen hier.

## HTML-code-basis (CrocoBuilder-ready)

1. **Semantische HTML5 zonder onnodige wrappers.** Gebruik section, header, nav, article en footer, met per onderdeel precies één container-div (Flex of Grid) erin. Dit komt 1-op-1 overeen met CrocoBuilder Block- en Grid-elementen (en met Spectra- en Divi 5-containers).
2. **Eén centraal CSS-bestand met design tokens.** Alle styling zit in css/style.css. Kleuren, typografie, radius en spacing staan als tokens bovenaan in :root, inclusief de tekst-op-kleur-tokens (--color-on-primary, --color-on-accent) en de rand-tokens (--color-border decoratief, --color-border-strong minimaal 3:1 voor betekenisdragende randen). Voor een nieuwe klant pas je alléén het token-blok aan. BEM-classes.
3. **Geen Tailwind-utility-soep en geen inline styles.**

## Paginastructuur

- Pagina's liggen in mappen: /pagina/index.html, namen in kebab-case.
- Interne links zijn root-relatief en zonder .html-extensie: /css/style.css, /contact, /#contact. Een anker op een andere pagina heet /#contact, niet #contact.
- De actieve navigatielink krijgt aria-current="page".
- Header en footer staan identiek op elke pagina tussen commentaarmarkers (header:start/end en footer:start/end); bij elke header- of footerwijziging alle pagina's meenemen (structurele oplossing blijft Astro voor later).
- Elke sectie krijgt een anker-id (ook de hero) en een data-section-attribuut uit de vaste lijst: hero, services, reviews, about, faq, contact, page-header, text, team, pricing, gallery, cta, posts, form, map. Nieuwe labels eerst hier vastleggen.
- Heading-structuur: precies één h1 per pagina, in de hero of in een .page-header. Sectietitel h2, kaarttitel h3, geen niveaus overslaan. Het niveau volgt de structuur, de grootte komt uit de class.
- Navigatie met 5 of meer items krijgt een vast menupatroon dat zonder JS werkt, met de CTA erbuiten zichtbaar; submenu's maximaal één niveau diep.

## Contentblokken

- **Formulieren:** eigen endpoint (Pages Function of n8n-webhook), POST, functioneert zonder JavaScript, stuurt door naar een bedankpagina met noindex. Elk veld heeft een label for, browser-validatie (required, type="email", autocomplete) en een verborgen honeypot in plaats van captcha. Bij de verzendknop een link naar de privacyverklaring; een akkoord-vinkje alleen als de gegevens voor meer dan beantwoorden gebruikt worden en nooit vooraf aangevinkt. BEM: .form__field, .form__label, .form__input, .form__error.
- **Afbeeldingen:** altijd een img met width en height. Alt-tekst beschrijft wat het beeld doet; decoratieve beelden krijgen alt="". loading="lazy", behalve de hero (fetchpriority="high", class hero__media). WebP, maximaal circa 2000px breed, in /assets/img/ met beschrijvende bestandsnamen (die worden de titels in de Media Library). figure/figcaption alleen bij een echt inhoudelijk onderschrift.
- **Externe embeds** (YouTube, Maps, Calendly, widgets): klik-om-te-laden. Eerst een statische afbeelding of link naar de bron, pas na een klik de iframe laden (met title en loading="lazy"). Eigen widgetscripts staan in /js/ met defer en de HTML bevat altijd een fallback-link zonder JS. Statistieken alleen cookieloos.
- **Mededelingsbalk:** statisch boven de header (aside.notice), tekst altijd zichtbaar in de HTML; weghalen alleen als JS-extra.

## Head en vindbaarheid (per pagina)

- Title-patroon: [Pagina] — [Bedrijfsnaam].
- Absolute canonical, absolute og:url en og:image (1200x630, in /assets/), og:locale en twitter:card per pagina.
- In de root staan favicon.svg, favicon.ico en apple-touch-icon (180px).
- JSON-LD (LocalBusiness, FAQPage en事件ueel BreadcrumbList) uit dezelfde placeholders vullen.
- Per klant een sitemap.xml met absolute URL's van alle indexeerbare pagina's (geen 404 of bedankpagina's); de Sitemap-regel in robots.txt aan; het meegeleverde _headers-bestand zet X-Robots-Tag: noindex op de *.pages.dev-host (dubbele content met het klantdomein voorkomen).
- llm.txt bijwerken bij elke nieuwe pagina.
- **Relaunch:** vóór het koppelen van het domein de oude URLs inventariseren (oude sitemap of crawl) en elk een 301 geven in _redirects (Cloudflare Pages); .htaccess alleen bij hosting op de eigen server.

## Wettelijk en per klant

- De footer bevat altijd bedrijfsnaam, vestigingsadres, e-mail, KvK-nummer en btw-id, plus een link naar /privacy/. De privacypagina is een vaste templatepagina met placeholders; definitieve teksten door een juridische check halen.
- Meertalig (bij eerste meertalige klant uitwerken): taalmappen /en/, /ro/; per pagina het juiste lang-attribuut; hreflang-links inclusief x-default; taalwissel met taalnamen in de eigen taal, geen vlaggen.

## Consistentie en go-live

- Placeholder-notatie: alle invulinstanties tussen [ en ], inclusief e-mailadressen en URL's; het woord "voorbeeld" is verboden.
- **Go-live-checklist:** geen [ meer in de bestanden; JSON-LD gevalideerd; sitemap, robots.txt en llm.txt bijgewerkt; redirects getest; .pages.yml bewust aan of uit; mobiele preview gecheckt op lanceerbreedte.
- Breadcrumbs vanaf het tweede navigatieniveau: nav.breadcrumbs met ol, laatste item aria-current="page", plus BreadcrumbList in de JSON-LD.
- Fonts zelf gehost als woff2 in /assets/fonts/ met font-display: swap, maximaal twee families gekoppeld aan --font-family; iconen als inline SVG met aria-hidden, nooit icon-fonts.
- Pages CMS: per bewerkbare pagina een entry in .pages.yml; de klant mag tekst en beelden aanpassen, geen head, header of footer.

## Responsive en toegankelijkheid

- Op smalle schermen alleen de --space-section-token overschrijven; de navigatie-CTA blijft op mobiel altijd zichtbaar; geen horizontale scrollbalk, ook niet op 360px.
- Skip-link direct na body (href naar id="main" op main); tekstcontrast ruim boven 3:1; randen: decoratief = --color-border, betekenisdragend = --color-border-strong (minimaal 3:1); prefers-reduced-motion respecteren; zichtbare focusstijlen.

## Werkwijze

- Eén klus = één branch; merge pas naar main na controle.
- Eerst een audit (alleen rapporteren), daarna een fix met diff per wijziging; niets pushen zonder akkoord.
- Nooit twee AI-tools tegelijk actief op dezelfde repo.

## CrocoBuilder-omzetting (waar van toepassing)

1. Importeer :root-tokens en basis-classes in CrocoBuilder Global Style Tools (CSS/JSON-import of MCP).
2. Laat Novamira eerst assets naar de WordPress Media Library uploaden en de benodigde pagina's en JetEngine CPT's aanmaken.
3. Maak header en footer eerst als globale templates via de CrocoBuilder Theme Builder (MCP-koppeling), en zet daarna per pagina de HTML-secties om naar native Block-, Grid- en Link-elementen gekoppeld aan de geïmporteerde classes.
4. De gedetailleerde vertaalregels staan in NOVAMIRA.md; volg die bij elke omzetting.
