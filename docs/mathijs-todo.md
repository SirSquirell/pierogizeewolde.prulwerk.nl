# Wat alleen Mathijs kan doen

Zo kort mogelijk. Alleen wat een account, wachtwoord of klik van hem nodig heeft.

| # | Wat | Waarom | Status |
|---|---|---|---|
| 1 | Repo `SirSquirell/pierogizeewolde.prulwerk.nl` aanmaken, publiek, leeg | Claude mag geen nieuwe repo's aanmaken | klaar, 5 dec |
| 2 | Cloudflare: `CNAME pierogizeewolde → sirsquirell.github.io`, proxy uit | Geen DNS-toegang vanuit Claude | klaar, 5 dec |
| 3 | GitHub: Settings → Pages → `main` `/`, daarna Enforce HTTPS | Klik in zijn browser | klaar, 5 dec |
| 4 | Wachtwoord bewaren in zijn wachtwoordmanager | Staat nergens anders | open |
| 5 | Fine-grained token voor uploads: github.com/settings/personal-access-tokens/new, alleen repo pierogizeewolde.prulwerk.nl, permission Contents: read and write. Eenmalig invullen bij "foto's" op de site | Zonder token kan de site niet in de repo schrijven | open |
