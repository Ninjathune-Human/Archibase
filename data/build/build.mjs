// Construit data/reference.json : bâtiments Wikidata ayant un architecte (P84) et des coordonnées (P625),
// avec leur photo (P18) et leurs identifiants PSS-archi (P1838) et archINFORM (P5383) s'ils existent,
// complétés par les listes du ministère de la Culture (voir ministere.mjs). Un bâtiment n'a jamais qu'une ligne.
// Exécuté chaque semaine par .github/workflows/build-reference.yml (Node 20+, fetch natif).
//
// Et data/architectes.json : dates et identifiant ULAN (Getty) des architectes de la base ;
// data/notices/ : adresse, histoire et description des édifices du ministère.
//
// Cinq étapes, pour rester sous la limite de 60 s par requête de Wikidata :
//   1. liste des identifiants (requête légère, sans libellés), puis des architectes ;
//   2. détails par lots de BATCH identifiants (libellé, architectes, dates, coordonnées, photo) ;
//   3. noms des architectes, homonymes séparés (voir architectes.mjs) ;
//   4. édifices du ministère dont la fiche Wikidata n'a pas d'architecte : il vient de la liste ;
//   5. doublons relus à la main : leurs informations sont réunies ; valeurs relues (relu.json) ; bâtiments disparus et projets non construits.

import { writeFile, readFile, mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { architectesDe, batisseurs, cle, lireMinistere, sansOrdre, trouverVoisin } from './ministere.mjs';
import { nommer, PAS_AUTEUR } from './architectes.mjs';
import { DOUBLES } from './doubles.mjs';

const ENDPOINT = 'https://query.wikidata.org/sparql';
// La politique Wikimedia exige un User-Agent identifiant le projet.
const USER_AGENT = 'Atlas-Archibase/1.0 (https://github.com/Ninjathune-Human/Archibase)';
const BATCH = 200;
const PAUSE_MS = 1000;
const MAX_RETRIES = 5;

// États de Wikidata : ce qui a disparu, ce qui n'a pas été construit, ce qui tient encore debout
const DISPARU = 'Q19860854 Q56556915 Q57644089 Q96378286 Q96354572 Q21745157 Q96382832 Q96353874 Q26883973 Q106027951 Q5385027';
const PROJET = 'Q105821051 Q21514702 Q30108381'; // abandonné ou jamais construit ; « proposé » ne suffit pas, la fiche survit souvent au chantier
const DEBOUT = 'Q56557591 Q55654238 Q55570821 Q29415466 Q1370468 Q27132179 Q75505084 Q2086116 Q12377751 Q98937704 Q60539160 Q63187954';

const here = dirname(fileURLToPath(import.meta.url));
const OUT = join(here, '..', 'reference.json'), ANNUAIRE = join(here, '..', 'architectes.json');
const LANGUES = 'fr,en,mul,de,es,it,nl,pt,ca,pl,cs,sv,da,nb,fi,ja,zh,ko,ru,eu,gl,hu,ro,tr,sk,sl,hr,et,lv,lt,lb,nn,is,ga,cy,id,vi,eo,de-at,en-gb,pt-br,uk,be,be-tarask,bg,sr,mk,el,he,hy,ka,ar,fa,az,tt';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function sparql(query) {
  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Accept': 'application/sparql-results+json',
        'User-Agent': USER_AGENT,
      },
      body: 'query=' + encodeURIComponent(query),
    });
    if (res.ok) {
      // Wikidata peut couper une réponse volumineuse en cours d'envoi tout en la déclarant réussie :
      // une réponse illisible est traitée comme un incident passager, et l'on réessaie.
      try {
        return JSON.parse(await res.text()).results.bindings;
      } catch (e) {
        const wait = attempt * 15000;
        console.warn(`Réponse Wikidata incomplète (${e.message}), nouvel essai ${attempt}/${MAX_RETRIES} dans ${wait / 1000}s`);
        await sleep(wait);
        continue;
      }
    }
    const wait = res.status === 429
      ? (Number(res.headers.get('retry-after')) || 30) * 1000
      : attempt * 5000;
    console.warn(`HTTP ${res.status}, nouvel essai ${attempt}/${MAX_RETRIES} dans ${wait / 1000}s`);
    await sleep(wait);
  }
  throw new Error('Wikidata ne répond pas après plusieurs essais');
}

function parsePoint(wkt) {
  const m = /Point\(([-\d.eE]+)\s+([-\d.eE]+)\)/.exec(wkt || '');
  return m ? [Number(m[2]), Number(m[1])] : null; // [lat, lng]
}

const round = (n) => Math.round(n * 1e5) / 1e5;

const idDe = (r) => r.item.value.split('/').pop();

async function listIds() {
  const rows = await sparql(`
    SELECT DISTINCT ?item WHERE {
      ?item wdt:P84 [] ; wdt:P625 [] .
    }`);
  return rows.map(idDe);
}

// Une date n'est lue que si elle est connue à l'année près : « XXe siècle » est enregistré comme l'an 2000.
const date = (prop, v) => `
      OPTIONAL {
        ?item p:${prop} ?s${v} . ?s${v} a wikibase:BestRank ; psv:${prop} ?v${v} .
        ?v${v} wikibase:timePrecision ?p${v} ; wikibase:timeValue ?t${v} . FILTER(?p${v} >= 9) BIND(YEAR(?t${v}) AS ?${v})
      }`;

async function lireArchitectes() {
  const exclus = new Set((await sparql(`SELECT DISTINCT ?item WHERE { VALUES ?t { ${PAS_AUTEUR.map((q) => 'wd:' + q).join(' ')} } ?item wdt:P31 ?t . ?o wdt:P84 ?item ; wdt:P625 [] . }`)).map(idDe));
  const ids = [...new Set((await sparql('SELECT DISTINCT ?item WHERE { ?o wdt:P84 ?item ; wdt:P625 [] . }')).map(idDe))].filter((id) => /^Q\d+$/.test(id) && !exclus.has(id)).sort(); // « inconnu » n'est pas quelqu'un
  const gens = new Map();
  for (let i = 0; i < ids.length; i += 2 * BATCH) {
    for (const r of await sparql(`
      SELECT ?item ?itemLabel (MIN(?d1) AS ?ne) (MIN(?d2) AS ?mort) (MIN(?d3) AS ?fondation) (MIN(?u) AS ?ulan) WHERE {
        VALUES ?item { ${ids.slice(i, i + 2 * BATCH).map((q) => 'wd:' + q).join(' ')} }${date('P569', 'd1')}${date('P570', 'd2')}${date('P571', 'd3')}
        OPTIONAL { ?item wdt:P245 ?u . }
        SERVICE wikibase:label { bd:serviceParam wikibase:language "${LANGUES}" . }
      } GROUP BY ?item ?itemLabel`)) {
      const nom = r.itemLabel ? r.itemLabel.value : '', an = (k) => (r[k] ? Number(r[k].value) : 0);
      if (nom && !/^Q\d+$/.test(nom)) {
        const vie = !an('ne') || !an('mort') || an('mort') - an('ne') >= 18; // sinon, des dates d'activité
        gens.set(idDe(r), { nom, ne: vie ? an('ne') : 0, mort: vie ? an('mort') : 0, fondation: an('fondation'), ulan: an('ulan') });
      }
    }
    await sleep(PAUSE_MS);
  }
  console.log(`Architectes lus : ${gens.size}`);
  return gens;
}

async function lireMetiers(ids) {
  const metiers = new Map();
  for (let i = 0; i < ids.length; i += 5 * BATCH) {
    for (const r of await sparql(`SELECT ?item (GROUP_CONCAT(DISTINCT ?m; separator="|") AS ?metiers) WHERE {
      VALUES ?item { ${ids.slice(i, i + 5 * BATCH).map((q) => 'wd:' + q).join(' ')} } ?item wdt:P106/rdfs:label ?m . FILTER(LANG(?m) = "en") } GROUP BY ?item`)) metiers.set(idDe(r), r.metiers.value);
    await sleep(PAUSE_MS);
  }
  return metiers;
}

// Année d'ouverture, sinon d'achèvement ou de fin des travaux, sinon la date de création, qui est souvent celle du projet.
// Une ouverture bien plus tardive est celle d'un autre usage (château ouvert au public) : elle est écartée.
function anneeDe(r) {
  const [creation, ouverture, achevement, fin] = ['creation', 'ouverture', 'achevement', 'fin'].map((k) => (r[k] ? Number(r[k].value) : 0));
  return [ouverture, achevement, fin].find((y) => y && (!creation || (y >= creation && y - creation <= 25))) || creation;
}

async function details(ids, avecArchitecte = true) {
  const values = ids.map((q) => 'wd:' + q).join(' ');
  return sparql(`
    SELECT ?item ?itemLabel
           (GROUP_CONCAT(DISTINCT STR(?coord); separator="|") AS ?c) (GROUP_CONCAT(DISTINCT STR(?img); separator="|") AS ?i) (SAMPLE(?pssv) AS ?pss) (SAMPLE(?aiv) AS ?ai)
           (MIN(?d1) AS ?creation) (MIN(?d2) AS ?ouverture) (MIN(YEAR(?t3)) AS ?fin) (MIN(YEAR(?t4)) AS ?achevement)
           (GROUP_CONCAT(DISTINCT ?d2; separator="|") AS ?ouvertures) (GROUP_CONCAT(DISTINCT YEAR(?t3); separator="|") AS ?fins) (GROUP_CONCAT(DISTINCT YEAR(?t4); separator="|") AS ?achevements) (GROUP_CONCAT(DISTINCT ?d1; separator="|") AS ?creations)
           ${avecArchitecte ? '(GROUP_CONCAT(DISTINCT STR(?arch); separator="|") AS ?a)' : ''}
    WHERE {
      VALUES ?item { ${values} }
      ${avecArchitecte ? '?item wdt:P625 ?coord ; wdt:P84 ?arch .' : 'OPTIONAL { ?item wdt:P625 ?coord . }'}
      OPTIONAL { ?item wdt:P18 ?img . }${date('P571', 'd1')}${date('P1619', 'd2')}
      OPTIONAL { ?item p:P793 ?s3 . ?s3 ps:P793 wd:Q385378 ; pq:P582 ?t3 . }
      OPTIONAL { ?item p:P571 ?s4 . ?s4 pq:P518|pq:P3831 wd:Q59913255 ; ps:P571 ?t4 . }
      OPTIONAL { ?item wdt:P1838 ?pssv . }
      OPTIONAL { ?item wdt:P5383 ?aiv . }
      SERVICE wikibase:label { bd:serviceParam wikibase:language "${LANGUES}" . ?item rdfs:label ?itemLabel . }
    }
    GROUP BY ?item ?itemLabel`);
}

// Wikidata a parfois plusieurs positions ou plusieurs photos, et les rend dans n'importe quel ordre : on garde celle de la dernière construction
const connues = new Map();
const garder = (liste, ancienne) => { const l = [...new Set(liste)].sort(); return l.includes(ancienne) ? ancienne : l[0] || ''; };

// Une ligne de la base ; a : ce que dit la liste du ministère, pour ce que Wikidata n'a pas
function ligne(r, a) {
  const avant = connues.get(Number(idDe(r).slice(1))) || [];
  const pts = (r.c ? r.c.value.split('|') : []).map(parsePoint).filter(Boolean).map((x) => x.map(round).join());
  const pt = pts.length ? garder(pts, `${avant[4]},${avant[5]}`).split(',').map(Number) : a && a.pt;
  if (!pt) return null;
  // Un libellé égal au QID signifie « aucun nom dans les langues demandées » : inutile à afficher.
  const nom = r.itemLabel ? r.itemLabel.value : '', title = nom && !/^Q\d+$/.test(nom) ? nom : a ? a.titre : '';
  const architects = r.a ? r.a.value.split('|').map((u) => u.split('/').pop()) : a ? a.architectes : ''; // identifiants, nommés ensuite
  if (!title || (a && !architects)) return null;
  const file = garder(r.i && r.i.value ? r.i.value.split('|').map((u) => decodeURIComponent(u.split('/Special:FilePath/').pop())) : [], avant[6]);
  const l = [Number(idDe(r).slice(1)), title, architects, anneeDe(r), round(pt[0]), round(pt[1]), file, r.pss ? r.pss.value : '', r.ai ? r.ai.value : ''];
  l.dates = ['ouvertures', 'achevements', 'fins', 'creations'].flatMap((k) => (r[k] ? r[k].value.split('|').map(Number).filter(Boolean) : [])); // non enregistrées : voir architectes.mjs
  return l;
}

async function parLots(ids, avecArchitecte, faire) {
  for (let i = 0; i < ids.length; i += BATCH) {
    for (const r of (await details(ids.slice(i, i + BATCH), avecArchitecte)).sort((a, b) => (idDe(a) < idDe(b) ? -1 : 1))) faire(r); // ordre stable
    console.log(`Détails : ${Math.min(i + BATCH, ids.length)}/${ids.length}`);
    await sleep(PAUSE_MS);
  }
}

// Ce que la liste dit mieux que Wikidata. Elle ne contient que des œuvres du 20e siècle : une année plus ancienne est celle
// d'un état antérieur (la gare de Brest de 1865, celle d'Urbain Cassan est de 1932). « Kléber » seul ne dit pas une station de métro.
function preciser(r, e) {
  r[9] = e.ref;
  if (r[3] < 1890 || e.annee - r[3] > 10) r[3] = e.annee; // Wikidata date parfois l'institution : l'école d'architecture de Nantes, 1919
  if (e.titre.startsWith('Métropolitain')) r[1] = e.titre;
}

// Édifices du ministère : la référence de la notice s'ajoute au bâtiment déjà présent, sinon le bâtiment entre dans la base
async function ajouterMinistere(rows, edifices) {
  const connus = new Map(), premiers = new Map();
  for (const r of rows) for (const nom of r[2].split(', ')) {
    const k = cle(nom), [prenom, suite] = k.split(' ');
    for (const c of [k, sansOrdre(k)]) if (c && !connus.has(c)) connus.set(c, nom);
    if (suite) premiers.set(prenom, (premiers.get(prenom) || 0) + 1);
  }
  const prenoms = new Set([...premiers].filter(([, n]) => n >= 5).map(([p]) => p));
  const parId = new Map(rows.flatMap((r) => [r[0], ...(r[10] || [])].map((id) => [id, r]))), qids = new Map();
  const fiches = (await sparql('SELECT ?item ?ref WHERE { ?item wdt:P380 ?ref . FILTER(STRSTARTS(?ref, "ACR") || STRSTARTS(?ref, "PA")) }'))
    .map(({ item, ref }) => [ref.value, Number(item.value.split('/Q').pop())]).sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : a[1] - b[1]));
  for (const [ref, id] of fiches) qids.set(ref, [...(qids.get(ref) || []), id]);

  const absents = new Map();
  let deja = 0;
  for (const e of edifices) {
    e.architectes = architectesDe(e.auteurs, connus, prenoms);
    const ids = qids.get(e.ref) || [];
    // Les fiches du label ont été créées en série, parfois à côté d'une fiche existante ; celles des monuments historiques l'ont été une à une.
    const chercher = e.pt && (!ids.length || e.ref.startsWith('ACR'));
    const present = ids.map((q) => parId.get(q)).find(Boolean) || (chercher && trouverVoisin(rows, e));
    if (present) {
      present[2] = reunirNoms(present[2], batisseurs(e, !!present[2])); // un nom de plus demande une preuve
      preciser(present, e);
      deja++;
    } else if (ids.length && e.architectes) {
      e.architectes = batisseurs(e, false);
      absents.set('Q' + ids[0], e);
    }
  }
  for (const [ref, id] of fiches) { const r = parId.get(id); if (r && !r[9]) r[9] = ref; } // monuments d'avant le 20e siècle, déjà dans la base

  const avant = rows.length;
  await parLots([...absents.keys()].sort(), false, (r) => {
    const e = absents.get(idDe(r)), l = ligne(r, e);
    if (l) { preciser(l, e); rows.push(l); }
  });
  console.log(`Ministère : ${edifices.length} édifices, ${deja} déjà dans la base, ${rows.length - avant} ajoutés`);
}

// Monuments d'avant le 20e siècle : une notice nomme aussi bien l'auteur que le restaurateur. merimee.json contient ceux dont
// l'historique a été lu, avec leur architecte et leur année d'achèvement. Un bâtiment déjà présent garde ses valeurs.
async function ajouterAnciens(rows, monuments, choisis) {
  const presents = new Map(rows.flatMap((r) => [r[0], ...(r[10] || [])].map((id) => [id, r]))), absents = new Map();
  for (const [ref, [id, architectes, annee, titre]] of Object.entries(choisis)) {
    const { titre: courant = '', pt } = monuments.get(ref) || {}, present = presents.get(id);
    if (present) present[9] ||= ref; else absents.set('Q' + id, { ref, architectes, annee, titre: titre || courant, impose: titre, pt });
  }
  const avant = rows.length;
  await parLots([...absents.keys()].sort(), false, (r) => {
    const e = absents.get(idDe(r)), l = ligne(r, e);
    if (l) { l[1] = e.impose || l[1]; l[3] = e.annee; l[9] = e.ref; rows.push(l); }
  });
  console.log(`Monuments anciens : ${rows.length - avant} ajoutés sur ${Object.keys(choisis).length}`);
}

// Réalisations récentes relevées une à une (recents.json). Quand Wikidata en apprend une, sa ligne garde nos valeurs et nos numéros.
async function ajouterRecents(rows, oeuvres) {
  const parId = new Map(rows.flatMap((r) => [r[0], ...(r[10] || [])].map((id) => [id, r]))), lignes = new Map(), nouvelles = [];
  for (const [id, titre, architectes, annee, lat, lng, page] of oeuvres) {
    const r = parId.get(id) || rows.find((x) => Math.abs(x[4] - lat) < 0.0011 && Math.abs(x[5] - lng) < 0.0016 && cle(x[1]) === cle(titre)); // même nom, à moins de 120 m
    if (!r) { lignes.set(id, [id, titre, architectes, annee, lat, lng, '', '', '', page]); nouvelles.push(id); continue; }
    [r[2], r[3], r[9]] = [architectes, annee, r[9] || page];
    if (r[0] !== id && !(r[10] || []).includes(id)) r[10] = [...(r[10] || []), id];
  }
  await parLots(nouvelles.filter((id) => id > 0).map((id) => 'Q' + id).sort(), false, (r) => { const l = ligne(r); if (l) for (const i of [6, 7, 8]) lignes.get(l[0])[i] = l[i]; });
  rows.push(...lignes.values());
  console.log(`Réalisations récentes : ${lignes.size} ajoutées, ${oeuvres.length - lignes.size} déjà dans la base`);
}

// « Jean Ginsberg » s'ajoute, « J. Ginsberg » non : un nom de famille déjà présent suffit
function reunirNoms(noms, autres) {
  const presents = new Set(cle(noms).split(' '));
  const connu = (mots) => mots.some((m) => m.length > 3 && presents.has(m)) || mots.every((m) => presents.has(m)); // le second cas : Ali Tur, AJN
  return [noms, ...autres.split(', ').filter((nom) => !connu(cle(nom).split(' ')))].filter(Boolean).join(', ');
}

// Réunit sur la ligne gardée ce que l'autre est seule à savoir, et retient son identifiant : une fiche du relevé peut le porter
function completer(garde, autre) {
  garde[2] = reunirNoms(garde[2], autre[2]);
  for (const i of [3, 6, 7, 8, 9]) garde[i] = garde[i] || autre[i] || (i === 3 ? 0 : '');
  garde[10] = [...new Set([...(garde[10] || []), autre[0], ...(autre[10] || [])])];
}

// Un même bâtiment sous deux fiches Wikidata : une seule ligne
function reunirDoubles(rows, paires) {
  const parId = new Map(rows.map((r) => [r[0], r])), retirees = new Set();
  for (const [a, b] of paires) {
    const garde = parId.get(a) || parId.get(b), autre = parId.get(b);
    if (!garde) continue;
    if (autre && autre !== garde) { completer(garde, autre); retirees.add(autre); parId.set(b, garde); }
    else completer(garde, [garde[0] === a ? b : a, '', '']);
  }
  return rows.filter((r) => !retirees.has(r));
}

// Une valeur relue pour le relevé vaut aussi pour la base ; relu.json contient ce qui a été relu dans la base seule,
// positions.json les bâtiments que Wikidata place à plus de 100 m de leur tracé dans OpenStreetMap,
// annees.json les années d'achèvement lues dans les encarts de Wikipédia, là où Wikidata ne dit rien ou donne le début du chantier,
// et merimee.json celles des notices, pour ce qui reste sans année
function reporter(rows, champs, relu, positions, annees, notices) {
  for (const r of rows) {
    const { title, architect, year } = champs['Q' + r[0]] || {}, { titre, architecte, annee } = relu['Q' + r[0]] || {}, position = positions['Q' + r[0]];
    if (titre || title) r[1] = titre || title[1];
    if (architecte !== undefined || architect) r[2] = architecte !== undefined ? architecte : architect[1];
    if (annee !== undefined || year) r[3] = annee !== undefined ? annee : Number(year[1]) || 0;
    else r[3] = annees['Q' + r[0]] || r[3] || notices['Q' + r[0]] || 0;
    if (position) [r[4], r[5]] = position;
  }
  return rows.filter((r) => !(relu['Q' + r[0]] || {}).retirer);
}

// Ce qui n'est plus debout, ou ne l'a jamais été : l'année de la disparition (1 si elle n'est pas connue), -1 pour un projet resté sur le papier.
// Une fiche qui dit aussi le contraire (restauré, en service…) est laissée de côté.
async function lireEtats(ids) {
  const [disparu, projet, debout] = [DISPARU, PROJET, DEBOUT].map((l) => new Set(l.split(' '))), lus = new Map(), etats = new Map();
  const types = [...disparu, ...projet, ...debout].map((q) => 'wd:' + q).join(' ');
  for (let i = 0; i < ids.length; i += 5 * BATCH) {
    for (const r of await sparql(`
      SELECT ?item ?e (MIN(?d) AS ?annee) WHERE {
        VALUES ?item { ${ids.slice(i, i + 5 * BATCH).map((q) => 'wd:' + q).join(' ')} } VALUES ?e { ${types} }
        ?item wdt:P31|wdt:P5816|wdt:P5817 ?e .${date('P576', 'd')}
      } GROUP BY ?item ?e`)) lus.set(idDe(r), [...(lus.get(idDe(r)) || []), [r.e.value.split('/').pop(), r.annee ? Number(r.annee.value) : 1]]);
    await sleep(PAUSE_MS);
  }
  for (const [id, l] of lus) {
    if (l.some(([e]) => debout.has(e))) continue;
    etats.set(id, l.some(([e]) => disparu.has(e)) ? Math.max(1, l[0][1]) : -1); // détruit avant notre ère : 1 aussi
  }
  console.log(`Disparus : ${[...etats.values()].filter((v) => v > 0).length}, projets : ${[...etats.values()].filter((v) => v < 0).length}`);
  return etats;
}

async function main() {
  const { edifices, monuments, notices } = await lireMinistere(USER_AGENT); // en premier : si une liste a changé de forme, on le sait avant de lire Wikidata
  for (const r of JSON.parse(await readFile(OUT, 'utf8').catch(() => '{"rows":[]}')).rows) connues.set(r[0], r);
  const ids = [...new Set(await listIds())].sort();
  console.log(`${ids.length} bâtiments trouvés`);

  const etats = await lireEtats(ids);
  const gens = await lireArchitectes();
  let rows = [];
  await parLots(ids, true, (r) => { const l = ligne(r); if (l) rows.push(l); });
  const annuaire = await nommer(rows, gens, lireMetiers);
  const { masquer, reunir, champs } = JSON.parse(await readFile(join(here, '..', 'corrections.json'), 'utf8')); // le relevé relu : doublons, puis valeurs
  const paires = [...DOUBLES, ...[...masquer, ...reunir].map((p) => p.map((q) => Number(q.slice(1))))];
  rows = reunirDoubles(rows, paires); // avant : les années de Wikidata passent devant celles du ministère
  const lire = async (f) => JSON.parse(await readFile(join(here, f), 'utf8')), anciens = await lire('merimee.json');
  await ajouterMinistere(rows, edifices);
  await ajouterAnciens(rows, monuments, anciens.monuments);
  await ajouterRecents(rows, (await lire('recents.json')).oeuvres);
  rows = reunirDoubles(rows, paires); // après : le ministère a pu amener l'un des deux
  const relu = await lire('relu.json');
  rows = reporter(rows, champs, relu, (await lire('positions.json')).positions, (await lire('annees.json')).annees, anciens.annees);
  for (const r of rows) {
    const e = (relu['Q' + r[0]] || {}).etat || etats.get('Q' + r[0]);
    if (e && !(e < 0 && r[3])) { r[9] = r[9] || ''; r[10] = r[10] || 0; r[11] = e > 1 && r[3] > e ? 1 : e; }
  }

  const melange = (noms) => noms.split(', ').sort().join();
  for (const r of rows) { const a = connues.get(r[0]); if (a && a[2] !== r[2] && melange(a[2]) === melange(r[2])) r[2] = a[2]; } // les mêmes architectes, dans l'ordre déjà publié
  rows.sort((a, b) => a[0] - b[0]); // ordre stable : pas de faux changements d'un build à l'autre

  await ecrire(OUT, ['qid', 'title', 'architect', 'year', 'lat', 'lng', 'image', 'pss', 'archinform', 'merimee', 'doubles', 'etat'], rows); // les trois derniers seulement s'ils existent
  const parts = Array.from({ length: 100 }, () => []); // une notice se lit seule : cent fichiers, selon les deux derniers chiffres de la référence
  for (const ref of new Set(rows.map((r) => r[9]).filter(Boolean))) { const n = notices.get(ref); if (n && (n[1] || n[2] || n[3])) parts[Number(ref.slice(-2))].push(n); }
  for (const [i, p] of parts.entries()) await ecrire(join(here, '..', 'notices', `${String(i).padStart(2, '0')}.json`), ['ref', 'adresse', 'projet', 'architecture'], p.sort((a, b) => (a[0] < b[0] ? -1 : 1)));
  await ecrire(ANNUAIRE, ['nom', 'naissance', 'mort', 'ulan'], annuaire);
}

// Si les données sont identiques au build précédent, on ne touche pas au fichier :
// sinon la seule date de construction provoquerait un commit chaque semaine.
async function ecrire(fichier, fields, rows) {
  try {
    const previous = JSON.parse(await readFile(fichier, 'utf8'));
    if (JSON.stringify(previous.rows) === JSON.stringify(rows)) { return; }
  } catch { /* premier build : pas de fichier précédent */ }
  await mkdir(dirname(fichier), { recursive: true });
  await writeFile(fichier, JSON.stringify({ v: 1, builtAt: new Date().toISOString().slice(0, 10), count: rows.length, fields, rows }));
  if (rows.length > 100) console.log(`Écrit : ${fichier} (${rows.length} lignes)`);
}

main().catch((e) => { console.error(e); process.exit(1); });
