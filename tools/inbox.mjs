// Ontsleutelt de foto's in inbox/ naar bron/inbox/, zodat Claude ze kan bekijken.
//   PIEROGI_WACHTWOORD=... node tools/inbox.mjs
// Na verwerken: git rm inbox/<naam>.json, de foto in `fotos` zetten, catalogus sluiten, committen.
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { openBytes } from '../kluis.js';

const ww = process.env.PIEROGI_WACHTWOORD;
if (!ww) { console.error('zet PIEROGI_WACHTWOORD'); process.exit(1); }
if (!existsSync('inbox')) { console.log('inbox is leeg'); process.exit(0); }
const items = readdirSync('inbox').filter(f => f.endsWith('.json'));
if (!items.length) { console.log('inbox is leeg'); process.exit(0); }
mkdirSync('bron/inbox', { recursive: true });
for (const f of items) {
  const item = JSON.parse(readFileSync(`inbox/${f}`, 'utf8'));
  writeFileSync(`bron/inbox/${item.bestand}`, await openBytes(item.doos, ww));
  console.log(`${f}\t${item.datum}\t${item.afdeling}\tbron/inbox/${item.bestand}`);
}
