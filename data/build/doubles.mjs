// Un même bâtiment sous deux fiches Wikidata, relu à la main : [gardée, double]. Ses informations sont réunies sur un seul point.
// Les doublons du relevé sont dans data/corrections.json, lu lui aussi par build.mjs.
export const DOUBLES = [
  [66041231, 125679255],   // Valley, Amsterdam
  [2587975, 1412364],      // Cité radieuse, Marseille
  [131689038, 141246850],  // maison Dick, Saint-André-les-Vergers
  [16038744, 28045444],    // Fondation Jérôme-Seydoux-Pathé, Paris
  [60387288, 22975597],    // chapelle Saint-Rouin, Beaulieu-en-Argonne
  [104158571, 601484],     // entrée du métro Châtelet, Paris
  [598646, 69308188],      // Musée olympique, Lausanne
  [190804, 25861166],      // Rijksmuseum, Amsterdam
  [693034, 60496874],      // Varsovie-Centrale
  [3527884, 108888306],    // théâtre national de Bretagne, Rennes
  [63955649, 119397213],   // théâtre Robert-Auzelle, Neufchâtel-en-Bray
  [2525057, 140183692],    // villa Erskine
  [10715482, 140183721],   // villa Klockberga
  [4011995, 131338624],    // villa Ferri
  [123262850, 123516273],  // école de musique, Zeist
  [118799002, 133871769],  // opéra de Cracovie
  [22117706, 11346370],    // Owl Tower, Tokyo
  [125679175, 56722281],   // De Stadshaard
  [103283944, 105714333],  // WiSo-Gebäude, Cologne
  [105817902, 105818029],  // Hansa-Gymnasium, Bergedorf
  [116943980, 124305621],  // Goldschlagstraße 142, Vienne
  [116944897, 122828521],  // Donaufelderhof, Vienne
  [120829236, 122866896],  // Vinzenzgasse 9, Vienne
  [2685349, 17610520],     // Clarissenklooster, Eindhoven
  [2693224, 17614319],     // Sint-Lambertuskerk
  [2855098, 18813484],     // Sint-Jozefkerk
  [13815213, 17613393],    // Mariakerk
  [17189228, 18774151],    // Antonius
  [7457651, 7457652],      // Seventeenth Church of Christ, Scientist, Chicago
  [5595142, 45108314],     // Grand Theatre
  [24885054, 131725253],   // Bel-Air Bay Club
  [24089883, 56280824],    // Walter Burley Griffin Incinerator
  [1959533, 127162950],    // palais Młodziejowski, Varsovie
  [33548611, 123043374],   // bibliothèque Krasiński, Varsovie
  [12029867, 116186406],   // palais Kolowrat, Prague
  [31712050, 137432034],   // hôtel de ville, Police nad Metují
  [18290837, 113640851],   // Högloftet och Nyloftet
  [30313099, 111480195],   // Posthuset, Kalmar
  [55025455, 134144069],   // manoir de Korpo
  [19658434, 106317756],   // Can Casasayas, Palma
  [33310955, 115103753],   // Café Henke
  [126015581, 126015438],  // mosquée Rüstem Pacha
  [195513, 118464222],     // opéra d'Odessa
  [254283, 118463941],     // opéra royal de Stockholm
  [842858, 10594801],      // Nationalmuseum, Stockholm
  [1816575, 125679182],    // De Citadel, Almere
  [2046494, 18767767],     // Schuddegeest, La Haye
  [2064699, 113072351],    // théâtre de la Taganka, Moscou
  [2194283, 18813736],     // Van Maerlantlyceum, Eindhoven
  [5073083, 131985799],    // Chapel of St. Anne, Arlington
  [72928376, 125690512],   // maison Cords, Berlin
  [109296951, 114917725],  // Kerkau-Palast, Berlin
  [96037962, 110418216],   // abattoir de Spolète
  [117307132, 131370436],  // Moravské náměstí 3, Brno
  [26658, 9257569],        // Manufaktura, Łódź
  [3578192, 141821459],    // école d'architecture de Bordeaux
  [321040, 126362911],     // Skytower, Francfort
  [23402, 15260427],       // musée d'Orsay, Paris
  [17442255, 18775525],    // Rams Woerthe, Steenwijk
  [28320872, 116847270],   // Varso Tower, Varsovie
  [33532858, 33532868],    // maison Monkiewicz, Varsovie
  [29578236, 116206728],   // maison Štenc, Prague
  [29578236, 116206730],   // maison Štenc, Prague
  [12269951, 109405871],   // Grande Galerie du Louvre
  [11687305, 131127138],   // Bank Gospodarstwa Krajowego, Varsovie
  [658929, 4497296],       // Hermannplatz, Berlin
  [543907, 21776729],      // Yorckstraße, Berlin
  [636614, 91938071],      // Kentish Town, Londres
  [15233845, 335894],      // Karlsplatz, Vienne
  [2049305, 124052617],    // centre d'échanges de Perrache, Lyon
  [116448209, 66132776],   // foire de Tripoli
  [138908, 55657993],      // théâtre Bolchoï
  [369130, 12030571],      // abbaye de Mariánská Týnice
  [386570, 48060062],      // musée Lazaro Galdiano
  [477051, 97641889],      // archives générales des Indes
  [508197, 134688665],     // Romanshorn
  [620532, 119693823],     // pharmacie À l'Ange blanc
  [800779, 134078967],     // Frauenfeld
  [800992, 142352304],     // Katowice
  [801512, 126288073],     // Thalwil
  [878229, 131405518],     // Airlift Memorial
  [898509, 123182795],     // Branicki Palace at Nowy Świat in Warsaw
  [936830, 107351988],     // sanctuaire de la Miséricorde-Divine de Cracovie
  [131388362, 1025640],    // cultural heritage ensemble Karl-Marx-Allee 32, 33, 34, 35, 36, 45, 46 
  [1083935, 38098122],     // Christkönigskirche, Vienna
  [1744459, 14360209],     // couvent des Clarisses d'Egra
  [1792343, 121754648],    // Académie des beaux-arts de Münster
  [2005525, 108806321],    // Nußdorf weir and lock
  [18775922, 2027245],     // Opstandingskerk (Kolenkit)
  [2037902, 116487667],    // Otto-Berndt-Halle
  [2114028, 105556388],    // Museum of Modern Art Arnhem
  [18767859, 2193473],     // Van Mesdagkliniek
  [2331902, 138478701],    // Rotterdam, Christus Koning
  [2568412, 52246620],     // musée de l'Amérique
  [2692856, 123267605],    // Jaarbeurs Utrecht
  [2790458, 17201983],     // Bavokerk, Heemstede
  [2872154, 19400176],     // Australia Square
  [2887100, 112322111],    // basilique San Calimero
  [2892387, 109936572],    // bazar Bonne-Nouvelle
  [2917041, 29538755],     // musée national d'Anthropologie
  [73298097, 3002925],     // Criterion Theatre and Restaurant
  [3037053, 139578605],    // Hilton Athens
  [3068796, 55597604],     // Kesäranta
  [18558603, 3292683],     // bâtiments de la Cour des Comptes
  [3320338, 116784266],    // monastère de San Giorgio Maggiore
  [3320338, 116784286],    // monastère de San Giorgio Maggiore
  [3330205, 107746714],    // musée des Beaux-Arts de La Rochelle
  [3333145, 116026800],    // nécropole nationale et mémorial de Chasseneuil-sur-Bonnieure
  [3359719, 55594970],     // Karjaa
  [3361355, 51223418],     // Palazzo dell'Arte Bernocchi de Milan
  [3542610, 21558696],     // Renaissance Square
  [3683472, 114887557],    // Colonia Rosa Maltoni Mussolini
  [23993903, 3816452],     // Casa Domènech i Montaner
  [3995729, 140916220],    // Torri Rivella
  [4282148, 17458283],     // Westerkerk met pastorie en kosterswoning
  [4464716, 116947417],    // Brasserie Badaïevski
  [4504990, 111286100],    // église Saint-Basile
  [5139929, 130323355],    // Rotterdam Hofplein
  [5162588, 106296541],    // Conrad Prebys Music Center
  [18774779, 5217116],     // Zaalkerk
  [5911239, 111516063],    // Hôtel Barcelona Princess
  [7312008, 108798666],    // Remmel Apartments
  [7397763, 97290556],     // Saddlehorn Caretaker's House and Garage
  [7595632, 26656970],     // St Werburgh's Mount, Chester
  [7622139, 64002388],     // Strathmore
  [9209364, 136203930],    // Dom Pod Orłami in Warsaw
  [9374750, 30161135],     // Willa przy ulicy Krakowskiej 149 w Zabierzowie
  [26256670, 10512721],    // Götapalatset
  [18290837, 10532320],    // Högloftet och Nyloftet
  [10666168, 142856229],   // Serafimerlasarettet
  [87335497, 11225682],    // kostel svatého Wolfganga
  [11284342, 11306802],    // Herbis Osaka
  [11362057, 130492044],   // Setagaya Business Square
  [11592227, 135580038],   // Fukuoka City Hall
  [31829692, 11812404],    // Dům U Nováků
  [11836550, 64699500],    // Dům bratří Čapků (Vinohrady)
  [11886393, 55594935],    // Paimio
  [11899747, 55597277],    // Utsjoki rectory
  [117307132, 12029228],   // Moravské náměstí 3
  [12029228, 131370436],   // Kino Scala
  [12041531, 136332566],   // Praha-Bubeneč
  [15919559, 123909625],   // Saint Thérèse of Lisieux church in Warsaw
  [15950557, 15950602],    // hôtel Bristol
  [136432618, 17291560],   // Nieuwezijds Kapelcomplex
  [18775248, 17292278],    // Heineken Brewery
  [17305072, 109581365],   // cour Lefuel
  [107631790, 102161871],  // Opéra national de Grèce
  [18774097, 17600893],    // De Born, Bennekom
  [18774779, 17603713],    // Zaalkerk
  [17624296, 56259557],    // Cathedral of the Assumption, Aigio
  [18658893, 98410459],    // Hedvig Sofiahemmet
  [18682038, 55594911],    // Koivu
  [18769383, 135653183],   // Buildingcomplex Deventer trainstation
  [123476324, 19256063],   // Cases Manuel Felip
  [19297902, 19297980],    // palais de l'Institut de France
  [19658434, 106317785],   // Can Casasayas
  [98050249, 20650972],    // Royal
  [22924731, 20972760],    // cabaret-restaurant le Raspoutine
  [54802080, 20986654],    // Clérigos Tower and Church
  [22955099, 60341220],    // couvent des dames blanches
  [23991677, 124704706],   // cité de l'Île-Verte
  [24039462, 66477672],    // Comyn Ching Triangle
  [26935214, 110617522],   // cocathédrale Notre-Dame-de-Fourvière de Mont-Laurier
  [27857607, 53005606],    // Iglesia de Nuestra Señora del Carmen y colegio mayor Virgen del Carmen
  [28119409, 127585175],   // Palais und Barocksaal
  [60848351, 29479571],    // hôtel des postes de Genève
  [29575613, 29575618],    // St. Agatha catholic church with roman-catholic rectory
  [30144460, 141453193],   // monastery complex of Discalced Carmelites in Nowy Wiśnicz
  [130748700, 33533032],   // kamienice Heurichów
  [33601378, 119150157],   // Old House for Members of the Sejm
  [117075686, 38031481],   // Betriebsbahnhof Hernals der Wiener Verkehrsbetriebe
  [116180090, 38074125],   // Miethausblock
  [38139582, 102394991],   // Vila pro ředitele Báňské a hutní společnosti
  [38139582, 102394993],   // Vila pro ředitele Báňské a hutní společnosti
  [38233368, 115103623],   // Cristal Hotel Železný Brod
  [48751888, 42416565],    // Maison-atelier d'Arthur Rogiers
  [110064922, 42416682],   // Maison Dewez
  [73662717, 42432703],    // Villa De Rooster
  [42799589, 42799613],    // Комплес академии: Национальная академия наук
  [46994579, 96580028],    // Divadlo u Hasičů
  [76475721, 55241402],    // Edificio de la Bolsa de Comercio de Santiago
  [57449387, 124478191],   // DaunTown Rooms
  [60437263, 57629451],    // Château Munibe
  [60218070, 113632028],   // Djurgården Pavilion museum concept
  [66710479, 111599624],   // WTW complex at Wioślarska Street in Warsaw
  [141197946, 76161123],   // Colosseum complex, Rotterdam
  [81305429, 81302111],    // Church of Saint Mary of Częstochowa in Warsaw
  [133285328, 81406802],   // Cases Antoni Salvadó i Prim
  [82516141, 83150488],    // Prinzregentenstraße 7–9
  [106530284, 83860638],   // Kühlhaus Berlin
  [88083222, 115859516],   // Elite-Kino
  [93477363, 111708127],   // Trauerhalle Jüdischer Friedhof Bothfeld
  [97273044, 117220457],   // Tokoname Tounomori
  [120964150, 98408691],   // Housing Area of National Pensions Institute
  [98408837, 98408839],    // As Oy Rantapolku 17
  [98408865, 98408867],    // As Oy Solnan Rivitalot
  [98409676, 98409678],    // Asunto Oy Irja - Kasarmikatu 20 - pihatalo
  [98409686, 98417701],    // Laivanvarustajankatu 9
  [98410076, 98432596],    // Bostadsaktiebolaget Hoppet
  [98410090, 98410092],    // Bulevardi 12 piharakennus
  [98432052, 98432050],    // Sirius
  [99522841, 99522754],    // district historique de Muir Woods National Monument
  [104804954, 104804977],  // budynek wieloczłonowy wzdłuż ulic Filtrowa - Asnyka - Niemcewicza
  [105069696, 125408225],  // Santo Papa Giovanni XXIII Church
  [106484248, 106484302],  // Headquarter of Ministry of Justice
  [107015084, 117067913],  // Beaux-Arts Apartments
  [107389607, 136675561],  // zespół budynków mieszkalno-usługowych „Bolek” i „Lolek” w Łodzi
  [107445423, 107588651],  // Ashgrove VIII
  [109570472, 109592130],  // Aile Est
  [109580857, 109582059],  // Grande Galerie orientale
  [110570491, 110570539],  // dom Hanny i Gabriela Rechowiczów
  [130486029, 111189628],  // Landgrave's chancellery
  [113247599, 114202404],  // Kasteel Gransvelde
  [113868959, 141259458],  // Badaevsky
  [137846653, 114728817],  // Palazzo della luce
  [115897845, 138561820],  // Wohn- und Geschäftshaus Alser Straße 23
  [116139895, 139596829],  // Vorgärten und Innenhof mit Brunnenanlage Anna-Seghers-Straße 121/133, 
  [116432723, 134427554],  // Wohn- und Geschäftshaus mit Kino
  [116818464, 116818785],  // budynki sądów administracyjnych przy ulicy Jasnej
  [116818464, 116818700],  // budynki sądów administracyjnych przy ulicy Jasnej
  [116944860, 123124798],  // Wohnhausanlage Gerichtsgasse 10
  [117035445, 117035342],  // zespół szkoły powszechnej przy ulicy Raszyńskiej 22
  [118121166, 140133001],  // Stibadium Klein-Glienicke
  [118246343, 118244240],  // Cascades
  [118255442, 118255674],  // zespół budynków Centralnego Laboratorium i Biura Konstrukcji Narzędzi
  [119361586, 118921686],  // Golden rose garden
  [123574443, 118955205],  // Caroline Wiess Law Building, Brown Pavilion
  [119739763, 119636898],  // école maternelle Hector Berlioz de Lyon
  [120220389, 120221073],  // Kolonia III WSM Żoliborz Centralny
  [120400837, 120400866],  // Kolonia V WSM Żoliborz Centralny
  [120489802, 120490092],  // Kolonia IX WSM Żoliborz Centralny
  [120646669, 120646680],  // Kolonia XIII WSM Żoliborz Centralny
  [121263184, 134568914],  // Casa Locati
  [121866240, 121865533],  // Cloakroom building
  [121865533, 121870064],  // Cloakroom building - Part Ennetbürgen
  [121866240, 121870064],  // Cloakroom building
  [121921887, 121920058],  // Kamienica Hermana Knothe
  [121921887, 121987793],  // Kamienica Hermana Knothe
  [124712027, 124712042],  // palais de l'Électricité et Château d'Eau
  [126963094, 126963183],  // Courtyard of Palazzo da Uzzano
  [126963184, 126964100],  // Facade of the Sala d'Udienza of Palazzo di Parte Guelfa
  [127182205, 127181688],  // Shelters Winkel am Zürichsee
  [128320217, 128330176],  // Platform Roofs Zürich-Alstetten
  [137541869, 131716794],  // Homeopatvillan
  [131819861, 139575453],  // Cases Antoni Padret
  [131863909, 131868212],  // Tenjin Central Park Hareno Garden
  [134291566, 134291852],  // Convento noviciado de Santa Ana de Zaragoza
  [135551824, 140920864],  // Gebäude Potsdamer Straße 24
  [136657413, 136657673],  // zespół bloków na rogu ulic Św. Bonifacego i Powsińskiej
  [137823799, 137823579],  // Pont sur la Lienne
  [137823799, 137823703],  // Pont sur la Lienne
  [138019486, 138019761],  // Wohn- und Geschäftshäuser mit ehem. Kino Forum
  [138644614, 138649876],  // Grochów Centrum
  [139591613, 139591635],  // Shefayim Integrated Transportation Center
  [139619763, 141641847],  // Villa (1900)
  [140499584, 140499577],  // Michigan League
  [141346271, 141346273],  // White Khamovniki
  [142679730, 142678058],  // De Wilhelminahof (Rotterdam)
];
