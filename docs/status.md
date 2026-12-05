# Status

Bijgewerkt: 2026-12-05

## Werkt

- Online op https://pierogizeewolde.prulwerk.nl sinds 5 december, HTTPS afgedwongen.

- Catalogus v1: 142 producten uit 17 foto's van 5 december, 106 met prijs, 9 afdelingen gezien.
- Login met wachtwoord, ontsleutelen in de browser, onthouden per apparaat.
- Vandaag-blok: product van de dag, foto-opdrachten (nooit gezien of ouder dan 90 dagen), waar koop je wat.
- Naast de AH: 7 producten met een AH-tegenhanger, prijs per kg of liter.
- Zoeken en filteren per categorie, ook op de vertaling.
- Vertaling: schakelaar pools / nl / en, en elk product klapt open met nl en en.
- Tests: `npm test` (rekenwerk, foto-opdrachten, controle, kluis).

## Werkt nog niet

- Geen EAN-codes (te klein op de foto's om zeker te lezen).
- `aankopen` is leeg; koppeling met bonnetjes-vergelijker en kookassistent bestaat nog niet.

## Volgende stappen, in volgorde

1. Foto-upload vanaf de site, voor gebruik in de winkel: knop "foto's" opent de camera, je kiest de afdeling, de foto wordt in de browser versleuteld en via de GitHub-API in `inbox/` gezet. Token: fine-grained, alleen deze repo, contents: write, eenmalig ingevoerd op de telefoon. De run verwerkt de inbox en meldt wat erbij kwam.
2. Meer AH-tegenhangers: elk product met prijs krijgt er een als die bestaat.
3. `aankopen` vullen vanuit bonnetjes; kookassistent leest mee.
