# Status

Bijgewerkt: 2026-12-06

## Werkt

- Online op https://pierogizeewolde.prulwerk.nl sinds 5 december, HTTPS afgedwongen.

- Catalogus v1: 142 producten uit 17 foto's van 5 december, 106 met prijs, 9 afdelingen gezien.
- Login met wachtwoord, ontsleutelen in de browser, onthouden per apparaat.
- Vandaag-blok: product van de dag, foto-opdrachten (nooit gezien of ouder dan 90 dagen), waar koop je wat.
- Naast de AH: 10 producten met een AH-tegenhanger, prijs per kg of liter. Op 6 dec erbij: knoflookgranulaat
  (20 en 50 g) tegen AH Knoflook gemalen, Kubuś ice tea tegen AH Ice tea peach. Bij alle drie wint de AH ruim.
- Zoeken en filteren per categorie, ook op de vertaling.
- Foto-upload: knop "foto's", afdeling kiezen, foto wordt verkleind en versleuteld en via de GitHub-API in `inbox/` gezet. Verwerken met `tools/inbox.mjs`.
- Vertaling: schakelaar pools / nl / en, en elk product klapt open met nl en en.
- Tests: `npm test` (rekenwerk, foto-opdrachten, controle, kluis).

## Werkt nog niet

- Geen EAN-codes (te klein op de foto's om zeker te lezen).
- `aankopen` is leeg; koppeling met bonnetjes-vergelijker en kookassistent bestaat nog niet.

## Volgende stappen, in volgorde

1. Meer AH-tegenhangers: elk product met prijs krijgt er een als die bestaat.
   Geplande cloudruns komen slecht bij ah.nl: de shell krijgt 403, en WebFetch geeft meestal een
   client error of een oude kopie. Wat lukte: één live categoriepagina en een kopie van 20 oktober.
   Deze stap gaat sneller in een run met Claude in Chrome op Mathijs' computer.
   Nog te zoeken, met de functie als maatstaf: gekookte ham, kalkoenfilet (beleg), soepkip,
   uienpoeder (AH-huismerk is uit het assortiment), mix spaghetti bolognese, oosterse roerbakgroente.
   Nog na te lopen: paella (nu Iglo) en curry (nu Lazy tikka masala) volgens regel 6, goedkoopste
   AH-product dat hetzelfde doet.
2. `aankopen` vullen vanuit bonnetjes; kookassistent leest mee.
