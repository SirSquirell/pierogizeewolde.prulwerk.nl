# Status

Bijgewerkt: 2026-12-21

## Nodig van Mathijs

Laatst gemeld: 2026-12-21

| Wat | Detail |
|---|---|
| Afdelingen nog nooit gefotografeerd | groente en fruit, brood en gebak, zuivel (twaróg, śmietana, kefir), bier en frisdrank, vers vlees |
| Prijzen ouder dan 90 dagen | geen, oudste foto's zijn van 5 december |
| Kaartjes zonder leesbare prijs | 36 producten staan op `null`, per afdeling: vriezer deeg 10, potten en conserven 9, vriezer maaltijden 6, koeling vleeswaren 5, vriezer roemeens vlees 5, sauzen en ketchup 1. Bij een volgend bezoek die schappen opnieuw fotograferen, kaartjes dichterbij |
| AH-schapkaartjes gezocht | kruidenmixen, Knorr- en Winiary-mixen, sappen, smoothies, vleeswaren, AH Magere rookworst, Knoflook gemalen, Appelsap, Ice tea peach |
| Bonnetjes voor `aankopen` | nog geen bron in de repo |
| Fine-grained token voor de foto-upload | zie `docs/mathijs-todo.md` punt 5, de inbox is leeg |

## Werkt

- Online op https://pierogizeewolde.prulwerk.nl sinds 5 december, HTTPS afgedwongen.

- Catalogus: 350 producten uit 37 foto's (5 en 10 december), 314 met prijs. Op 10 dec erbij: sauzen en ketchup,
  droge waren (rijst, pasta, peulvruchten), blik, sappen, snoep, pierogi Polska Wieś, vleeswaren, mici-prijzen, diepvries.
- Login met wachtwoord, ontsleutelen in de browser, onthouden per apparaat.
- Vandaag-blok: product van de dag, foto-opdrachten (nooit gezien of ouder dan 90 dagen), waar koop je wat.
- Naast de AH: 15 producten met een AH-tegenhanger, prijs per kg of liter. Op 6 dec live op ah.nl nagekeken
  of toegevoegd: ham, kalkoenfilet, uienpoeder, mix bolognese, oosterse groente, paella, curry en twee soorten
  roerbakgroente. Alleen prijzen van hooguit 90 dagen oud doen mee in de vergelijking.
- Zoeken en filteren per categorie, ook op de vertaling.
- Foto-upload: knop "foto's", afdeling kiezen, foto wordt verkleind en versleuteld en via de GitHub-API in `inbox/` gezet. Verwerken met `tools/inbox.mjs`.
- Vertaling: schakelaar pools / nl / en, en elk product klapt open met nl en en.
- Kwaliteitsronde 6 dec: netwerkfout wist het onthouden wachtwoord niet meer, open producten blijven open na
  taalwissel of filter, tikdoelen 44 px, aria en taalattributen, korte motion bij uitklappen, filteren en inloggen.
- Tests: `npm test` (rekenwerk, foto-opdrachten, controle, kluis).

## Werkt nog niet

- Geen EAN-codes (te klein op de foto's om zeker te lezen).
- `aankopen` is leeg; koppeling met bonnetjes-vergelijker en kookassistent bestaat nog niet.

## Volgende stappen, in volgorde

1. Meer AH-tegenhangers: elk product met prijs krijgt er een als die bestaat.
   Wat werkt: de ingebouwde browser op Mathijs' computer (ah.nl is daar toegestaan). Maar ah.nl blokkeert
   zijn IP snel: op 6 dec twee keer een 403, de tweede keer al bij het tweede verzoek met 30 seconden ertussen.
   Niet eerder opnieuw proberen dan 8 dec, en dan hooguit een handvol pagina's met minuten ertussen.
   Alternatief: Mathijs fotografeert de AH-schapkaartjes, net als bij de Poolse winkel. De shell krijgt 403 en WebFetch geeft oude
   kopieën, dus die tellen niet als bron voor een prijs.
   Nog live na te kijken: AH Magere rookworst, Knoflook gemalen, Appelsap (gezien 5 dec, mogelijk
   uit een kopie) en Ice tea peach (gezien 20 okt, uit een kopie).
   Nog te zoeken: kruidenmixen, Knorr- en Winiary-mixen, sappen, smoothies, vleeswaren. Soepkip: de AH heeft het niet.
   Keuze voor Mathijs: ham naast schouderham (goedkoopst) of achterham; kalkoenfilet naast kalkoen of kipfilet.
2. `aankopen` vullen vanuit bonnetjes; kookassistent leest mee.

## Voor Codex

- De grijze AH-balk (`--ah`) haalt 2,2 tot 2,4:1 contrast, onder de norm.
- Producten hebben geen teken dat ze uitklapbaar zijn.
