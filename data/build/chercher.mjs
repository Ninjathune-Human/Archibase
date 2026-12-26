// Cherche dans Wikidata, Wikipédia, OpenStreetMap et la base ce qu'on sait de chaque candidat de candidats.json :
// [[nom, ville et pays, adresse ou ""], …]. Écrit resultats.txt. Lancé par .github/workflows/chercher.yml.
import { readFile, writeFile } from 'node:fs/promises';
const UA = { 'User-Agent': 'Atlas-Archibase/1.0 (https://github.com/Ninjathune-Human/Archibase)' };
const dodo = (ms) => new Promise((f) => setTimeout(f, ms));
async function lire(url, params) {
  for (let i = 0; i < 4; i++) {
    const r = await fetch(`${url}?${new URLSearchParams({ format: 'json', ...params })}`, { headers: UA }).catch(() => null);
    if (r?.ok) return r.json();
    await dodo(2000 * 2 ** i);
  }
  return {};
}
const rows = JSON.parse(await readFile('data/reference.json', 'utf8')).rows;
const parId = new Map(rows.flatMap((r) => [r[0], ...(r[10] || [])].map((id) => ['Q' + id, r])));
const court = (r) => `${r[0]} ${r[1]} (${r[2]}, ${r[3] || 'sans année'})`;
const autour = (la, lo) => rows.filter((r) => Math.abs(r[4] - la) < 0.0014 && Math.abs(r[5] - lo) < 0.0014 / Math.cos(la * Math.PI / 180)).map(court);
const sortie = [];
for (const [nom, lieu, adresse] of JSON.parse(await readFile('candidats.json', 'utf8'))) {
  sortie.push(`\n## ${nom}, ${lieu}`);
  const trouves = ((await lire('https://www.wikidata.org/w/api.php', { action: 'wbsearchentities', search: nom, language: 'en', uselang: 'en', limit: '5' })).search || []).map((s) => s.id);
  for (const l of ['en', 'fr']) {
    const j = await lire(`https://${l}.wikipedia.org/w/api.php`, { action: 'query', generator: 'search', gsrsearch: `${nom} ${lieu}`, gsrlimit: '3', prop: 'pageprops', ppprop: 'wikibase_item' });
    trouves.push(...Object.values(j.query?.pages || {}).map((p) => p.pageprops?.wikibase_item).filter(Boolean));
  }
  const ids = [...new Set(trouves)];
  const { entities = {} } = ids.length ? await lire('https://www.wikidata.org/w/api.php', { action: 'wbgetentities', ids: ids.join('|'), props: 'claims|labels|descriptions', languages: 'fr|en|mul' }) : {};
  for (const [q, e] of Object.entries(entities)) {
    const v = (p) => (e.claims?.[p] || []).map((c) => c.mainsnak.datavalue?.value).filter(Boolean), nomDe = (o = {}) => (o.fr || o.en || o.mul || {}).value || '';
    const pt = v('P625')[0], an = [...v('P1619'), ...v('P571')].map((x) => x.time.slice(1, 5));
    if (!pt && !parId.has(q)) continue; // ni un lieu, ni un bâtiment connu
    sortie.push(`  Wikidata ${q} ${nomDe(e.labels)} : ${nomDe(e.descriptions)} | position ${pt ? `${pt.latitude}, ${pt.longitude}` : 'inconnue'} | année ${an.join('/') || 'inconnue'} | architecte ${v('P84').length ? 'cité' : 'non cité'}${parId.has(q) ? ` | DÉJÀ DANS LA BASE : ${court(parId.get(q))}` : ''}`);
  }
  for (const q of [`${nom}, ${lieu}`, adresse].filter(Boolean)) {
    const lieux = await lire('https://nominatim.openstreetmap.org/search', { q, limit: '3' });
    for (const x of Array.isArray(lieux) ? lieux : []) sortie.push(`  OSM « ${q} » : ${(+x.lat).toFixed(5)}, ${(+x.lon).toFixed(5)} ${x.type} ${x.display_name.slice(0, 110)} | à côté dans la base : ${autour(+x.lat, +x.lon).join(' ; ') || 'rien'}`);
    await dodo(1200); // Nominatim : une demande par seconde au plus
  }
}
await writeFile('resultats.txt', sortie.join('\n').trim() + '\n');
