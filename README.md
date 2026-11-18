# BBs Site Template

Starter-template voor alle BBs HTML-sites: semantische HTML5, één centraal CSS-bestand met :root-variabelen en BEM-classes, en maximale omzetsnelheid richting WordPress/CrocoBuilder.

Nieuwe site of klant: klik **Use this template** bovenaan en noem de repo naar de site.

## Snelstart

1. Use this template -> repo naar de klant of site vernoemen.
2. Koppel de repo aan Cloudflare Pages via de GitHub Git-integratie: main = productie, elke branch of PR krijgt een eigen preview-URL.
3. Domein koppelen in de Cloudflare DNS.
4. Optioneel: .pages.yml.example hernoemen naar .pages.yml, de Pages CMS GitHub App installeren en de klant per e-mail uitnodigen als collaborator.

Voor een snelle preview van dit template zelf kan ook GitHub Pages (workflow: Static HTML). Let op: een private repo publiceert dan een openbare site; echte klantsites altijd via Cloudflare Pages uitrollen.

## Meer weten

- Volledige documentatie en werkwijze: branch **readme** (Use this template kopieert alleen main, dus deze splitsing vervuilt nieuwe sites niet)
- Code-standaard en AI-werkafspraken: **AGENTS.md** in de repo-root
- Codespaces werkt meteen: devcontainer staat klaar, preview met python3 -m http.server 8000
