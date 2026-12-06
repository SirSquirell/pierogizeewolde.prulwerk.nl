import { open, sluitBytes } from './kluis.js';
import { perEenheid, euro, vergelijk, fotoOpdrachten, vanDeDag, dagenOud, prijsGeldig, lokaleDatum, MAX_DAGEN } from './reken.js';

const VANDAAG = lokaleDatum();

const $ = s => document.querySelector(s);
const OPSLAG = 'pierogi-ww';
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const lees = k => { try { return localStorage.getItem(k); } catch { return null; } };
const schrijf = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} };

let doos;
let DATA;
let WW;
const REPO = 'SirSquirell/pierogizeewolde.prulwerk.nl';
let taal = lees('pierogi-taal') || 'uit';
const vert = p => taal === 'uit' ? null : p.vertaling?.[taal];
async function haalDoos() {
  if (!doos) {
    const r = await fetch('./data/catalogus.kluis.json', { cache: 'no-cache' });
    if (!r.ok) throw new Error(`catalogus laden: ${r.status}`);
    doos = await r.json();
  }
  return doos;
}
// Alleen een mislukte ontsleuteling (AES-GCM: OperationError) betekent een fout wachtwoord.
const foutWachtwoord = err => err?.name === 'OperationError';
const melding = err => foutWachtwoord(err) ? 'dat wachtwoord klopt niet.' : 'de catalogus laden lukte niet, probeer het straks nog eens.';

async function ontgrendel(ww, onthoud) {
  const data = await open(await haalDoos(), ww);
  WW = ww;
  schrijf(OPSLAG, onthoud ? ww : null);
  toon(data);
}

$('#login').addEventListener('submit', async e => {
  e.preventDefault();
  const knop = $('#login button[type=submit]'); knop.disabled = true;
  $('#fout').textContent = '';
  $('#ww').removeAttribute('aria-invalid');
  try { await ontgrendel($('#ww').value, $('#onthoud').checked); }
  catch (err) {
    $('#fout').textContent = melding(err);
    $('#ww').setAttribute('aria-invalid', 'true');
    $('#ww').focus();
    if (foutWachtwoord(err)) { const f = $('#login'); f.classList.remove('schud'); void f.offsetWidth; f.classList.add('schud'); }
  } finally { knop.disabled = false; }
});

$('#uit').addEventListener('click', () => { schrijf(OPSLAG, null); location.reload(); });

const bewaard = lees(OPSLAG);
// Het onthouden wachtwoord wissen we alleen als het echt niet meer klopt, niet bij een netwerkfout.
if (bewaard) ontgrendel(bewaard, true).catch(err => {
  if (foutWachtwoord(err)) schrijf(OPSLAG, null);
  else $('#fout').textContent = melding(err);
});

function el(tag, attrs = {}, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) k === 'class' ? n.className = v : n.setAttribute(k, v);
  for (const k of kids.flat()) if (k != null) n.append(k);
  return n;
}
const inhoudTekst = i => i ? `${i.waarde >= 1000 && i.eenheid !== 'stuk' ? (i.waarde / 1000).toLocaleString('nl-NL') + (i.eenheid === 'g' ? ' kg' : ' l') : i.waarde + ' ' + i.eenheid}` : null;
const datum = d => new Date(d + 'T12:00').toLocaleDateString('nl-NL', { day: 'numeric', month: 'short', year: 'numeric' });

function toon(data) {
  $('#slot').hidden = true; $('#app').hidden = false; $('#uit').hidden = false; $('#fotoknop').hidden = false;
  $('#ww').value = '';
  const kop = $('#app h1'); kop.tabIndex = -1; kop.focus({ preventScroll: true });
  const P = data.producten;
  $('#meta').textContent = `${P.length} producten · ${P.filter(p => p.prijs).length} met prijs · bijgewerkt ${datum(data.bijgewerkt)}`;
  DATA = data;
  vandaag(data);
  vergelijking(P);
  lijst(P, data);
  taalknoppen();
  uploadVoorbereiden(data);
}

function vandaag(data) {
  const P = data.producten;
  const afd = Object.fromEntries(data.fotos.map(f => [f.bestand, f.afdeling]));
  const plek = p => afd[p.foto];
  const kaart = (kop, ...inhoud) => el('article', { class: 'kaart' }, el('h2', {}, kop), ...inhoud);

  const kandidaten = P.filter(p => p.tip && !/prijs/.test(p.tip) && ['potten en conserven', 'koeling: pierogi en co', 'vriezer: vlees', 'vriezer: deeg', 'vleeswaren en worst'].includes(p.categorie));
  const p = vanDeDag(kandidaten, VANDAAG);
  const probeer = p && kaart('probeer dit eens',
    el('p', { class: 'groot', lang: 'pl' }, p.naam),
    vert(p) ? el('p', { class: 'vert', lang: taal }, vert(p)) : null,
    el('p', { class: 'klein' }, [p.merk, p.prijs ? euro(p.prijs.centen) : null].filter(Boolean).join(' · ')),
    el('p', {}, p.tip),
    plek(p) ? el('p', { class: 'plek' }, `ligt bij: ${plek(p)}`) : null);

  const opdr = fotoOpdrachten(data, VANDAAG);
  const oudePrijzen = P.filter(x => x.prijs && dagenOud(x.prijs.gezien, VANDAAG) > MAX_DAGEN).length;
  const telling = {};
  for (const x of P) if (!x.prijs && plek(x)) telling[plek(x)] = (telling[plek(x)] || 0) + 1;
  const zonderPerAfdeling = Object.entries(telling).sort((a, b) => b[1] - a[1]);
  const foto = kaart('fotograferen bij je volgende bezoek',
    el('ul', { class: 'taken' },
      opdr.map(o => el('li', {}, o.reden === 'nog nooit gefotografeerd' ? o.afdeling : `${o.afdeling} (${o.reden})`)),
      oudePrijzen ? el('li', {}, `${oudePrijzen} prijzen ouder dan ${MAX_DAGEN} dagen`) : null,
      zonderPerAfdeling.map(([a, n]) => el('li', {}, `${a} (${n} prijzen ontbreken)`))));

  const vgl = P.map(x => ({ x, v: vergelijking_(x) })).filter(r => r.v);
  const hier = vgl.filter(r => r.v.verschil < -0.05), ah = vgl.filter(r => r.v.verschil > 0.05);
  const waar = kaart('waar koop je wat',
    el('p', { class: 'klein' }, 'poolse winkel'),
    el('ul', { class: 'taken' }, hier.map(r => el('li', {}, [`${vert(r.x) || r.x.naam}${r.x.merk ? ` (${r.x.merk})` : ''}`, plek(r.x)].filter(Boolean).join(' · ')))),
    el('p', { class: 'klein' }, 'albert heijn'),
    el('ul', { class: 'taken' }, [...new Set(ah.map(r => r.x.ah.naam))].map(n => el('li', {}, n))));

  const zoek = data.zoeklijst?.length ? kaart('zoeken in de winkel',
    el('p', { class: 'klein' }, 'prijs fotograferen, dan vergelijken met de ah'),
    el('ul', { class: 'taken' }, data.zoeklijst.map(z => el('li', {}, `${z.naam} (${z.waarvoor})`)))) : null;

  $('#vandaag').replaceChildren(...[probeer, zoek, foto, waar].filter(Boolean));
}

// Vergelijking per kg of liter, alleen met geldige (hooguit 90 dagen oude) prijzen aan beide kanten.
const vergelijking_ = p => prijsGeldig(p.prijs, VANDAAG) && prijsGeldig(p.ah, VANDAAG) ? vergelijk(p) : null;
let vglGetekend = false;

function vergelijking(P) {
  const rijen = P.map(p => ({ p, v: vergelijking_(p) })).filter(r => r.v)
    .sort((a, b) => a.v.verschil - b.v.verschil);
  const ol = $('#vgl');
  ol.replaceChildren(...rijen.map(({ p, v }) => {
    const max = Math.max(v.hier, v.ah);
    const balk = (cls, label, waarde) => el('div', { class: `balk ${cls}` },
      el('span', {}, label),
      el('div', { class: 'spoor' }, (() => { const d = el('div', { class: 'vul' }); d.style.setProperty('--s', (waarde / max).toFixed(3)); return d; })()),
      el('span', { class: 'bedrag' }, `${euro(waarde)}/${v.eenheid}`));
    const goedkoper = v.verschil < 0;
    return el('li', {},
      el('h3', {}, [p.merk, vert(p) || p.naam].filter(Boolean).join(' ')),
      balk('pl', 'pools', v.hier),
      balk('ah', 'ah', v.ah),
      el('div', { class: `oordeel ${goedkoper ? 'goed' : 'slecht'}` },
        `${Math.abs(Math.round(v.verschil * 100))}% ${goedkoper ? 'goedkoper' : 'duurder'} dan ${p.ah.naam}`));
  }));
  const blok = $('.vgl');
  // Na een taalwissel is de lijst opnieuw getekend: dan geen nieuwe groei-animatie.
  if (vglGetekend) { blok.classList.remove('in'); return; }
  vglGetekend = true;
  if (reduce) blok.classList.add('in');
  else new IntersectionObserver((es, io) => { if (es[0].isIntersecting) { blok.classList.add('in'); io.disconnect(); } }, { threshold: .3 }).observe(blok);
}

const openIds = new Set();

function rij(p, afdelingVan) {
  const pe = p.prijs ? perEenheid(p.prijs.centen, p.inhoud) : null;
  const oud = p.prijs ? dagenOud(p.prijs.gezien, VANDAAG) : null;
  const info = [p.merk, inhoudTekst(p.inhoud), afdelingVan[p.foto],
    oud > MAX_DAGEN ? `prijs ${oud} dagen oud, opnieuw fotograferen` : null].filter(Boolean).join(' · ');
  let ahregel = null;
  const v = vergelijking_(p);
  if (v) {
    ahregel = el('div', { class: 'ahregel' }, `ah: ${p.ah.naam} ${euro(p.ah.centen)} · `,
      el('span', { class: v.verschil < 0 ? 'goed' : 'slecht' }, `${Math.abs(Math.round(v.verschil * 100))}% ${v.verschil < 0 ? 'goedkoper' : 'duurder'} hier`));
  }
  const kop = el('summary', { class: 'rij' },
    el('div', { class: 'naam' }, el('span', { lang: 'pl' }, p.naam), vert(p) ? el('span', { class: 'vert', lang: taal }, vert(p)) : null),
    el('div', { class: 'info' }, info),
    el('div', { class: 'prijs' }, p.prijs
      ? [el('b', {}, euro(p.prijs.centen)), pe ? el('small', {}, `${euro(pe.centen)}/${pe.eenheid}`) : null]
      : el('span', { class: 'geen' }, 'geen prijs')),
    p.tip ? el('div', { class: 'tip' }, p.tip) : null,
    ahregel);
  const n = el('details', { class: 'item' }, kop,
    el('dl', { class: 'uitklap' },
      el('dt', {}, 'nl'), el('dd', { lang: 'nl' }, p.vertaling?.nl || '-'),
      el('dt', {}, 'en'), el('dd', { lang: 'en' }, p.vertaling?.en || '-')));
  // Open producten blijven open na een filter, zoekopdracht of taalwissel; de animatie draait alleen bij openklikken.
  n.open = openIds.has(p.id);
  kop.addEventListener('click', () => { n.classList.toggle('uit', !n.open); });
  n.addEventListener('toggle', () => { n.open ? openIds.add(p.id) : openIds.delete(p.id); });
  return n;
}

function lijst(P, data) {
  const afdelingVan = Object.fromEntries(data.fotos.map(f => [f.bestand, f.afdeling]));
  const cats = [...new Set(P.map(p => p.categorie))];
  let actief = null;
  const filters = $('#filters');
  const knoppen = ['alles', ...cats].map(c => {
    const b = el('button', { type: 'button', 'aria-pressed': String(c === 'alles') }, c);
    b.addEventListener('click', () => {
      actief = c === 'alles' ? null : c;
      knoppen.forEach(k => k.setAttribute('aria-pressed', String(k === b)));
      teken(true);
    });
    return b;
  });
  filters.replaceChildren(...knoppen);

  const norm = s => (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l');
  const zoek = $('#zoek');
  zoek.addEventListener('input', () => teken());

  function teken(animeer = false) {
    const q = norm(zoek.value).split(/\s+/).filter(Boolean);
    const zicht = P.filter(p => (!actief || p.categorie === actief) &&
      q.every(w => norm([p.naam, p.merk, p.categorie, p.tip, p.vertaling?.nl, p.vertaling?.en].filter(Boolean).join(' ')).includes(w)));
    const groepen = cats.filter(c => zicht.some(p => p.categorie === c)).map(c => {
      const items = zicht.filter(p => p.categorie === c);
      return el('section', { class: animeer && !reduce ? 'groep in' : 'groep' },
        el('h2', {}, c, el('span', { class: 'tel' }, String(items.length))),
        items.map(p => rij(p, afdelingVan)));
    });
    $('#lijst').replaceChildren(...groepen);
    $('#leeg').hidden = zicht.length > 0;
  }
  teken();
}

function taalknoppen() {
  const box = $('#taal');
  const opties = [['uit', 'pools'], ['nl', 'nl'], ['en', 'en']];
  const knoppen = opties.map(([waarde, label]) => {
    const b = el('button', { type: 'button', 'aria-pressed': String(taal === waarde) }, label);
    b.addEventListener('click', () => {
      taal = waarde; schrijf('pierogi-taal', waarde);
      knoppen.forEach(k => k.setAttribute('aria-pressed', String(k === b)));
      vandaag(DATA); vergelijking(DATA.producten);
      $('#zoek').dispatchEvent(new Event('input'));
    });
    return b;
  });
  box.replaceChildren(...knoppen);
}

// Foto's: verkleinen, versleutelen met het sitewachtwoord, en via de GitHub-API in inbox/ zetten.
// De volgende run (of Claude op verzoek) leest ze uit met tools/inbox.mjs.
const tekstB64 = str => { const a = new TextEncoder().encode(str); let s = ''; for (let i = 0; i < a.length; i += 0x8000) s += String.fromCharCode(...a.subarray(i, i + 0x8000)); return btoa(s); };

async function verklein(file, max = 2000) {
  const bmp = await createImageBitmap(file);
  const f = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const c = document.createElement('canvas');
  c.width = Math.round(bmp.width * f); c.height = Math.round(bmp.height * f);
  c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
  bmp.close();
  const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', 0.85));
  if (!blob) throw new Error('foto verkleinen mislukt');
  return new Uint8Array(await blob.arrayBuffer());
}

function uploadVoorbereiden(data) {
  const sel = $('#afdeling');
  sel.replaceChildren(...data.afdelingen.map(a => el('option', { value: a.naam }, a.naam)), el('option', { value: '' }, 'andere afdeling…'));
  sel.addEventListener('change', () => { $('#nieuweafdeling').hidden = sel.value !== ''; });
  $('#tokenrij').hidden = !!lees('pierogi-token');
  $('#fotoknop').onclick = () => {
    const u = $('#upload'); u.hidden = !u.hidden;
    $('#fotoknop').setAttribute('aria-expanded', String(!u.hidden));
    if (!u.hidden) { u.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); $('#afdeling').focus({ preventScroll: true }); }
  };
  $('#upform').onsubmit = uploaden;
}

async function uploaden(e) {
  e.preventDefault();
  const knop = $('#upform button[type=submit]'); knop.disabled = true;
  const status = $('#upstatus');
  const afdeling = $('#afdeling').value || $('#nieuweafdeling').value.trim();
  const token = lees('pierogi-token') || $('#token').value.trim();
  const files = [...$('#bestanden').files];
  if (!afdeling || !token || !files.length) { status.replaceChildren(el('li', { class: 'fout' }, 'kies een afdeling, foto\'s en vul het token in.')); knop.disabled = false; return; }
  const nu = new Date();
  const datum = lokaleDatum(nu);
  status.replaceChildren();
  let gelukt = 0, geweigerd = false;
  for (const [i, f] of files.entries()) {
    const regel = el('li', {}, `${f.name}: bezig`); status.append(regel);
    try {
      const doos = await sluitBytes(await verklein(f), WW);
      const naam = `${datum.replaceAll('-', '')}_${String(nu.getHours()).padStart(2, '0')}${String(nu.getMinutes()).padStart(2, '0')}${String(nu.getSeconds()).padStart(2, '0')}_${i + 1}`;
      const inhoud = JSON.stringify({ afdeling, datum, bestand: `${naam}.jpeg`, type: 'image/jpeg', doos });
      const r = await fetch(`https://api.github.com/repos/${REPO}/contents/inbox/${naam}.json`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json' },
        body: JSON.stringify({ message: `inbox: ${afdeling}`, content: tekstB64(inhoud) }),
      });
      if (r.status === 401 || r.status === 403) { schrijf('pierogi-token', null); $('#tokenrij').hidden = false; geweigerd = true; throw new Error('token geweigerd'); }
      if (!r.ok) throw new Error(`github ${r.status}`);
      schrijf('pierogi-token', token); $('#tokenrij').hidden = true;
      regel.textContent = `${f.name}: in de inbox`; gelukt++;
    } catch (err) {
      regel.className = 'fout'; regel.textContent = `${f.name}: niet gelukt (${err.message})`;
      if (geweigerd) break; // de rest zou met hetzelfde token ook falen
    }
  }
  if (gelukt) status.append(el('li', { class: 'klaar' }, `${gelukt} foto's staan klaar. de volgende run leest ze uit.`));
  $('#bestanden').value = '';
  knop.disabled = false;
}
