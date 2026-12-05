# 0002 Eigen repo, niet in prijswacht

Datum: 5 december 2026. Status: besloten, opnieuw bekijken als uploads naar een server nodig zijn.

**Keuze.** Pierogi is een eigen repo en subdomein, los van `prijs.prulwerk.nl`.

**Waarom.** Prijswacht haalt prijzen automatisch op van webshops en is gebouwd rond URL's en
JSON-LD. Pierogi heeft foto's als bron, afdelingen in een fysieke winkel en een vervaldatum per prijs.
Samenvoegen maakt beide ingewikkelder. Wat ze delen is de conventie: prijzen in centen, elke prijs met
datum en bron.

**Wanneer opnieuw bekijken.** Als de site zelf foto's moet verwerken (fase "later" in
`architectuur.md`), of als de passkey-login van prijswacht ook hier moet gelden. Dan krijgt de
prijswacht-Worker een `source: foto` en een tweede frontend.
