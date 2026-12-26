// Listes du ministère de la Culture (Licence Ouverte 2.0) : label « Architecture contemporaine remarquable »,
// et monuments historiques bâtis au 20e siècle dont l'architecte est nommé ; les plus anciens ont été relus un par un (merimee.json).
// Presque chaque édifice a sa fiche Wikidata (P380 porte la référence ACR… ou PA…) : la fiche donne l'identifiant,
// le nom et la photo ; la liste du ministère donne l'architecte, l'année et la position quand Wikidata ne les a pas.

const LABEL = '80b6ac20-41b1-400c-8860-af201ff7dcb6', MONUMENTS = '3a52af4a-f9da-4dcc-8110-b07774dfb3bc'; // ressources data.gouv.fr

export const cle = (s) => (s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

export function lireCsv(texte) { // séparateur |, valeurs entre guillemets ; par morceaux entiers, un caractère à la fois prenait 2 Go
  const lignes = [], valeur = /(?:"([^"]*(?:""[^"]*)*)"|([^|\r\n]*))(\||\r?\n|$)/y;
  let ligne = [];
  while (valeur.lastIndex < texte.length) {
    const m = valeur.exec(texte);
    if (!m) throw new Error('Liste du ministère illisible');
    ligne.push(m[1] === undefined ? m[2] : m[1].replaceAll('""', '"'));
    if (m[3] !== '|') { lignes.push(ligne); ligne = []; }
  }
  const [champs, ...corps] = lignes.filter((l) => l.length > 1);
  return corps.map((l) => Object.fromEntries(champs.map((k, i) => [k.replace('\ufeff', ''), (l[i] || '').trim()])));
}

const propre = (t = '') => t.replace(/[^\S\n]+/g, ' ').replace(/ ?\n\s*/g, '\n').trim();
const court = (t, n = 1500) => (t.length <= n ? t : (/^[\s\S]*[\p{Ll}\d)»"’][.!?…](?=\s)/u.exec(t.slice(0, n)) || [t.slice(0, n) + '…'])[0]); // jusqu'à la fin d'une phrase

async function lire(ressource, userAgent, [ref, titre, position]) {
  const res = await fetch('https://www.data.gouv.fr/api/1/datasets/r/' + ressource, { headers: { 'User-Agent': userAgent } });
  if (!res.ok) throw new Error(`Liste ${ressource} : HTTP ${res.status}`);
  const edifices = lireCsv(await res.text());
  if (!edifices.length || !edifices[0][ref]) throw new Error(`Liste ${ressource} : format inattendu`);
  return edifices.map((e) => {
    const pt = /^(-?[\d.]+),\s*(-?[\d.]+)$/.exec(e[position]);
    return {
      ref: e[ref], titre: e[titre], auteurs: e.Auteur_de_l_edifice, annee: anneeDes(e.Datation_de_l_edifice),
      siecles: e.Siecle_de_la_campagne_principale_de_construction, historique: propre(e.Historique || e.Description_historique), description: propre(e.Description_de_l_edifice), adresse: propre(e.Adresse_forme_editoriale), pt: pt && [Number(pt[1]), Number(pt[2])],
    };
  });
}

export async function lireMinistere(userAgent) {
  const label = await lire(LABEL, userAgent, ['Reference_de_la_notice', 'Titre_courant', 'Coordonnees']);
  const monuments = await lire(MONUMENTS, userAgent, ['Reference', 'Titre_editorial_de_la_notice', 'coordonnees_au_format_WGS84']);
  const notices = new Map([...label, ...monuments].map((e) => [e.ref, [e.ref, e.adresse, court(e.historique), court(e.description)]]));
  return { edifices: [...label, ...monuments.filter(du20e)], monuments: new Map(monuments.map((e) => [e.ref, e])), notices };
}

// Bâti au 20e siècle et signé. Un château médiéval repris vers 1920 est écarté : on ne saurait dire de qui est l'architecte nommé.
export const du20e = (e) => /archi/i.test(e.auteurs) && /2[01]e/.test(e.siecles) && !/1\de/.test(e.siecles.replace(/limite 19e siècle/g, ''));

// « 1975;1976 » : fin de la première campagne ; « 1912;1950 » : 1912, la suite est une transformation
export function anneeDes(texte) {
  const [debut, ...suite] = (texte.match(/\d{4}/g) || []).map(Number);
  return suite.reduce((a, b) => (b >= a && b - a <= 10 ? b : a), debut || 0);
}

export const sansOrdre = (k) => k.split(' ').sort().join(' '); // Johan Otto von Spreckelsen, Spreckelsen Johan Otto von

// « Pouillon Fernand (architecte);Dumas (peintre) » → ['Fernand Pouillon'].
// connus : clé → nom tel qu'il est écrit dans Wikidata ; prenoms : premiers mots de ces noms.
const PARTICULE = /^(de|du|des|d'|le|la|van|von)$/i;
export function architectesDe(texte, connus, prenoms) {
  const noms = texte.replace(/"/g, '').split(/;|(?<=\)),/).map((part) => {
    const m = /^\s*(.+?)\s*(?:\((.*?)\)?|(architecte.*))$/i.exec(part);
    if (!m || !/archi/i.test(m[2] || m[3]) || /^archi(tecte|iitecte)/i.test(m[1])) return '';
    if (/corbusier/i.test(m[1])) return 'Le Corbusier';
    const mots = m[1].replace(/,/g, ' ').split(/\s+/).filter(Boolean), dernier = mots[mots.length - 1];
    let nom = mots;                                                       // agence, nom seul, ou « Prénom Nom »
    if (/archi+tecte/i.test(m[2] || m[3]) && !(prenoms.has(cle(mots[0])) && !prenoms.has(cle(dernier)))) {
// « Nom Prénom », l'usage du ministère ; « Expert Roger Henri » : deux prénoms, « Le Couteur Jean » : deux mots de nom
      nom = PARTICULE.test(dernier) || mots.slice(1).every((m) => prenoms.has(cle(m)) && !PARTICULE.test(m)) ? [...mots.slice(1), mots[0]] : [dernier, ...mots.slice(0, -1)];
      if (nom.length > 2 && PARTICULE.test(nom[nom.length - 1])) nom = [...nom.slice(0, -2), nom[nom.length - 1].toLowerCase(), nom[nom.length - 2]];
    }
    return connus.get(cle(nom.join(' '))) || connus.get(sansOrdre(cle(nom.join(' ')))) || nom.join(' ').replace(/\p{Lu}{2,}/gu, (m) => m[0] + m.slice(1).toLowerCase()); // PAYRET-DORTAIL
  });
  return [...new Set(noms.filter((n) => /\p{L}/u.test(n)))].join(', ');
}

// Une notice nomme aussi qui est intervenu plus tard. Son historique les distingue : si certains est vrai et qu'il cite des
// architectes, seuls ceux-là sont gardés. D'un monument historique, il écarte en plus les restaurateurs (Pierre Barbe, villa Cavrois) ;
// pas d'un édifice labellisé, où la transformation est souvent l'œuvre distinguée (Andrea Bruno, château de Lichtenberg).
export function batisseurs({ ref, architectes, historique }, certains) {
  const h = ` ${cle(historique)} `, liste = architectes.split(', ');
  const role = (nom) => {
    const mots = cle(nom).split(' '), famille = ` ${mots.findLast((m) => m.length > 3) || mots.at(-1)} `, avant = [];
    for (let i = h.indexOf(famille); i >= 0; i = h.indexOf(famille, i + 1)) avant.push(h.slice(Math.max(0, i - 90), i));
    if (!avant.length) return 'absent';
    return ref.startsWith('PA') && avant.every((t) => /restaur(?!ant)|rehabilit|renov|transform/.test(t)) ? 'restaurateur' : 'auteur';
  };
  const cites = liste.filter((nom) => role(nom) === 'auteur'), autres = liste.filter((nom) => role(nom) !== 'restaurateur');
  return (certains && cites.length ? cites : autres.length ? autres : liste).join(', ');
}

// Même bâtiment sous un autre identifiant : architecte commun, à moins de 120 m, avec un mot propre en commun dans le nom
const BANAL = new Set('avec bains centre chapelle cite dans dite ecole edifice eglise ensemble groupe hotel immeuble immeubles logements maison musee parvis pour residence saint sainte salle scolaire theatre tour tours usine ville villa'.split(' '));
const mots = (s) => new Set(cle(s).split(' ').filter((m) => m.length > 3 && !BANAL.has(m)));
export function trouverVoisin(rows, { titre, architectes, pt }) {
  const t = mots(titre), a = mots(architectes);
  return rows.find((r) => Math.abs(r[4] - pt[0]) < 0.0011 && Math.abs(r[5] - pt[1]) < 0.0016
    && [...mots(r[2])].some((m) => a.has(m)) && [...mots(r[1])].some((m) => t.has(m)));
}
