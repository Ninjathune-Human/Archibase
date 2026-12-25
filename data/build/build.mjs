// Construit data/reference.json : bâtiments Wikidata ayant un architecte (P84) et des coordonnées (P625),
// avec leur photo (P18) et leurs identifiants PSS-archi (P1838) et archINFORM (P5383) s'ils existent,
// complétés par les listes du ministère de la Culture (voir ministere.mjs). Un bâtiment n'a jamais qu'une ligne.
// Exécuté chaque semaine par .github/workflows/build-reference.yml (Node 20+, fetch natif).
//
// Quatre étapes, pour rester sous la limite de 60 s par requête de Wikidata :
//   1. liste des identifiants (requête légère, sans libellés) ;
//   2. détails par lots de BATCH identifiants (libellé, architectes, dates, coordonnées, photo) ;
//   3. édifices du ministère dont la fiche Wikidata n'a pas d'architecte : il vient de la liste ;
//   4. doublons relus à la main : leurs informations sont réunies.

import { writeFile, readFile, mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { architectesDe, batisseurs, cle, lireMinistere, trouverVoisin } from './ministere.mjs';
import { DOUBLES } from './doubles.mjs';

const ENDPOINT = 'https://query.wikidata.org/sparql';
// La politique Wikimedia exige un User-Agent identifiant le projet.
const USER_AGENT = 'Atlas-Archibase/1.0 (https://github.com/Ninjathune-Human/Archibase)';
const BATCH = 200;
const PAUSE_MS = 1000;
const MAX_RETRIES = 5;

const here = dirname(fileURLToPath(import.meta.url));
const OUT = join(here, '..', 'reference.json');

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

// Année d'ouverture, sinon de fin des travaux, sinon la date de création, qui est souvent celle du projet.
// Une ouverture bien plus tardive est celle d'un autre usage (château ouvert au public) : elle est écartée.
function anneeDe(r) {
  const [creation, ouverture, fin] = ['creation', 'ouverture', 'fin'].map((k) => (r[k] ? Number(r[k].value) : 0));
  return [ouverture, fin].find((y) => y && (!creation || (y >= creation && y - creation <= 25))) || creation;
}

async function details(ids, avecArchitecte = true) {
  const values = ids.map((q) => 'wd:' + q).join(' ');
  return sparql(`
    SELECT ?item ?itemLabel
           (SAMPLE(?coord) AS ?c) (SAMPLE(?img) AS ?i) (SAMPLE(?pssv) AS ?pss) (SAMPLE(?aiv) AS ?ai)
           (MIN(?d1) AS ?creation) (MIN(?d2) AS ?ouverture) (MIN(YEAR(?t3)) AS ?fin)
           ${avecArchitecte ? '(GROUP_CONCAT(DISTINCT ?archLabel; separator="|") AS ?a)' : ''}
    WHERE {
      VALUES ?item { ${values} }
      ${avecArchitecte ? '?item wdt:P625 ?coord ; wdt:P84 ?arch .' : 'OPTIONAL { ?item wdt:P625 ?coord . }'}
      OPTIONAL { ?item wdt:P18 ?img . }${date('P571', 'd1')}${date('P1619', 'd2')}
      OPTIONAL { ?item p:P793 ?s3 . ?s3 ps:P793 wd:Q385378 ; pq:P582 ?t3 . }
      OPTIONAL { ?item wdt:P1838 ?pssv . }
      OPTIONAL { ?item wdt:P5383 ?aiv . }
      SERVICE wikibase:label {
        bd:serviceParam wikibase:language "fr,en,mul,de,es,it,nl,pt,ca,pl,cs,sv,da,nb,fi,ja,zh,ko,ru" .
        ?item rdfs:label ?itemLabel .
        ${avecArchitecte ? '?arch rdfs:label ?archLabel .' : ''}
      }
    }
    GROUP BY ?item ?itemLabel`);
}

// Une ligne de la base ; a : ce que dit la liste du ministère, pour ce que Wikidata n'a pas
function ligne(r, a) {
  const pt = parsePoint(r.c && r.c.value) || (a && a.pt);
  if (!pt) return null;
  // Un libellé égal au QID signifie « aucun nom dans les langues demandées » : inutile à afficher.
  const nom = r.itemLabel ? r.itemLabel.value : '', title = nom && !/^Q\d+$/.test(nom) ? nom : a ? a.titre : '';
  const architects = r.a ? r.a.value.split('|').filter((s) => !/^(Q\d+$|http)/.test(s)).join(', ') : a ? a.architectes : '';
  if (!title || (a && !architects)) return null;
  const file = r.i ? decodeURIComponent(r.i.value.split('/Special:FilePath/').pop()) : '';
  return [Number(idDe(r).slice(1)), title, architects, anneeDe(r), round(pt[0]), round(pt[1]), file, r.pss ? r.pss.value : '', r.ai ? r.ai.value : ''];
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
  if (r[3] < 1890) r[3] = e.annee;
  if (e.titre.startsWith('Métropolitain')) r[1] = e.titre;
}

// Édifices du ministère : la référence de la notice s'ajoute au bâtiment déjà présent, sinon le bâtiment entre dans la base
async function ajouterMinistere(rows, edifices) {
  const connus = new Map(), premiers = new Map();
  for (const r of rows) for (const nom of r[2].split(', ')) {
    const k = cle(nom), [prenom, suite] = k.split(' ');
    if (k && !connus.has(k)) connus.set(k, nom);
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

async function main() {
  const edifices = await lireMinistere(USER_AGENT); // en premier : si une liste a changé de forme, on le sait avant de lire Wikidata
  const ids = [...new Set(await listIds())].sort();
  console.log(`${ids.length} bâtiments trouvés`);

  let rows = [];
  await parLots(ids, true, (r) => { const l = ligne(r); if (l) rows.push(l); });
  const { masquer, reunir } = JSON.parse(await readFile(join(here, '..', 'corrections.json'), 'utf8')); // doublons du relevé
  const paires = [...DOUBLES, ...[...masquer, ...reunir].map((p) => p.map((q) => Number(q.slice(1))))];
  rows = reunirDoubles(rows, paires); // avant : les années de Wikidata passent devant celles du ministère
  await ajouterMinistere(rows, edifices);
  rows = reunirDoubles(rows, paires); // après : le ministère a pu amener l'un des deux

  rows.sort((a, b) => a[0] - b[0]); // ordre stable : pas de faux changements d'un build à l'autre

  // Si les bâtiments sont identiques au build précédent, on ne touche pas au fichier :
  // sinon la seule date de construction provoquerait un commit chaque semaine.
  try {
    const previous = JSON.parse(await readFile(OUT, 'utf8'));
    if (JSON.stringify(previous.rows) === JSON.stringify(rows)) {
      console.log('Aucun changement dans les données : fichier conservé tel quel.');
      return;
    }
  } catch { /* premier build : pas de fichier précédent */ }

  const payload = {
    v: 1,
    builtAt: new Date().toISOString().slice(0, 10),
    count: rows.length,
    fields: ['qid', 'title', 'architect', 'year', 'lat', 'lng', 'image', 'pss', 'archinform', 'merimee', 'doubles'], // les deux derniers seulement s'ils existent
    rows,
  };
  await mkdir(dirname(OUT), { recursive: true });
  await writeFile(OUT, JSON.stringify(payload));
  console.log(`Écrit : ${OUT} (${rows.length} bâtiments)`);
}

main().catch((e) => { console.error(e); process.exit(1); });
