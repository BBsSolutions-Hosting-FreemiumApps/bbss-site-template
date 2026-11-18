# AGENTS.md — code-standaard voor deze repo

Dit bestand is de bron van waarheid voor alle AI-tools die aan deze repo werken (Mistral Code CLI, GitHub Copilot, Cursor, Vibe CLI, Cline, Novamira). De instructiebestanden .github/copilot-instructions.md en .cursor/rules/ verwijzen hiernaartoe; wijzig regels dus alleen hier.

## HTML-code-basis (CrocoBuilder-ready)

1. **Semantische HTML5 zonder onnodige wrappers.** Gebruik section, header, nav, article en footer, met per onderdeel precies één container-div (Flex of Grid) erin. Dit komt 1-op-1 overeen met CrocoBuilder Block- en Grid-elementen (en met Spectra- en Divi 5-containers).
2. **Eén centraal CSS-bestand met design tokens.** Alle styling zit in css/style.css. Kleuren, typografie, radius en spacing staan als tokens bovenaan in :root; voor een nieuwe klant pas je alléén dat token-blok aan. Elk onderdeel krijgt een duidelijke, herbruikbare BEM-class zoals .hero__ title of .card. Bij omzetting importeer je dit bestand direct in CrocoBuilder Global Style Tools, waarna alles visueel bewerkbaar is.
3. **Geen Tailwind-utility-soep en geen inline styles.** Schone component-classes zetten vele malen sneller om naar visueel bewerkbare stijlregels.

## Structuurconventies

- Elke sectie krijgt een anker-id én een data-section-label: hero, services, reviews, about, faq, contact. Daaraan koppel je sectie-presets, Astro-componenten of Novamira-omzettingen.
- Elke klikbare actie krijgt expliciete knop-classes (btn btn--primary), nooit een kale link als CTA: builders herkennen zo direct een knop-element in plaats van een tekstlink.
- Optioneel reviews-blok tussen diensten en over: klantquotes als figure/blockquote met figcaption. Weglaten mag zonder de flow te breken.
- mobiel: navigatie moet op 360px breed netjes wrappen zonder horizontale scrollbalk.

## Aanvullende regels

- Kerninhoud staat altijd statisch in de HTML; de pagina moet zonder JavaScript volledig leesbaar zijn.
- FAQ's als native details/summary-elementen.
- Geen CDN-afhankelijkheden: geen scripts of fonts van derden waarvan de werking afhangt.
- Toegankelijkheid: skip-link direct na body (href naar id="main" op main), contrast groter dan 3:1 (WCAG 1.4.11), prefers-reduced-motion respecteren, zichtbare focusstijlen.
- SEO: JSON-LD-blokken (LocalBusiness en FAQPage) uit dezelfde placeholders vullen als de FAQ-sectie; meta description en og-tags bijwerken.

## Werkwijze

- Eén klus = één branch; merge pas naar main na controle.
- Eerst een audit-prompt (alleen rapporteren, niets wijzigen), daarna een fix-prompt met diff per wijziging; niets pushen zonder akkoord.
- Nooit twee AI-tools tegelijk actief op dezelfde repo.

## CrocoBuilder-omzetting (waar van toepassing)

1. Importeer :root-tokens en basis-classes in CrocoBuilder Global Style Tools (CSS/JSON-import of MCP).
2. Laat Novamira eerst assets naar de WordPress Media Library uploaden en de benodigde pagina's en JetEngine CPT's aanmaken.
3. Maak header en footer eerst als globale templates via de CrocoBuilder Theme Builder (MCP-koppeling), en zet daarna per pagina de HTML-secties om naar native Block-, Grid- en Link-elementen gekoppeld aan de geïmporteerde classes.
