# Architectuur

```
foto's van schapkaartjes
   │  nu: in een Claude-chat         later: uploaden vanaf de site
   ▼                                        ▼
Claude leest de kaartjes          inbox/*.kluis (versleuteld, in deze repo)
   │                                        │  geplande run of Grogg verwerkt de inbox
   ▼                                        ▼
bron/catalogus.json  ──tools/kluis.mjs sluit──▶  data/catalogus.kluis.json  (in de repo)
 (leesbaar, nooit in git)                               │
                                                        ▼
                         pierogizeewolde.prulwerk.nl  (GitHub Pages, geen buildstap)
                         wachtwoord ontsleutelt in de browser, niets naar een server
```

## Waarom zo

- **Geen server.** Pages serveert de repo-root, net als alle prulwerk-subdomeinen. Geen Cloudflare-
  account nodig om te bouwen of te deployen: een commit is een deploy.
- **De repo is publiek** (Pages op het gratis plan), dus de data staat er versleuteld in.
  PBKDF2-SHA256 (310.000 rondes) en AES-GCM, in `kluis.js`, dezelfde code in browser en Node.
  Winkelprijzen zijn niet geheim; de login houdt de site privé en uit zoekmachines.
- **Niet in Google:** `robots.txt` met `Disallow: /`, `noindex` in de head, en zonder wachtwoord is er
  niets te lezen.

## Datamodel (`bron/catalogus.json`)

```
winkel     { naam, plaats }
afdelingen [{ naam, status: gezien | verwacht }]
fotos      [{ bestand, datum, afdeling }]              waar en wanneer een foto is gemaakt
producten  [{ id, naam, merk, categorie, foto,             foto = waar het ligt (afdeling van die foto)
              inhoud { waarde, eenheid: g | ml | stuk },
              prijs  { centen, gezien, foto } | null
              tip, vertaling { nl, en },
              ah     { naam, inhoud, centen, gezien, bron } | null }]
aankopen   [{ datum, winkel, product, centen }]        voor de kookassistent, nog leeg
```

- Bedragen in **hele centen**, zoals in prijswacht.
- Een prijs zonder datum bestaat niet. Ouder dan 90 dagen is verlopen (`reken.js`, `MAX_DAGEN`).
- Een prijs die niet leesbaar was blijft `null`. Nooit gokken, nooit een oude prijs herhalen.
- `tools/controleer.mjs` weigert te versleutelen als hier iets niet aan voldoet.

Een wijziging aan de catalogus: `open`, bewerken, `sluit`, committen.

```
PIEROGI_WACHTWOORD=... node tools/kluis.mjs open
PIEROGI_WACHTWOORD=... node tools/kluis.mjs sluit
```

## Plek in het prulwerk-landschap

| Onderdeel | Wat het met Pierogi te maken heeft |
|---|---|
| prijswacht (`prijs.prulwerk.nl`) | Volgt online prijzen bij NL-winkels, met Worker, D1 en passkeys. Pierogi deelt het idee (prijs met datum en bron, centen) maar niet de opslag: deze winkel heeft geen webshop. Zie besluit 0002 |
| bonnetjes-vergelijker | Weet wat je gekocht hebt en waar. Levert later `aankopen` aan |
| kookassistent | Leest `producten` en `aankopen` om voor te stellen wat je kunt maken |
| Grogg | Neemt de geplande runs over zodra hij draait. Mag in deze repo werken (staat op zijn lijst) |

## Datapunten binnenkrijgen

| Fase | Hoe | Wat Mathijs doet |
|---|---|---|
| Nu | Foto's in een Claude-chat sturen met "voor pierogi". Claude leest ze en commit | Foto's maken en sturen |
| Volgende | Knop "foto's toevoegen" op de site. De foto wordt in de browser versleuteld met hetzelfde wachtwoord en via de GitHub-API in `inbox/` gezet. De volgende run verwerkt hem | Eén keer een fine-grained GitHub-token maken, alleen voor deze repo, alleen "contents: write". Staat in `mathijs-todo.md` |
| Later | Grogg kijkt elk uur in `inbox/` | Niets |

Waarom niet direct een upload naar een server: daar is een Worker voor nodig, dus een
Cloudflare-login en een deploy. De inbox in de repo werkt met wat er al is.
