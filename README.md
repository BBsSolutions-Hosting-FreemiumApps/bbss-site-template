# BBs Site Template — volledige documentatie

Dit is het uitgebreide dossier van het starter-template voor BBs HTML-sites. De korte gebruiksaanwijzing staat op **main**; deze docs-branch (readme) houdt nieuwe sites schoon, want **Use this template kopieert alleen de default branch**.

## Waarom dit template

De basis volgt drie pijlers (CrocoBuilder-ready):

1. **Semantische HTML5 zonder onnodige wrappers** — section, header, nav, article en footer; secties, header en footer krijgen precies één .container voor de contentbreedte, met daarbinnen alleen een extra Flex- of Grid-div waar de layout dat vereist (.cards, .reviews, .faq). Komt overeen met CrocoBuilder Block- en Grid-elementen (en Spectra/Divi 5).
2. **Eén centraal CSS-bestand** — alle kleuren, fonts, radius en spacing bovenaan in :root; elk onderdeel een herbruikbare BEM-class. Importeer dit bestand in CrocoBuilder Global Style Tools en alles is visueel bewerkbaar.
3. **Geen Tailwind-utility-soep of inline styles** — schone component-classes zetten veel sneller om naar visueel bewerkbare stijlregels.

## Structuur, bestand voor bestand

- **index.html** — semantische one-pager (hero, diensten, over, FAQ als native details/summary, contact). Vervang de placeholders tussen [blokhaken] door de echte content.
- **css/style.css** — één centraal stijlblad: :root-variabelen bovenaan, BEM-classes (blok__element--modifier), basisstijlen voor header/nav/hero/secties/kaarten/FAQ/knoppen/footer.
- **AGENTS.md** — de code-standaard als bron van waarheid voor alle AI-tools (zie hieronder).
- **.github/copilot-instructions.md** en **.cursor/rules/** — verwijzen alleen naar AGENTS.md; regels wijzig je dus op één plek.
- **.devcontainer/devcontainer.json** — Codespaces opent meteen met een preview-poort (8000).
- **.pages.yml.example** — Pages CMS-config voor klantbewerkingen; hernoemen naar .pages.yml en de GitHub App installeren (schema checken op pagescms.org/docs/configuration/).
- **llm.txt** — korte omschrijving van de site voor AI-assistenten en vindbaarheid.
- **robots.txt**, **404.html** (noindex, linkt terug naar start), **.gitignore**.

## Nieuwe site starten, stap voor stap

1. Op de template-repo: **Use this template** -> repo vernoemen naar klant of site.
2. Repo naar Cloudflare Pages: Dashboard -> Workers & Pages -> Create -> Pages -> Connect to Git. Build-commando: geen; output-map: leeg (platte HTML). Production branch: main.
3. Elke branch of PR krijgt automatisch een preview-URL; alleen main gaat naar productie.
4. Custom domein: in de Cloudflare DNS een CNAME naar [project].pages.dev, of de domein-koppeling in het Pages-project.
5. Optioneel Pages CMS (klant bewerkt zelf): .pages.yml.example hernoemen naar .pages.yml, Pages CMS GitHub App op de repo installeren, klant per e-mail uitnodigen als collaborator. Content en media mag de klant; opbouw en config blijven bij Ben.

Preview in Codespaces (of lokaal): python3 -m http.server 8000 en poort 8000 openen.

Later richting WordPress? Volg de omzet-workflow hieronder.

## Omzetting naar WordPress/CrocoBuilder

1. **Design system eerst**: importeer het volledige css/style.css (:root-tokens én álle component-classes) in CrocoBuilder Global Style Tools (CSS/JSON-import of MCP) zodat styling direct visueel bewerkbaar is.
2. **Assets en basisstructuur via Novamira**: afbeeldingen naar de WordPress Media Library, daarna pagina's en eventuele JetEngine CPT's aanmaken.
3. **Header, footer en secties via MCP**: header en footer eerst als globale templates via de CrocoBuilder Theme Builder, daarna per pagina de HTML-secties omzetten naar native Block-, Grid- en Link-elementen gekoppeld aan de geïmporteerde classes.

## AI-werkafspraken

- **AGENTS.md** is de enige bron van waarheid voor de code-standaard; Mistral Code CLI, GitHub Copilot, Cursor, Vibe CLI, Cline, Devin en Novamira lezen die.
- Nooit twee AI-tools tegelijk op dezelfde repo.
- Eerst een audit (alleen rapporteren), daarna een fix met diff per wijziging; niets pushen zonder akkoord.
- Eén klus = één branch; merge pas na controle.

## Snel branchen (zoals deze readme-branch)

Web: klik op de branch-dropdown linksboven, typ de naam, kies Create branch from main.
Terminal: git checkout -b [naam] en git push -u origin [naam].
