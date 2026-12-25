// Nomme les architectes de la base sans confondre les homonymes. Une personne est un identifiant Wikidata, pas un nom.
// gens : identifiant → {nom, ne, mort, ulan} ; ne et mort valent 0 si l'année n'est pas connue.
import { cle } from './ministere.mjs';

const LIEU = /^(musée|palais) /i; // un bâtiment désigné par erreur comme architecte
const NOMS = { ZHA: 'Zaha Hadid Architects' }; // la même agence sous un autre nom : ses œuvres restent ensemble
const BATIMENT = /archit|engineer|builder|contractor|mason|construct|urban|designer|sculpt|carpent/i; // métiers, en anglais dans Wikidata

const possible = (p, annee) => !annee || ((!p.ne || annee >= p.ne + 18) && (!p.mort || annee <= p.mort + 15));
const dates = (p) => (p.ne || p.mort ? `${p.ne || '?'}-${p.mort || (p.ne < 1915 ? '?' : '')}` : ''); // 1831-1890, 1948-, ?-1652, 1825-?

// rows : la colonne des architectes contient des identifiants, elle reçoit des noms.
// lireMetiers(identifiants) → Map identifiant → métiers. Rend l'annuaire : [nom, naissance, mort, ULAN], sans les inconnus.
export async function nommer(rows, gens, lireMetiers) {
  const compter = () => {
    const n = new Map();
    for (const r of rows) for (const id of r[2]) n.set(id, (n.get(id) || 0) + 1);
    return n;
  };
  for (const r of rows) r[2] = r[2].filter((id) => gens.has(id) && !LIEU.test(gens.get(id).nom));
  for (const p of gens.values()) p.nom = NOMS[p.nom] || p.nom;
  const parNom = new Map();
  for (const id of compter().keys()) { const k = cle(gens.get(id).nom) || gens.get(id).nom; parNom.set(k, [...(parNom.get(k) || []), id]); }
  const groupes = new Map([...parNom.values()].filter((g) => g.length > 1).flatMap((g) => g.map((id) => [id, g])));
  const metiers = await lireMetiers([...groupes.keys()].sort());

  // Un cycliste, un évêque ou un nageur a parfois été choisi à la place de l'architecte du même nom
  let rendues = 0;
  for (const r of rows) r[2] = [...new Set(r[2].map((id) => {
    const m = metiers.get(id);
    if (!m || BATIMENT.test(m)) return id;
    const vrais = groupes.get(id).filter((o) => /architect/i.test(metiers.get(o) || '') && possible(gens.get(o), r[3]));
    if (vrais.length !== 1) return id;
    rendues++;
    return vrais[0];
  }))];

  // Une année d'avant les 18 ans de tous les auteurs est celle d'un bâtiment antérieur ou de l'institution : mieux vaut aucune année.
  // Gardée si un homonyme a pu construire à cette date : l'erreur est alors peut-être dans le nom.
  const tropTot = (id, annee) => gens.get(id).ne && annee < gens.get(id).ne + 18 && !(groupes.get(id) || []).some((o) => gens.get(o).ne && possible(gens.get(o), annee));
  const antidates = rows.filter((r) => r[3] && r[2].length && r[2].every((id) => tropTot(id, r[3])));

  // Le plus présent garde son nom seul, comme dans le relevé ; les autres portent leurs dates, sauf si l'année du bâtiment les contredit
  const n = compter(), annuaire = new Map();
  const rang = (id) => [n.get(id) || 0, gens.get(id).ulan ? 1 : 0, -Number(id.slice(1))];
  const principal = new Map([...groupes].map(([id, g]) => [id, g.reduce((a, b) => { const [x, y] = [rang(a), rang(b)], i = x.findIndex((v, k) => v !== y[k]); return y[i] > x[i] ? b : a; })]));
  for (const r of rows) r[2] = [...new Set(r[2].map((id) => {
    const p = gens.get(id), d = dates(p), seul = !groupes.has(id) || principal.get(id) === id;
    const nom = !seul && d && possible(p, r[3]) ? `${p.nom} (${d})` : p.nom;
    if ((seul || nom !== p.nom) && (d || p.ulan)) annuaire.set(nom, [nom, p.ne, p.mort, p.ulan]);
    return nom;
  }))].join(', ');
  for (const r of antidates) r[3] = 0; // après les noms : l'année a servi à reconnaître les homonymes
  console.log(`Architectes : ${n.size}, homonymes ${groupes.size}, attributions rendues à l'architecte ${rendues}, années impossibles ${antidates.length}, dans l'annuaire ${annuaire.size}`);
  return [...annuaire.values()].sort((a, b) => (a[0] < b[0] ? -1 : 1));
}
