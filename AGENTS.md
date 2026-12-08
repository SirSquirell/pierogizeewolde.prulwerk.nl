# AGENTS.md

Lees `CLAUDE.md`: dezelfde regels gelden voor Codex en Grogg.

## Rol van Codex

- Bouwen: afgebakende taken met een duidelijke eindtoestand (tests, refactor, losse module, bugfix), naast de branding. Eigen branch, oplevering als PR, nooit direct naar `main`. Niet in bestanden waar op dat moment een andere agent in werkt.
- Review: wat Claude heeft gebouwd. Alleen echte fouten (data die niet klopt, een leesbare catalogus in git, rekenfouten in centen). Per bevinding bestand, regel, wat er misgaat, voorstel.
- Wie bouwt, reviewt niet. Een PR van Codex wordt door Claude gereviewd.
