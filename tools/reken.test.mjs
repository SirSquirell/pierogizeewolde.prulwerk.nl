import { test } from 'node:test';
import assert from 'node:assert/strict';
import { perEenheid, euro, vergelijk } from '../reken.js';
import { controleer } from './controleer.mjs';
import { sluit, open, sluitBytes, openBytes } from '../kluis.js';

test('prijs per kg en liter', () => {
  assert.deepEqual(perEenheid(529, { waarde: 450, eenheid: 'g' }), { centen: 1176, eenheid: 'kg' });
  assert.deepEqual(perEenheid(119, { waarde: 300, eenheid: 'ml' }), { centen: 397, eenheid: 'l' });
  assert.deepEqual(perEenheid(300, { waarde: 4, eenheid: 'stuk' }), { centen: 75, eenheid: 'st' });
});

test('foto-opdrachten: nooit gezien en ouder dan 90 dagen', async () => {
  const { fotoOpdrachten } = await import('../reken.js');
  const data = { afdelingen: [{ naam: 'a' }, { naam: 'b' }, { naam: 'c' }],
    fotos: [{ afdeling: 'a', datum: '2026-12-05' }, { afdeling: 'b', datum: '2026-09-01' }, { afdeling: 'b', datum: '2026-08-01' }] };
  const o = fotoOpdrachten(data, '2026-12-05');
  assert.deepEqual(o.map(x => x.afdeling), ['b', 'c']);
  assert.equal(fotoOpdrachten(data, '2026-11-30').length, 1);
});

test('euro',() => assert.equal(euro(1299), '€12,99'));

test('vergelijk: komijn is bij de ah goedkoper per kg', () => {
  const v = vergelijk({ prijs: { centen: 109 }, inhoud: { waarde: 15, eenheid: 'g' }, ah: { centen: 129, inhoud: { waarde: 45, eenheid: 'g' } } });
  assert.equal(v.hier, 7267); assert.equal(v.ah, 2867); assert.ok(v.verschil > 1.5);
});

test('controleer vangt floats en dubbele ids', () => {
  const p = { id: 'a', naam: 'x', categorie: 'y', foto: 'f.jpeg', vertaling: { nl: 'x', en: 'x' }, prijs: { centen: 1.5, gezien: '2026-12-05' } };
  const f = controleer({ producten: [p, { ...p, prijs: null }] });
  assert.ok(f.some(x => x.includes('hele centen'))); assert.ok(f.some(x => x.includes('dubbel')));
});

test('kluis: heen en terug, en fout wachtwoord faalt', async () => {
  const d = await sluit({ a: 1 }, 'goed');
  assert.deepEqual(await open(d, 'goed'), { a: 1 });
  await assert.rejects(open(d, 'fout'));
});

test('kluis: foto-bytes heen en terug, ook groot', async () => {
  const b = new Uint8Array(300000).map((_, i) => i % 251);
  const d = await sluitBytes(b, 'ww');
  assert.deepEqual(await openBytes(d, 'ww'), b);
});
