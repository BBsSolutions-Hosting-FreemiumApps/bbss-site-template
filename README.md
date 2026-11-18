# BBs Site Template

Starter-template voor alle BBs HTML-sites, gebouwd volgens de eigen code-standaard met maximale omzetsnelheid richting WordPress/CrocoBuilder. Nieuw project of nieuwe klant: klik **Use this template** bovenaan en noem de repo naar de site.

## Structuur

- index.html — semantische one-pager (hero, diensten, over, FAQ, contact); placeholders tussen [blokhaken] vervangen
- css/style.css — één centraal stijlblad; alle kleuren, typografie en spacing in :root, component-classes volgens BEM
- AGENTS.md — de code-standaard als bron van waarheid voor alle AI-tools (Copilot, Cursor, Mistral Code CLI, Cline, Vibe)
- .github/copilot-instructions.md en .cursor/rules/ — verwijzen naar AGENTS.md
- .devcontainer/ — Codespaces werkt meteen; preview via python3 -m http.server 8000
- .pages.yml.example — voorbeeldconfig voor Pages CMS; hernoemen naar .pages.yml en de GitHub App installeren om de site klantbewerkbaar te maken
- llm.txt, robots.txt, 404.html

## Workflow per nieuwe site

1. Use this template, repo genoemd naar de klant of site.
2. Cloudflare Pages koppelen via de GitHub Git-integratie: main is productie, elke branch of PR krijgt een eigen preview-URL.
3. Domein koppelen in de Cloudflare DNS.
4. Optioneel: .pages.yml activeren, Pages CMS GitHub App installeren en de klant per e-mail uitnodigen.
5. Later richting WordPress? Volg de CrocoBuilder-workflow in AGENTS.md: eerst Global Style Tools, dan Novamira voor assets en basisstructuur, daarna MCP voor header, footer en secties.

## AI-werkafspraken

Alle tools lezen AGENTS.md. Nooit twee tools tegelijk op dezelfde repo. Eerst een audit, daarna een fix, push pas na akkoord.
