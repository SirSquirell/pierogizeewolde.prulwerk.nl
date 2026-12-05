# Status

Bijgewerkt: 2026-12-05

## Werkt

- Catalogus v1: 142 producten uit 17 foto's van 5 december, 106 met prijs, 9 afdelingen gezien.
- Login met wachtwoord, ontsleutelen in de browser, onthouden per apparaat.
- Vandaag-blok: product van de dag, foto-opdrachten (nooit gezien of ouder dan 90 dagen), waar koop je wat.
- Naast de AH: 7 producten met een AH-tegenhanger, prijs per kg of liter.
- Zoeken en filteren per categorie.
- Tests: `npm test` (rekenwerk, foto-opdrachten, controle, kluis).

## Werkt nog niet

- Site staat nog niet online: repo, DNS en Pages wachten op `mathijs-todo.md` 1 t/m 3.
- Geen EAN-codes (te klein op de foto's om zeker te lezen).
- `aankopen` is leeg; koppeling met bonnetjes-vergelijker en kookassistent bestaat nog niet.

## Volgende stappen, in volgorde

1. Online zetten zodra de repo er is.
2. Meer AH-tegenhangers: elk product met prijs krijgt er een als die bestaat.
3. Foto-upload vanaf de site naar `inbox/` (zie architectuur, fase "volgende").
4. `aankopen` vullen vanuit bonnetjes; kookassistent leest mee.
