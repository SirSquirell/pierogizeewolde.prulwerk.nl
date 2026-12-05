# Brief

Opgesteld 5 december 2026 uit de briefing van Mathijs, ingesproken vanuit de Poolse winkel in Zeewolde.

## Wat

Een privésite, `pierogizeewolde.prulwerk.nl`, met de complete catalogus van de Poolse supermarkt in
Zeewolde: wat ze hebben, wat het kost, waar het in de winkel ligt, en hoe dat zich verhoudt tot de
Albert Heijn. Mathijs logt er dagelijks in.

## Eisen, in zijn woorden samengevat

1. **De hele catalogus.** Elk product met prijs. De bron zijn zijn foto's van de schapkaartjes.
2. **Elke prijs heeft een datum en een plek.** De plek is de afdeling waar de foto is gemaakt.
3. **Ouder dan 3 maanden is verlopen.** Dan zegt de site: maak een nieuwe foto. Zo blijft de dataset
   compleet.
4. **"Als je er toch bent".** De site zegt welke afdelingen hij bij het volgende bezoek moet meenemen:
   nooit gefotografeerd, of verlopen.
5. **Naast de AH.** Prijs per kg of liter tegen een AH-tegenhanger, waar die er is.
6. **Dagelijks iets nieuws.** "Heb je al gedacht om dit eens te maken?" Een product uit de catalogus
   om te proberen.
7. **Waar koop je wat.** Koop dit bij de Poolse winkel, dat bij de AH. Heeft de AH iets
   vergelijkbaars als huismerk, dan wint de AH tenzij de Poolse winkel goedkoper is: geen
   importmerk omwille van het importmerk (kaas: goudse bij de AH). De Poolse winkel is voor wat de AH
   niet heeft. Past in het bredere boodschappenproject (de bonnetjes-vergelijker).
8. **Kookassistent weet wat er is.** Wat hij gekocht heeft, waar, en voor hoeveel. De kookassistent
   stelt daarop voor wat hij kan maken.
9. **Datapunten binnenkrijgen moet makkelijk.** Foto's insturen via Claude nu, later vanuit de site
   zelf.
10. **Login en niet in Google.**

## Wat het niet is

Geen webshop, geen publieke site, geen prijsvergelijker voor anderen. UI mag simpel; de data moet
kloppen. KISS en YAGNI.

## Planning

| Wanneer | Wat |
|---|---|
| 5 dec | Eerste versie: 142 producten uit 17 foto's, login, AH-vergelijking voor 7 producten |
| zo 6 dec, 05:00 | Eerste geplande bouwrun |
| 19 dec t/m 3 jan | Dagelijkse bouwrun, mag "helemaal los" |

## Open vragen

| Vraag | Waarom het ertoe doet |
|---|---|
| Naam van de winkel en gangnummers | Nu is de plek alleen de afdeling uit de foto |
| Welke afdelingen heeft de winkel echt? | De lijst "nog nooit gefotografeerd" is een aanname |
| Wanneer start de dagelijkse run? | Gevraagd was "zaterdag 18 december", maar 18 december 2026 is een vrijdag. Gepland vanaf zaterdag 19 december |
| Login: wachtwoord of passkey? | Nu een wachtwoord; passkey kan via de Worker van prijswacht (zie besluit 0002) |
