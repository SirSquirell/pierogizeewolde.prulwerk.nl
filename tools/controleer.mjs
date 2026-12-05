// Controleert de catalogus voordat hij versleuteld wordt. Geeft een lijst fouten terug.
export function controleer(data) {
  const fouten = [];
  if (!Array.isArray(data.producten)) return ['producten ontbreekt'];
  const ids = new Set();
  for (const p of data.producten) {
    const w = `${p.id ?? '?'}:`;
    if (!p.id || ids.has(p.id)) fouten.push(`${w} id ontbreekt of is dubbel`);
    ids.add(p.id);
    if (!p.naam || !p.categorie) fouten.push(`${w} naam of categorie ontbreekt`);
    if (!p.vertaling?.nl || !p.vertaling?.en) fouten.push(`${w} vertaling nl en en ontbreekt`);
    if (!p.foto) fouten.push(`${w} foto ontbreekt: zonder foto weet je niet waar het ligt`);
    if (p.inhoud && !(p.inhoud.waarde > 0 && ['g', 'ml', 'stuk'].includes(p.inhoud.eenheid))) fouten.push(`${w} inhoud klopt niet`);
    for (const [label, pr] of [['prijs', p.prijs], ['ah', p.ah]]) {
      if (!pr) continue;
      if (!Number.isInteger(pr.centen) || pr.centen <= 0) fouten.push(`${w} ${label} moet hele centen zijn`);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(pr.gezien || '')) fouten.push(`${w} ${label} mist datum`);
    }
  }
  return fouten;
}
