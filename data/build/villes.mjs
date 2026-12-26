// Villes proposées par la recherche (data/villes.json), d'après GeoNames (CC BY 4.0), par le paquet Python geonamescache :
// celles de plus de 500 habitants qui ont au moins un bâtiment de la base ou du relevé.
// À relancer à la main : node data/build/villes.mjs <geonamescache/data/cities500.json>
import {readFileSync, writeFileSync} from 'node:fs';
const nu = (t)=> t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const releve = JSON.parse(readFileSync('data/published.json')).projects;

// Noms français, retenus seulement si GeoNames les connaît pour une ville de ce pays ; après « = », un nom local que GeoNames ne met pas en premier
const FRANCAIS = {
  AE: 'Dubaï,Abou Dabi', AR: 'Buenos Aires', AT: 'Vienne=Wien,Salzbourg', AU: 'Sydney', AZ: 'Bakou', BA: 'Sarajevo', BD: 'Dacca',
  BE: 'Bruxelles=Brussel,Anvers=Antwerpen,Gand=Gent,Bruges=Brugge,Louvain=Leuven,Malines=Mechelen,Courtrai=Kortrijk,Ostende=Oostende,Tournai,Liège,Mons,Namur,Alost,Roulers,Hasselt,Louvain-la-Neuve',
  BG: 'Sofia', BR: 'Brasilia=Brasília,São Paulo,Rio de Janeiro', CA: 'Montréal,Québec', CH: 'Zurich=Zürich,Genève,Bâle=Basel,Berne=Bern,Lucerne=Luzern,Saint-Gall=Sankt Gallen,Coire=Chur,Winterthour=Winterthur,Fribourg,Bienne,Soleure=Solothurn,Schaffhouse=Schaffhausen,Thoune=Thun,Zoug=Zug,Neuchâtel,Lausanne,Sion,Bellinzone,Viège,Brigue,Loèche-les-Bains',
  CN: 'Pékin=Beijing,Shanghai,Canton=Guangzhou,Nankin', CO: 'Bogota=Bogotá', CU: 'La Havane=La Habana', CY: 'Nicosie=Nicosia', CZ: 'Prague=Praha', 
  DE: 'Berlin,Munich=München,Cologne=Köln,Francfort-sur-le-Main,Hambourg=Hamburg,Brême=Bremen,Hanovre=Hannover,Dresde=Dresden,Nuremberg=Nürnberg,Aix-la-Chapelle=Aachen,Mayence=Mainz,Trèves=Trier,Ratisbonne=Regensburg,Fribourg-en-Brisgau=Freiburg,Constance=Konstanz,Brunswick=Braunschweig,Augsbourg=Augsburg,Sarrebruck=Saarbrücken,Coblence=Koblenz,Ulm,Wurtzbourg=Würzburg,Spire=Speyer,Magdebourg=Magdeburg,Duisbourg=Duisburg,Wolfsbourg=Wolfsburg,Ludwigsbourg=Ludwigsburg,Heidelberg,Leipzig,Cassel=Kassel,Lubeck=Lübeck,Potsdam',
  DK: 'Copenhague=København,Aarhus,Elseneur=Helsingør', DZ: 'Alger,Constantine,Oran,Annaba', EE: 'Tallinn', EG: 'Le Caire=Cairo,Alexandrie=Alexandria,Louxor=Luxor,Assouan=Aswan',
  ES: 'Barcelone=Barcelona,Madrid,Séville=Sevilla,Valence=Valencia,Saragosse=Zaragoza,Grenade=Granada,Cordoue=Córdoba,Saint-Sébastien=Donostia San Sebastián,Pampelune=Pamplona,Bilbao,Tolède=Toledo,Salamanque=Salamanca,Saint-Jacques-de-Compostelle=Santiago de Compostela,La Corogne=A Coruña,Cadix=Cádiz,Malaga=Málaga,Gérone=Girona,Tarragone=Tarragona,Burgos,Ségovie=Segovia,Carthagène=Cartagena,Alicante,Murcie=Murcia,Cacérès,Lérida=Lleida,Almería,Vitoria,Tolosa,Figueras=Figueres',
  ET: 'Addis-Abeba', FI: 'Helsinki,Turku', GB: 'Londres=London,Édimbourg=Edinburgh,Cantorbéry=Canterbury,Douvres=Dover', GE: 'Tbilissi', GR: 'Athènes=Athina,Thessalonique=Thessaloniki,Le Pirée=Piraeus,La Canée=Chania,Héraklion,Corfou', HR: 'Zagreb,Dubrovnik,Split', HU: 'Budapest', IE: 'Dublin,Cork', IL: 'Jérusalem,Tel Aviv,Haïfa', IN: 'Bombay=Mumbai,Calcutta=Kolkata,Madras=Chennai,New Delhi,Bangalore=Bengaluru,Ahmedabad=Ahmadabad,Pondichéry=Puducherry,Bénarès=Varanasi', IQ: 'Bagdad', IR: 'Téhéran,Ispahan=Isfahan,Chiraz=Shiraz', IS: 'Reykjavik',
  IT: 'Rome=Roma,Milan=Milano,Turin=Torino,Venise=Venezia,Florence=Firenze,Naples=Napoli,Gênes=Genova,Bologne=Bologna,Vérone=Verona,Padoue=Padova,Vicence=Vicenza,Mantoue=Mantova,Modène=Modena,Parme=Parma,Plaisance=Piacenza,Crémone=Cremona,Bergame=Bergamo,Pavie=Pavia,Côme=Como,Trente=Trento,Trévise=Treviso,Ferrare=Ferrara,Ravenne=Ravenna,Pérouse=Perugia,Assise=Assisi,Pise=Pisa,Sienne=Siena,Lucques=Lucca,Ancône=Ancona,Palerme=Palermo,Catane=Catania,Syracuse=Siracusa,Messine=Messina,Tarente=Taranto,Alexandrie=Alessandria,Novare=Novara,Ivrée=Ivrea,Bolzano,Raguse=Ragusa,Agrigente=Agrigento,Salerne=Salerno,Rimini,Aoste=Aosta,Coni=Cuneo,Savone=Savona,Udine,Matera,Vintimille=Ventimiglia',
  JP: 'Tokyo=Tōkyō,Kyoto=Kyōto,Osaka=Ōsaka,Kobe=Kōbe,Hiroshima,Nagoya,Yokohama', KR: 'Séoul=Seoul,Pusan=Busan', KW: 'Koweït', LB: 'Beyrouth=Beirut,Tripoli', LT: 'Vilnius,Kaunas', LU: 'Luxembourg,Esch-sur-Alzette', LV: 'Riga', LY: 'Tripoli', MA: 'Marrakech,Casablanca,Fès,Tanger=Tangier,Rabat,Meknès,Agadir', MC: 'Monaco', MT: 'La Valette=Valletta', MX: 'Mexico=Ciudad de México,Guadalajara,Monterrey', MY: 'Kuala Lumpur', 
  NL: 'Amsterdam,Rotterdam,La Haye=Den Haag,Utrecht,Eindhoven,Maastricht,Nimègue=Nijmegen,Groningue=Groningen,Leyde=Leiden,Bois-le-Duc=Hertogenbosch,Delft,Haarlem,Arnhem,Flessingue=Vlissingen', NO: 'Oslo,Bergen,Trondheim', NP: 'Katmandou=Kathmandu', PE: 'Lima,Cuzco', PH: 'Manille=Manila', PK: 'Karachi,Lahore', PL: 'Varsovie=Warszawa,Cracovie=Kraków,Gdansk=Gdańsk,Poznan=Poznań,Lodz=Łódź,Wroclaw=Wrocław', 
  PT: 'Lisbonne=Lisboa,Porto=Oporto,Coimbra,Braga', QA: 'Doha', RO: 'Bucarest=București,Timisoara=Timișoara', RS: 'Belgrade=Beograd,Novi Sad', RU: 'Moscou=Moskva,Saint-Pétersbourg=Sankt Peterburg,Kazan,Nijni Novgorod=Nizhniy Novgorod,Vladivostok', SA: 'Riyad=Riyadh,Djeddah=Jeddah,La Mecque=Mecca', SE: 'Stockholm,Göteborg=Gothenburg,Malmö,Uppsala', SG: 'Singapour=Singapore', SI: 'Ljubljana', SK: 'Bratislava', SN: 'Dakar,Saint-Louis', SY: 'Damas=Damascus,Alep=Aleppo', TH: 'Bangkok', TN: 'Tunis,Carthage', TR: 'Istanbul=İstanbul,Ankara,Izmir=İzmir', TW: 'Taipei=Taïpei', UA: 'Kiev=Kyiv,Odessa=Odesa,Lviv,Kharkiv=Kharkov', UZ: 'Tachkent=Tashkent,Samarcande=Samarkand,Boukhara=Bukhara',
  US: 'New York=New York City,Los Angeles,La Nouvelle-Orléans=New Orleans,Philadelphie=Philadelphia', VA: 'Vatican', VN: 'Hanoï,Hô Chi Minh-Ville=Saigon'
};

// Bâtiments, rangés par case d'un dixième de degré
const cases = new Map(), cle = (a, b)=> a * 4000 + b;
const poser = (lat, lng)=>{ const k = cle(Math.floor(lat * 10), Math.floor(lng * 10)), l = cases.get(k); if(l) l.push([lat, lng]); else cases.set(k, [[lat, lng]]); };
JSON.parse(readFileSync('data/reference.json')).rows.forEach(r=> poser(r[4], r[5]));
releve.forEach(p=> poser(+p.lat, +p.lng));
const km = (a, b, c, d)=> 111.2 * Math.hypot(a - c, (b - d) * Math.cos(a * Math.PI / 180));
const rayon = (hab)=> 1.5 + Math.sqrt(hab) / 200;                    // le même que dans index.html (rayonVille)
function compter(lat, lng, r){
  const a = r / 111.2, b = a / Math.max(.1, Math.cos(lat * Math.PI / 180)); let n = 0;
  for(let i = Math.floor((lat - a) * 10); i <= Math.floor((lat + a) * 10); i++) for(let j = Math.floor((lng - b) * 10); j <= Math.floor((lng + b) * 10); j++)
    for(const [y, x] of cases.get(cle(i, j)) || []) if(km(lat, lng, y, x) <= r) n++;
  return n;
}

const toutes = Object.values(JSON.parse(readFileSync(process.argv[2]))).map(c=> ({local: c.name, pays: c.countrycode, lat: c.latitude, lng: c.longitude, hab: c.population, noms: new Set([c.name, ...c.alternatenames].map(nu))}));
const parPays = new Map(); toutes.forEach(v=> parPays.set(v.pays, [...(parPays.get(v.pays) || []), v]));
const absents = [];
Object.entries(FRANCAIS).forEach(([pays, l])=> l.split(',').forEach(x=>{
  const [fr, local] = x.trim().split('='), v = (parPays.get(pays) || []).filter(v=> v.noms.has(nu(fr))).sort((a, b)=> b.hab - a.hab)[0];
  if(v) Object.assign(v, {fr, autre: local}); else absents.push(fr);
}));
const donnes = new Set(toutes.filter(v=> v.fr).map(v=> v.pays + nu(v.fr)));
// Les villes du relevé sont écrites en français : leur nom sert aussi, s'il est connu de GeoNames au même endroit
releve.forEach(p=>{
  if(!p.city) return;
  const n = nu(p.city), v = toutes.filter(v=> !v.fr && !donnes.has(v.pays + n) && Math.abs(v.lat - p.lat) < .2 && v.noms.has(n) && km(+p.lat, +p.lng, v.lat, v.lng) < 5 + rayon(v.hab)).sort((a, b)=> b.hab - a.hab)[0];
  if(v) v.fr = p.city;
});
// GeoNames mêle les quartiers aux villes : un lieu au cœur d'une ville cinq fois plus grande est écarté. Les villes du relevé restent, et en France les communes de la petite couronne
const metropoles = toutes.filter(v=> v.hab >= 100000), GARDES = new Set(['Manhattan', 'Brooklyn']);
const quartier = (v)=> /^(Paris|Lyon|Marseille) \d/.test(v.local) || !v.fr && !GARDES.has(v.local) && metropoles.some(m=> m.pays === v.pays && m.hab > 5 * v.hab && Math.abs(m.lat - v.lat) < .3 && km(v.lat, v.lng, m.lat, m.lng) < (v.pays === 'FR' ? .5 : .6) * rayon(m.hab));
const villes = toutes.filter(v=> (v.n = compter(v.lat, v.lng, rayon(v.hab))) && !quartier(v)).map(v=> ({...v, nom: v.fr || v.local}));
const grandes = villes.filter(v=> v.hab >= 50000);
const vus = new Set(), rows = villes.sort((a, b)=> b.n - a.n || b.hab - a.hab).map(v=>{
  const autres = [...new Set([v.local, v.autre].filter(t=> t && nu(t) !== nu(v.nom)))].join('|');
  let pres = '';                                                     // homonymes d'un même pays : la grande ville la plus proche, sauf pour le premier
  const k = v.pays + nu(v.nom);
  if(vus.has(k)) pres = grandes.filter(g=> g.pays === v.pays && nu(g.nom) !== nu(v.nom)).map(g=> [km(v.lat, v.lng, g.lat, g.lng), g.nom]).sort((a, b)=> a[0] - b[0])[0]?.[1] || '';
  vus.add(k);
  return [v.nom, autres, pres, v.pays, +v.lat.toFixed(4), +v.lng.toFixed(4), v.hab, v.n];
});
writeFileSync('data/villes.json', '{"v":1,"source":"GeoNames, CC BY 4.0","fields":["nom","autres","pres","pays","lat","lng","habitants","batiments"],"rows":[\n' + rows.map(r=> JSON.stringify(r)).join(',\n') + '\n]}\n');
console.log(rows.length, 'villes ; noms français sans correspondance :', absents.join(', ') || 'aucun');
