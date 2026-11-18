# AGENTS.md — code-standaard voor deze repo

Dit bestand is de bron van waarheid voor alle AI-tools die aan deze repo werken (Mistral Code CLI, GitHub Copilot, Cursor, Vibe CLI, Cline). De instructiebestanden .github/copilot-instructions.md en .cursor/rules/ verwijzen hiernaartoe; wijzig regels dus alleen hier.

## HTML-code-basis (CrocoBuilder-ready)

1. **Semantische HTML5 zonder onnodige wrappers.** Gebruik section, header, nav, article en footer, met per onderdeel precies één container-div (Flex of Grid) erin. Dit komt 1-op-1 overeen met CrocoBuilder Block- en Grid-elementen (en met Spectra- en Divi 5-containers).
2. **Eén centraal CSS-bestand.** Alle styling zit in css/style.css. Kleuren, fonts, border-radius en spacing staan bovenaan in :root-variabelen. Elk onderdeel krijgt een duidelijke, herbruikbare BEM-class zoals .hero__title of .card. Bij omzetting importeer je dit bestand direct in CrocoBuilder Global Style Tools, waarna alles visueel bewerkbaar is.
3. **Geen Tailwind-utility-soep en geen inline styles.** Schone component-classes zetten vele malen sneller om naar visueel bewerkbare stijlregels.

## Aanvullende regels

- Kerninhoud staat altijd statisch in de HTML; de pagina moet zonder JavaScript volledig leesbaar zijn.
- FAQ's als native details/summary-elementen.
- Geen CDN-afhankelijkheden: geen scripts of fonts van derden waarvan de werking afhangt.
- Toegankelijkheid: contrast voor randen en tekst groter dan 3:1 (WCAG 1.4.11), prefers-reduced-motion respecteren, zichtbare focusstijlen.
- Sitecontent in de taal van de klant, tenzij anders gevraagd (meestal Nederlands).

## Werkwijze

- Eén klus = één branch; merge pas naar main na controle.
- Eerst een audit-prompt (alleen rapporteren, niets wijzigen), daarna een fix-prompt met diff per wijziging; niets pushen zonder akkoord.
- Nooit twee AI-tools tegelijk actief op dezelfde repo.

## CrocoBuilder-omzetting (waar van toepassing)

1. Importeer :root-variabelen en basis-classes in CrocoBuilder Global Style Tools (CSS/JSON-import of MCP).
2. Laat Novamira eerst assets naar de WordPress Media Library uploaden en de benodigde pagina's en JetEngine CPT's aanmaken.
3. Maak header en footer eerst als globale templates via de CrocoBuilder Theme Builder (MCP-koppeling), en zet daarna per pagina de HTML-secties om naar native Block-, Grid- en Link-elementen gekoppeld aan de geïmporteerde classes.
