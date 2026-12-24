// Label « Architecture contemporaine remarquable » (ministère de la Culture, Licence Ouverte 2.0).
// Presque chaque édifice labellisé a sa fiche Wikidata (P380 porte la référence ACR…) : la fiche donne l'identifiant,
// le nom et la photo ; la liste du ministère donne l'architecte, l'année et la position quand Wikidata ne les a pas.

const ACR_CSV = 'https://www.data.gouv.fr/api/1/datasets/r/80b6ac20-41b1-400c-8860-af201ff7dcb6';

export const cle = (s) => (s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

export function lireCsv(texte) { // séparateur |, valeurs entre guillemets
  const lignes = [];
  let ligne = [''], cite = false;
  for (let i = 0; i < texte.length; i++) {
    const c = texte[i];
    if (cite) {
      if (c !== '"') ligne[ligne.length - 1] += c;
      else if (texte[i + 1] === '"') { ligne[ligne.length - 1] += c; i++; }
      else cite = false;
    } else if (c === '"') cite = true;
    else if (c === '|') ligne.push('');
    else if (c === '\n') { lignes.push(ligne); ligne = ['']; }
    else if (c !== '\r') ligne[ligne.length - 1] += c;
  }
  if (ligne.length > 1) lignes.push(ligne);
  const [champs, ...corps] = lignes;
  return corps.map((l) => Object.fromEntries(champs.map((k, i) => [k.replace('\ufeff', ''), (l[i] || '').trim()])));
}

export async function lireAcr(userAgent) {
  const res = await fetch(ACR_CSV, { headers: { 'User-Agent': userAgent } });
  if (!res.ok) throw new Error(`Liste du label : HTTP ${res.status}`);
  const edifices = lireCsv(await res.text());
  if (!edifices.length || !edifices[0].Reference_de_la_notice) throw new Error('Liste du label : format inattendu');
  return edifices.map((e) => {
    const pt = /^(-?[\d.]+),\s*(-?[\d.]+)$/.exec(e.Coordonnees);
    return { ref: e.Reference_de_la_notice, titre: e.Titre_courant, auteurs: e.Auteur_de_l_edifice, annee: anneeAcr(e.Datation_de_l_edifice), pt: pt && [Number(pt[1]), Number(pt[2])] };
  });
}

// « 1975;1976 » : fin de la première campagne ; « 1912;1950 » : 1912, la suite est une transformation
export function anneeAcr(texte) {
  const [debut, ...suite] = (texte.match(/\d{4}/g) || []).map(Number);
  return suite.reduce((a, b) => (b >= a && b - a <= 10 ? b : a), debut || 0);
}

// « Pouillon Fernand (architecte);Dumas (peintre) » → ['Fernand Pouillon'].
// connus : clé → nom tel qu'il est écrit dans Wikidata ; prenoms : premiers mots de ces noms.
const PARTICULE = /^(de|du|des|d'|le|la|van|von)$/i;
export function architectesAcr(texte, connus, prenoms) {
  const noms = texte.replace(/"/g, '').split(/;|(?<=\)),/).map((part) => {
    const m = /^\s*(.+?)\s*(?:\((.*?)\)?|(architecte.*))$/i.exec(part);
    if (!m || !/archi/i.test(m[2] || m[3]) || /^archi(tecte|iitecte)/i.test(m[1])) return '';
    if (/corbusier/i.test(m[1])) return 'Le Corbusier';
    const mots = m[1].replace(/,/g, ' ').split(/\s+/).filter(Boolean), dernier = mots[mots.length - 1];
    let nom = mots;                                                     // agence, nom seul, ou « Prénom Nom »
    if (/archi+tecte/i.test(m[2] || m[3]) && !(prenoms.has(cle(mots[0])) && !prenoms.has(cle(dernier)))) {
      nom = PARTICULE.test(dernier) ? [...mots.slice(1), mots[0]] : [dernier, ...mots.slice(0, -1)]; // « Nom Prénom », l'usage du ministère
      if (nom.length > 2 && PARTICULE.test(nom[nom.length - 1])) nom = [...nom.slice(0, -2), nom[nom.length - 1].toLowerCase(), nom[nom.length - 2]];
    }
    const ordres = mots.map((_, k) => [...mots.slice(k), ...mots.slice(0, k)]);
    return [nom, ...ordres].map((o) => connus.get(cle(o.join(' ')))).find(Boolean) || nom.join(' ');
  });
  return [...new Set(noms.filter(Boolean))].join(', ');
}

// Même bâtiment sous un autre identifiant : architecte commun, à moins de 120 m, avec un mot propre en commun dans le nom
const BANAL = new Set('avec bains centre chapelle cite dans dite ecole edifice eglise ensemble groupe hotel immeuble immeubles logements maison musee parvis pour residence saint sainte salle scolaire theatre tour tours usine ville villa'.split(' '));
const mots = (s) => new Set(cle(s).split(' ').filter((m) => m.length > 3 && !BANAL.has(m)));
export function trouverVoisin(rows, { titre, architectes, pt }) {
  const t = mots(titre), a = mots(architectes);
  return rows.find((r) => Math.abs(r[4] - pt[0]) < 0.0011 && Math.abs(r[5] - pt[1]) < 0.0016
    && [...mots(r[2])].some((m) => a.has(m)) && [...mots(r[1])].some((m) => t.has(m)));
}
