# Kickoff pierogi zeewolde

Datum: 5 december 2026. Eigenaar: Mathijs.

## Team

| Wie | Rol | Doet | Doet niet |
|---|---|---|---|
| Mathijs | Product owner, fotograaf | Foto's maken, beslissen, klikken waar een account nodig is (`mathijs-todo.md`) | |
| Claude Fable 5.2 | Orchestrator | Plannen, opdelen, bewaken dat de data klopt | Tokenzwaar bouwwerk |
| Claude Sonnet 5.5 | Bouwer | Site, tools, foto's verwerken in de geplande runs | Branding |
| Claude Haiku 5.5 | Verwerker | Kaartjes van foto's uitlezen als het volume groot wordt | Oordelen |
| **Codex** | **Branding**, reviewer | Merkteken (eigen glyph op de prulwerk-kaart), iconenset, accentkleur, wordmark-gebruik, beelden. Reviewt elke PR op data en centen | Datamodel, scope |
| Grogg | Opvolger van de geplande runs | Inbox verwerken, prijzen verversen, Mathijs lastigvallen voor foto's | Zolang hij nog niet draait: niets |

Branding ligt bij Codex op verzoek van Mathijs. De huidige iconen (een halve maan met rode ribbels) en
het rode accent zijn een placeholder van Claude. Codex levert, binnen de regels van de skill
`prulwerk-huisstijl`: `favicon.svg`, `favicon-light.svg`, `favicon-32.png`, `apple-touch-icon.png`,
de accenttokens in `styles.css` met nagerekend contrast, en een kaart voor de indexpagina van
prulwerk.nl.

## Mijlpalen

| # | Resultaat | Wie |
|---|---|---|
| M1 | Online achter login, catalogus van 5 dec | Sonnet, Mathijs (repo, DNS, Pages) |
| M2 | Branding door Codex | Codex, review Claude |
| M3 | Elke prijs met AH-tegenhanger waar die bestaat | Sonnet |
| M4 | Foto-upload vanaf de site naar `inbox/` | Sonnet, review Codex |
| M5 | `aankopen` gevuld, kookassistent leest mee | Sonnet, met de bonnetjes-vergelijker |

## Werkwijze

Eén issue per taak, label voor wie hem doet (`mathijs`, `claude`, `codex`). Werk via branch en PR
zodra er meer dan één bouwer is; tot die tijd rechtstreeks op `main`. Codex reviewt, Mathijs merget.
