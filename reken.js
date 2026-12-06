// Rekenwerk in hele centen. Gedeeld door de pagina en de tests.
export const euro = c => '€' + (c / 100).toFixed(2).replace('.', ',');

// Lokale datum als jjjj-mm-dd. toISOString geeft UTC en loopt tussen middernacht en 1 of 2 uur 's nachts een dag achter.
export const lokaleDatum = (nu = new Date()) =>
  `${nu.getFullYear()}-${String(nu.getMonth() + 1).padStart(2, '0')}-${String(nu.getDate()).padStart(2, '0')}`;

// Prijs per kg of liter (of per stuk), afgerond op hele centen. null als de inhoud ontbreekt of niet klopt.
export function perEenheid(centen, inhoud) {
  if (!Number.isFinite(centen) || !(inhoud?.waarde > 0) || !['g', 'ml', 'stuk'].includes(inhoud.eenheid)) return null;
  if (inhoud.eenheid === 'stuk') return { centen: Math.round(centen / inhoud.waarde), eenheid: 'st' };
  return { centen: Math.round(centen * 1000 / inhoud.waarde), eenheid: inhoud.eenheid === 'g' ? 'kg' : 'l' };
}

// Een prijs ouder dan 90 dagen moet opnieuw op de foto.
export const MAX_DAGEN = 90;
export const dagenOud = (datum, vandaag) => Math.floor((Date.parse(vandaag) - Date.parse(datum)) / 864e5);

// Een prijs telt alleen mee met een geldige datum van hooguit MAX_DAGEN geleden.
export function prijsGeldig(pr, vandaag) {
  const dagen = pr ? dagenOud(pr.gezien, vandaag) : NaN;
  return Number.isFinite(dagen) && dagen <= MAX_DAGEN;
}

// Wat er bij het volgende bezoek gefotografeerd moet worden: afdelingen die nooit
// gezien zijn, en afdelingen waarvan de nieuwste foto ouder is dan MAX_DAGEN.
export function fotoOpdrachten(data, vandaag) {
  return data.afdelingen.map(a => {
    const fotos = data.fotos.filter(f => f.afdeling === a.naam);
    if (!fotos.length) return { afdeling: a.naam, reden: 'nog nooit gefotografeerd' };
    const nieuwste = fotos.map(f => f.datum).sort().at(-1);
    const oud = dagenOud(nieuwste, vandaag);
    return oud > MAX_DAGEN ? { afdeling: a.naam, reden: `foto is ${oud} dagen oud` } : null;
  }).filter(Boolean);
}

// Dezelfde keuze voor iedereen op dezelfde dag, morgen een andere.
export function vanDeDag(lijst, vandaag) {
  if (!lijst.length) return null;
  const n = Math.floor(Date.parse(vandaag) / 864e5);
  return lijst[n % lijst.length];
}

// verschil < 0: hier goedkoper per eenheid. -0.3 = 30% goedkoper dan ah.
// null als een van beide prijzen of inhouden ontbreekt, of als de eenheden niet vergelijkbaar zijn (g tegen ml, stuk tegen g).
export function vergelijk(p) {
  const hier = p.prijs && perEenheid(p.prijs.centen, p.inhoud);
  const ah = p.ah && perEenheid(p.ah.centen, p.ah.inhoud);
  if (!hier || !ah || hier.eenheid !== ah.eenheid || !(ah.centen > 0)) return null;
  return { hier: hier.centen, ah: ah.centen, eenheid: hier.eenheid, verschil: hier.centen / ah.centen - 1 };
}
