# Werkafspraken voor de bouwagent

Je bouwt **Pierogi**: de privécatalogus van de Poolse supermarkt in Zeewolde op
`pierogizeewolde.prulwerk.nl`. Lees eerst `docs/brief.md`, dan `docs/architectuur.md`,
`docs/besluiten/` en `docs/status.md`.

Dezelfde afspraken gelden voor Codex (`AGENTS.md` verwijst hierheen) en voor Grogg.

## Als Mathijs "Go" zegt, of een geplande run start

Lees de docs, kijk in `docs/status.md` waar het staat, bouw de volgende stap. Niet vragen of je mag
beginnen. Aan het eind: `docs/status.md` bijwerken, `npm test`, commit, push, en een kort bericht aan
Mathijs met wat er staat en wat hij kan proberen.

## Regels

1. **De data moet kloppen.** Een prijs zonder datum of foto bestaat niet. Niet leesbaar is `null`.
   Nooit gokken, nooit een oude prijs herhalen. Bedragen in hele centen.
2. **De leesbare catalogus komt nooit in git.** Alleen `data/catalogus.kluis.json`. Het wachtwoord
   komt uit `PIEROGI_WACHTWOORD`, nooit uit een bestand in de repo. De repo is publiek.
3. **KISS.** Geen buildstap, geen framework, geen extra accounts. Pages serveert de root.
4. **Mathijs lastigvallen mag**, als het om datapunten gaat: welke afdeling hij moet fotograferen,
   welk kaartje onleesbaar was. Bundel het in één bericht per run.
5. **AH-prijzen** alleen van ah.nl, normale prijs zonder bonus, met datum. Geen tegenhanger gevonden
   is `null`, niet de dichtstbijzijnde gok.
6. **Vergelijk met wat het moet doen, niet met het merk.** De tegenhanger is het goedkoopste AH-product
   dat hetzelfde doet, meestal huismerk (komijn is komijn, kaas is goudse). Een geïmporteerd merk
   verdient geen voorrang omdat het Pools is. Wat de AH niet heeft (pierogi, bigos, mici) is "alleen hier".

## prulwerk.nl

Zie de skill `prulwerk-admin` als je die hebt. Kort: proxy uit op elk DNS-record, geen CAA, mail niet
aanraken, geen deploy-workflow. Branding is van Codex (`docs/branding.md`): eigen lichte huisstijl, blauw en wit, geen prulwerk-donker. Verander kleuren, type en iconen niet zelf. Alle hexwaarden in het `:root`-blok van `styles.css`. Toon: Nederlands, kleine letters, droog, geen emoji.

## Foto's verwerken

Per foto: afdeling vastleggen in `fotos`, elk product op de foto in de catalogus met `foto` (zo weet de site waar het ligt), naam en gewicht zoals op
het kaartje, merk van de verpakking, `vertaling` in nl en en, prijs met `gezien` = de dag van de foto. Bestaat het product al:
alleen de prijs vervangen als de foto nieuwer is.

## Inbox verwerken

Foto's die Mathijs via de site uploadt staan versleuteld in `inbox/`. `PIEROGI_WACHTWOORD=... node tools/inbox.mjs`
zet ze leesbaar in `bron/inbox/` (niet in git) met datum en afdeling. Bekijk elke foto, verwerk hem zoals
hierboven, voeg hem toe aan `fotos` met die datum en afdeling, en `git rm` het inbox-bestand in dezelfde commit.
Een nieuwe afdeling komt in `afdelingen` met status `gezien`.
