// Nomme les architectes de la base sans confondre les homonymes. Une personne est un identifiant Wikidata, pas un nom.
// gens : identifiant → {nom, ne, mort, fondation, ulan} ; une année inconnue vaut 0.
import { cle } from './ministere.mjs';

// Ce qui n'est pas un auteur, désigné par erreur : style, religion, peuple, ville, bâtiment, métier, prénom, page d'homonymie, personnage de fiction…
export const PAS_AUTEUR = 'Q32880 Q968159 Q1292119 Q6957341 Q1192063 Q879146 Q41710 Q6266 Q4204501 Q3024240 Q164950 Q2578692 Q486972 Q515 Q1549591 Q494721 Q484170 Q747074 Q493522 Q16560 Q33506 Q479716 Q12737077 Q4164871 Q187588 Q355567 Q1047113 Q12379553 Q141131708 Q134261520 Q8513 Q12308941 Q11879590 Q4167410 Q95074 Q15632617'.split(' ');
const NOMS = { // libellés de Wikidata à reprendre
  ZHA: 'Zaha Hadid Architects', // la même agence sous un autre nom : ses œuvres restent ensemble
  Eiffel: 'Gustave Eiffel', 'de Meuron': 'Herzog & de Meuron', 'Eero Saarinen Chair': 'Eero Saarinen', // un nom de famille, une chaire
  'Alexandros Tzonis, 1877 - 1951': 'Alexandros Tzonis', 'Ambrose, I Poynter': 'Ambrose Poynter', 'Andries, I Keldermans': 'Andries Keldermans', 'Ferdinand, III Fellner': 'Ferdinand Fellner III',
  'Pietro, II Camporese': 'Pietro II Camporese', 'Heinrich, the elder Schön': 'Heinrich Schön', 'Matthew, the younger Brettingham': 'Matthew Brettingham le Jeune', 'Victor, François Sabatier': 'Victor François Sabatier',
  'Thomas Cane (Cane, T)': 'Thomas Cane', 'Sir Walter Tapper (1861–1935), RA, PRIBA': 'Walter Tapper', 'Sir Philip Stott, 1st Baronet': 'Philip Stott', "John Wood, l'aîné": "John Wood l'Ancien", 'John Langwith, Senior': 'John Langwith Senior',
  'Giuseppe Antonio Arconati Visconti, IV comte de Lomazzo': 'Giuseppe Antonio Arconati Visconti', 'Tommaso III Malaspina, Marquis of Castevoli': 'Tommaso III Malaspina', 'François Soufflot, dit le Romain': 'François Soufflot dit le Romain',
  'Dominique Perrault Architecture, Paris': 'Dominique Perrault Architecture', 'James Corner, Field Operations': 'James Corner Field Operations', 'Mosher, Drew, Watson and Ferguson (MDWF), Architects (Partnership)': 'Mosher, Drew, Watson and Ferguson',
  'is the national urban planning authority of Singapore, and a statutory board under the Ministry of National Development of the Singapore Government.': 'Urban Redevelopment Authority',
};
const POSTHUME = 30; // un bâtiment peut être achevé sur les plans de son auteur bien après sa mort
const BATIMENT = /archit|engineer|builder|contractor|mason|bricklayer|construct|building|urban|design|sculpt|carpent|planner|landscape|gardener|surveyor|master of the works|obras|golf|developer|joiner|wright|inventor|draughts|draft|industrial|decorator|scenograph|stucc|plaster|artist/i; // métiers, en anglais dans Wikidata
// Une agence garde souvent le nom de son fondateur : à partir de l'année donnée, l'auteur est l'agence
const AGENCES = { 'Emery Roth': [1949, 'Emery Roth & Sons'], 'Albert C. Martin Sr.': [1961, 'Albert C. Martin & Associates'], 'Welton Becket': [1970, 'Welton Becket & Associates'] };

// Une virgule sépare deux architectes. Celle d'un nom d'agence (« Skidmore, Owings and Merrill ») est donc suivie d'une espace insécable.
export const nomSeul = (nom) => (NOMS[nom] || nom)
  .replace(/,\s*(?=(Jr|Sr|Inc|Ltd|LLC|II|III|IV|SCP|Architects|Architekten|Arkitekturbyrå)\b\.?$)/i, ' ') // Arthur Brown, Jr.
  .replace(/^([\p{Script=Cyrillic}-]+|Gasteclou), ([^,]+)$/u, '$2 $1') // Спивачук, Владимир Александрович
  .replace(/,\s+/g, ',\u00a0');

// Relus à la main : auteurs véritables dont le métier est ailleurs (historien, amiral…), et homonymes d'une autre époque
const VRAIS = new Set('Q11426156 Q11453150 Q11523473 Q87648714 Q7791861 Q7105229 Q11399696 Q385679 Q11993673 Q3229797 Q158504'.split(' '));
const HOMONYMES = new Set('Q99468 Q5542735 Q140885139 Q5492815'.split(' '));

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
  for (const r of rows) r[2] = r[2].filter((id) => gens.has(id));
  for (const p of gens.values()) p.nom = nomSeul(p.nom);
  const parNom = new Map();
  for (const id of compter().keys()) { const k = cle(gens.get(id).nom) || gens.get(id).nom; parNom.set(k, [...(parNom.get(k) || []), id]); }
  const groupes = new Map([...parNom.values()].filter((g) => g.length > 1).flatMap((g) => g.map((id) => [id, g])));
  const metiers = await lireMetiers([...compter().keys()].sort());
  // Un cardinal, un patineur ou un botaniste porte le nom de l'architecte : le nom est juste, pas ses dates, sauf si elles s'accordent avec les bâtiments
  const dessus = new Map();
  for (const r of rows) if (r[3]) for (const id of r[2]) dessus.set(id, [...(dessus.get(id) || []), r[3]]);
  let empruntees = 0;
  for (const [id, p] of gens) {
    const m = metiers.get(id), l = dessus.get(id) || [];
    if (!HOMONYMES.has(id) && (!m || VRAIS.has(id) || BATIMENT.test(m) || l.filter((an) => possible(p, an)).length > l.length / 2)) continue;
    if (p.ne || p.mort || p.ulan) empruntees++;
    p.ne = p.mort = p.fondation = p.ulan = 0;
  }

  // Un cycliste, un évêque ou un nageur a parfois été choisi à la place de l'architecte du même nom
  let rendues = 0;
  for (const r of rows) r[2] = [...new Set(r[2].map((id) => {
    const m = metiers.get(id);
    if (!m || BATIMENT.test(m)) return id;
    const vrais = (groupes.get(id) || []).filter((o) => /architect/i.test(metiers.get(o) || '') && possible(gens.get(o), r[3]));
    if (vrais.length !== 1) return id;
    rendues++;
    return vrais[0];
  }))];

  // L'année est celle du bâtiment construit par ses auteurs. Avant leurs 18 ans, bien avant la fondation de leur agence ou longtemps après leur mort,
  // Wikidata date l'institution, un autre usage ou un autre bâtiment : une autre de ses dates la remplace si elle convient, sinon mieux vaut aucune année.
  // Gardée si l'auteur n'a pas de dates, ou si un homonyme a pu construire à cette date : l'erreur est alors peut-être dans le nom.
  const connu = (p) => p.ne || p.mort || p.fondation;
  const convient = (p, annee, apres) => (p.ne || p.mort ? annee >= (p.ne ? p.ne + 18 : p.mort - 75) && annee <= (p.mort ? p.mort + apres : p.ne + 100) : annee >= p.fondation - 10);
  const agence = (p, annee) => AGENCES[p.nom] && annee >= AGENCES[p.nom][0] && AGENCES[p.nom][1];
  const permise = (r, annee, apres = 15) => r[2].some((id) => !connu(gens.get(id)) || agence(gens.get(id), annee) || [id, ...(groupes.get(id) || [])].some((o) => connu(gens.get(o)) && convient(gens.get(o), annee, apres)));
  const annees = new Map();
  for (const r of rows) if (r[3] && r[2].length && !permise(r, r[3])) {
    const autre = (r.dates || []).find((an) => permise(r, an));
    if (autre || !permise(r, r[3], POSTHUME)) annees.set(r, autre || 0);
  }

  // Le plus présent garde son nom seul, comme dans le relevé ; les autres portent leurs dates, sauf si l'année du bâtiment les contredit
  const n = compter(), annuaire = new Map();
  const rang = (id) => [n.get(id) || 0, gens.get(id).ulan ? 1 : 0, -Number(id.slice(1))];
  const principal = new Map([...groupes].map(([id, g]) => [id, g.reduce((a, b) => { const [x, y] = [rang(a), rang(b)], i = x.findIndex((v, k) => v !== y[k]); return y[i] > x[i] ? b : a; })]));
  for (const r of rows) r[2] = [...new Set(r[2].map((id) => {
    const p = gens.get(id);
    if (agence(p, r[3])) return agence(p, r[3]);
    const d = dates(p), seul = !groupes.has(id) || principal.get(id) === id;
    const nom = !seul && d && possible(p, r[3]) ? `${p.nom} (${d})` : p.nom;
    if ((seul || nom !== p.nom) && (d || p.ulan)) annuaire.set(nom, [nom, p.ne, p.mort, p.ulan]);
    return nom;
  }))].join(', ');
  for (const [r, annee] of annees) r[3] = annee; // après les noms : l'année a servi à reconnaître les homonymes
  console.log(`Architectes : ${n.size}, homonymes ${groupes.size}, attributions rendues à l'architecte ${rendues}, dates d'un homonyme retirées ${empruntees}, années remplacées ${[...annees.values()].filter(Boolean).length}, retirées ${[...annees.values()].filter((x) => !x).length}, dans l'annuaire ${annuaire.size}`);
  return [...annuaire.values()].sort((a, b) => (a[0] < b[0] ? -1 : 1));
}
