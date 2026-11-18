# AGENTS.md — code-standaard voor deze repo

Dit bestand is de bron van waarheid voor alle AI-tools die aan deze repo werken (Mistral Code CLI, GitHub Copilot, Cursor, Vibe CLI, Cline, Novamira). De instructiebestanden .github/copilot-instructions.md en .cursor/rules/ verwijzen hiernaartoe; wijzig regels dus alleen hier.

## HTML-code-basis (CrocoBuilder-ready)

1. **Semantische HTML5 zonder onnodige wrappers.** Gebruik section, header, nav, article en footer, met per onderdeel precies één container-div (Flex of Grid) erin. Dit komt 1-op-1 overeen met CrocoBuilder Block- en Grid-elementen (en met Spectra- en Divi 5-containers).
2. **Eén centraal CSS-bestand met design tokens.** Alle styling zit in css/style.css. Kleuren, typografie, radius en spacing staan als tokens bovenaan in :root, inclusief de tekst-op-kleur-tokens (--color-on-primary, --color-on-accent: accentkleur is licht en vraagt donkere tekst) en de twee rand-tokens (--color-border voor decoratieve randen, --color-border-strong, minimaal 3:1, voor betekenisdragende randen). Voor een nieuwe klant pas je alléén het token-blok aan. Elk onderdeel krijgt een duidelijke, herbruikbare BEM-class. Bij omzetting importeer je dit bestand direct in CrocoBuilder Global Style Tools, waarna alles visueel bewerkbaar is.
3. **Geen Tailwind-utility-soep en geen inline styles.** Schone component-classes zetten vele malen sneller om naar visueel bewerkbare stijlregels.

## Structuurconventies

- Elke sectie krijgt een anker-id, ook de hero (id="hero"), én een data-section-attribuut met het sectielabel: data-section="hero|services|reviews|about|faq|contact". Daaraan koppel je sectie-presets of Novamira-omzettingen.
- Elke klikbare actie krijgt expliciete knop-classes (btn btn--primary), nooit een kale link als CTA: builders herkennen zo direct een knop-element in plaats van een tekstlink. Dit geldt óók voor de navigatie-CTA. Tekstkleur via de on-tokens.
- Optioneel reviews-blok tussen diensten en over: klantquotes als figure/blockquote met figcaption. Weglaten mag zonder de flow te breken.
- Responsive: op smalle schermen alleen de --space-section-token overschrijven (geen losse selectors); de primaire navigatie-CTA blijft op mobiel altijd zichtbaar en de navigatie wikkelt zonder horizontale scrollbalk (ook op 360px).
- Astro is bewust geen onderdeel van de v1-basis, maar een logische latere stap: dezelfde tokens en BEM-classes zijn 1-op-1 herbruikbaar met scoped component-CSS.

## Aanvullende regels

- Kerninhoud staat altijd statisch in de HTML; de pagina moet zonder JavaScript volledig leesbaar zijn.
- FAQ's als native details/summary-elementen.
- Geen CDN-afhankelijkheden: geen scripts of fonts van derden waarvan de werking afhangt.
- Toegankelijkheid: skip-link direct na body (href naar id="main" op main), tekstcontrast ruim boven 3:1, randen: decoratief = --color-border, betekenisdragend = --color-border-strong (minimaal 3:1), prefers-reduced-motion respecteren, zichtbare focusstijlen.
- SEO: JSON-LD-blokken (LocalBusiness en FAQPage) uit dezelfde placeholders vullen als de FAQ-sectie; meta description en og-tags bijwerken.

## Werkwijze

- Eén klus = één branch; merge pas naar main na controle.
- Eerst een audit-prompt (alleen rapporteren, niets wijzigen), daarna een fix-prompt met diff per wijziging; niets pushen zonder akkoord.
- Nooit twee AI-tools tegelijk actief op dezelfde repo.

## CrocoBuilder-omzetting (waar van toepassing)

1. Importeer :root-tokens en basis-classes in CrocoBuilder Global Style Tools (CSS/JSON-import of MCP).
2. Laat Novamira eerst assets naar de WordPress Media Library uploaden en de benodigde pagina's en JetEngine CPT's aanmaken.
3. Maak header en footer eerst als globale templates via de CrocoBuilder Theme Builder (MCP-koppeling), en zet daarna per pagina de HTML-secties om naar native Block-, Grid- en Link-elementen gekoppeld aan de geïmporteerde classes.
4. De gedetailleerde vertaalregels (tokens, clamp- en calc-waarden, grid-kolommen, knoppen, accordion) staan in NOVAMIRA.md; volg die bij elke omzetting.
