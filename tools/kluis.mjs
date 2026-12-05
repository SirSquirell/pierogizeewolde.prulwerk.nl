// Beheer van de catalogus.
//   PIEROGI_WACHTWOORD=... node tools/kluis.mjs open    data/catalogus.kluis.json -> bron/catalogus.json
//   PIEROGI_WACHTWOORD=... node tools/kluis.mjs sluit   bron/catalogus.json -> data/catalogus.kluis.json
//   PIEROGI_WACHTWOORD=... NIEUW=... node tools/kluis.mjs wissel   ander wachtwoord, zelfde inhoud
// bron/ staat in .gitignore: de leesbare versie komt nooit in de repo.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { sluit, open } from '../kluis.js';
import { controleer } from './controleer.mjs';

const ww = process.env.PIEROGI_WACHTWOORD;
if (!ww) { console.error('zet PIEROGI_WACHTWOORD'); process.exit(1); }
const KLUIS = 'data/catalogus.kluis.json';
const BRON = 'bron/catalogus.json';
const actie = process.argv[2];

if (actie === 'open') {
  const data = await open(JSON.parse(readFileSync(KLUIS, 'utf8')), ww);
  mkdirSync('bron', { recursive: true });
  writeFileSync(BRON, JSON.stringify(data, null, 2) + '\n');
  console.log(`${BRON}: ${data.producten.length} producten`);
} else if (actie === 'sluit') {
  const data = JSON.parse(readFileSync(BRON, 'utf8'));
  const fouten = controleer(data);
  if (fouten.length) { console.error(fouten.join('\n')); process.exit(1); }
  writeFileSync(KLUIS, JSON.stringify(await sluit(data, ww)) + '\n');
  console.log(`${KLUIS}: ${data.producten.length} producten versleuteld`);
} else if (actie === 'wissel') {
  if (!process.env.NIEUW) { console.error('zet NIEUW'); process.exit(1); }
  const data = await open(JSON.parse(readFileSync(KLUIS, 'utf8')), ww);
  writeFileSync(KLUIS, JSON.stringify(await sluit(data, process.env.NIEUW)) + '\n');
  console.log('wachtwoord gewisseld');
} else {
  console.error('gebruik: open | sluit | wissel'); process.exit(1);
}
