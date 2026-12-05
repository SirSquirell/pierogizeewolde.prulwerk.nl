# 0001 Statische site met versleutelde data

Datum: 5 december 2026. Status: besloten.

**Keuze.** GitHub Pages, geen buildstap, catalogus versleuteld in de repo, ontsleuteld in de browser
met een wachtwoord.

**Alternatieven.**
- Worker met D1 en passkeys, zoals prijswacht. Beter voor meerdere gebruikers en uploads, maar vraagt
  een Cloudflare-login en een deploy voordat er iets staat.
- Privérepo. Pages op een privérepo vraagt een betaald GitHub-plan.

**Waarom.** Werkt vandaag, kost niets, en elke run (Claude of Grogg) kan de data bijwerken met alleen
git. Overstappen naar een Worker kan later zonder dat het datamodel verandert.
