# Changelog

## 1.43.0
### Changé
- Atlas s'appelle désormais Archi-Atlas. Le nom, écrit en points comme la carte, sert de logo ; son trait d'union est rouge. Sur iPhone, dans l'onglet et en icône : le A seul, dont la barre est ce trait d'union.
- Un fond noir sépare le logo de la carte : les noms de villes ne passent plus dessous.
- Les textes rédigés pour les fiches suivent la licence du code, GPL 3.

## 1.42.0
### Ajouté
- Volet Projets : un interrupteur « Bâtiments sans photo », sous « Base de référence ». Éteint, il masque ces bâtiments sur la carte, dans la recherche, le carrousel et la liste.

### Changé
- Volet Projets : la liste se replie, comme les filtres. Son titre devient « Projets (1 761 réf.) ».

## 1.41.0
### Ajouté
- Recherche : une section « Année ». Taper une année, 2026 par exemple, propose une ligne qui montre tous ses bâtiments, relevé et base de référence.

### Changé
- Recherche : la tolérance aux fautes de frappe ne s'applique plus aux nombres. « 2026 » ne propose plus « 2016 ».
- Recherche par ville : une faute de frappe n'est admise que sur le nom entier. « villa » ne propose plus « Ville Haute ».

## 1.40.2
### Changé
- Le code passe de la licence MIT à la GNU GPL version 3. Les versions précédentes restent sous licence MIT ; les données et les photos gardent leurs propres licences.

## 1.40.1
### Corrigé
- Recherche par ville : la limite des communes très étendues, comme Québec, est reconnue.

## 1.40.0
### Ajouté
- Recherche : une section « Ville », entre les architectes et les bâtiments. Choisir une ville cadre la carte et ne garde que ses bâtiments, d'après leur position et non plus d'après leur nom. 23 141 villes, fautes de frappe comprises ; les homonymes portent leur pays, et au besoin la grande ville voisine.

## 1.39.0
### Changé
- Fiche : quand un filtre est actif (recherche, période, collection, typologie, statut), le carrousel ne montre que les bâtiments du filtre, au plus les 200 plus proches. Sans filtre, ou si le filtre ne laisse qu'un bâtiment, il montre les œuvres de l'architecte. Un architecte choisi dans la recherche garde sa propre frise.

## 1.38.0
### Ajouté
- Synchronisation : une fois l'accès vérifié, Atlas demande au navigateur d'enregistrer le dépôt et le jeton dans son gestionnaire de mots de passe. Un jeton refusé n'est jamais proposé.

## 1.37.0
### Ajouté
- Les bâtiments visités apparaissent en jaune : sur la carte à toutes les échelles, dans le repère de sélection, dans les deux frises et dans la légende. Un point qui réunit plusieurs projets est jaune dès que l'un d'eux est visité. L'anneau clair disparaît.
- Écran HDR : la photo choisie et la photo en grand gagnent en lumière. Seules leurs parties les plus claires dépassent le blanc, les autres tons ne changent pas. Sans WebGPU, la photo ordinaire reste affichée.

### Changé
- Frise des années et années de la fiche : même rouge lumineux que la carte sur un écran HDR.

## 1.36.0
### Changé
- Les points rouges de la carte et le carré du repère de sélection ressortent davantage : rouge P3 sur un écran à gamut large, et plus lumineux que le blanc sur un écran HDR. La légende et les repères « visité » suivent le même rouge.

## 1.35.0
### Ajouté
- Base de référence : 935 monuments historiques d'avant le 20e siècle (hôtels particuliers, églises, théâtres, prisons, phares…), avec leur architecte et leur notice du ministère de la Culture ; 772 ont une année. La notice nomme aussi bien l'auteur que le restaurateur : seuls ceux dont le rôle est établi sont retenus. Les 25 maisons de la place Nationale de Montauban font un seul point, les 117 façades des quais de Bordeaux aussi (place de la Bourse).
- Base de référence : 18 réalisations récentes, dont 10 que Wikidata ne connaît pas (Memphis Art Museum, Tenjin Business Center I et II, Sciences Po 1 Saint-Thomas…), chacune confirmée par deux sources, avec un lien vers la page qui la décrit.

### Corrigé
- 249 bâtiments sans année en ont une, d'après leur notice du ministère.
- Lucas Museum of Narrative Art : 2026, et non 2014 ; immeuble de Jules Lavirotte, rue Sédillot : 1899, et non 1949.

### Changé
- Ces ajouts sont gardés par la mise à jour de chaque semaine (`data/build/merimee.json`, `data/build/recents.json`).

## 1.34.0
### Corrigé
- Base de référence : l'année est celle de l'achèvement. 11 713 bâtiments sans année en ont une, et 2 153 qui portaient celle du début du chantier sont corrigés, d'après les encarts des articles de Wikipédia en 18 langues. Il reste 32 283 bâtiments sans année connue, contre 43 996.
- Relevé : 31 années corrigées ou ajoutées (Atelier d'Alvar Aalto, palais Gustavo Capanema, Nemausus, Complexe du Capitole de Chandigarh…).

### Changé
- Ces années sont gardées par la mise à jour de chaque semaine (`data/build/annees.json`).

## 1.33.0
### Corrigé
- Relevé : 70 projets corrigés. 43 sont remis à leur place d'après OpenStreetMap et leur adresse (Prada Aoyama était à 10 km), 20 années deviennent celles de l'achèvement, 3 villes sont rectifiées, 7 photos supprimées de Wikimedia Commons sont remplacées ou retirées.
- Base de référence : 1 226 points déplacés, dont 139 de plus d'un kilomètre ; 1 136 années corrigées, 459 ajoutées, 608 impossibles retirées ; 704 attributions rectifiées ; 215 doublons réunis.
- Liens d'archives : les 7 600 liens sont contrôlés, 290 retirés (page disparue ou mauvaise personne).
- Un architecte dont le nom contient une virgule (« Skidmore, Owings & Merrill ») n'est plus coupé en deux.
- Les années avant notre ère s'écrivent « 432 av. J.-C. ».

### Ajouté
- Fiche : un bâtiment disparu ou un projet jamais construit est signalé, avec l'année de sa disparition quand elle est connue (2 294 bâtiments disparus, 37 projets).
- Base de référence : 1 031 bâtiments, dont le nom n'existait que dans une autre langue.

### Changé
- La mise à jour de chaque semaine refait ces contrôles, garde les valeurs relues (`data/build/relu.json`, `data/build/positions.json`) et ne change plus au hasard de photo, de position ou d'ordre des architectes.
- `data/reference.json` contient des positions tirées d'OpenStreetMap : il est réutilisable sous licence ODbL.

## 1.32.0
### Ajouté
- Fiche, menu « Plus » : le relevé HABS du bâtiment à la Bibliothèque du Congrès (États-Unis, libre de droits), pour 756 bâtiments, dont 248 avec des plans.

## 1.31.0
### Ajouté
- Fiche, menu « Plus » : liens vers les archives, trois au plus. D'abord la page du bâtiment à la Fondation Le Corbusier, Renzo Piano ou Alvar Aalto, et l'œuvre du MoMA qui le représente (303 bâtiments, dont 145 du relevé). Puis les fonds et les musées qui conservent l'œuvre de l'architecte : Nieuwe Instituut, Cité de l'architecture, Archives nationales, CCA, MoMA, Art Institute, FranceArchives, DigitaltMuseum et une vingtaine d'autres (5 063 architectes). Données dans `data/fonds.json`.

### Corrigé
- Menu « Plus » sur téléphone : « Partager » et « Modifier » restent visibles quand des liens arrivent après l'ouverture.

## 1.30.0
### Corrigé
- Les 481 textes de la 1.29.0 qui n'avaient pas été relus sont vérifiés contre leur source : 89 sont corrigés.
- Relevé : années manquantes ou fausses, noms d'architectes, villes. L'année est celle de l'achèvement ou de l'ouverture du bâtiment dessiné par l'architecte cité, pas celle de la commande ni de la fondation de l'institution.
- Relevé : quatre bâtiments présents deux fois sont réunis (Pampulha, Whitney Museum, Shibuya Scramble Square, hôtel de ville de Säynätsalo).
- Relevé : un architecte porte un seul nom (Kengo Kuma, David Chipperfield, Tadao Andō, Dominique Perrault), et les maîtres d'ouvrage ne comptent plus parmi les auteurs.

### Changé
- Base de référence : les valeurs relues pour le relevé y sont reportées, et la mise à jour de chaque semaine les garde.

## 1.29.0
### Ajouté
- Fiche : 585 bâtiments de plus ont un texte en français, rédigé avec Claude à partir d'une source lue (article de Wikipédia dans une autre langue, site de l'architecte, fondation, inventaire, revue). 683 au total dans `data/textes.json`.
- Fiche : la source du texte est nommée et s'ouvre d'un toucher (« d'après Wikipédia en japonais »).

### Corrigé
- Les 98 premiers textes, écrits en partie sans source, sont relus : dates, dimensions et affirmations sans appui corrigées ou retirées.

## 1.28.0
### Ajouté
- Recherche et import : les agences se trouvent par leurs initiales ou leur autre nom (OMA, SOM, KPF, GMP, RPBW, ZHA, DCA, RSHP, I. M. Pei, Bjarke Ingels Group).

### Changé
- « ZHA » rejoint Zaha Hadid et « Renzo Piano Building Workshop » Renzo Piano, dans la recherche et dans la frise.
- Un architecte choisi dans la recherche s'ouvre sur un bâtiment présenté par un texte, sinon sur le plus récent.

### Corrigé
- « Skidmore, Owings and Merrill », « Gerkan, Marg und Partner » et une cinquantaine d'autres agences étaient coupées en plusieurs noms quand elles cosignaient un bâtiment (177 bâtiments).
- Un bâtiment signé à la fois d'un architecte et de son agence compte une seule fois.

## 1.27.0
### Ajouté
- Recherche : une section « Architectes » précède les bâtiments, avec le nombre d'œuvres de chacun, relevé et base de référence réunis. Toucher un architecte ouvre sa frise et montre toutes ses œuvres, et elles seules, sur la carte. Un mot courant (villa, église, tour) ne propose que des bâtiments.

### Changé
- Recherche : le nombre affiché compte tous les bâtiments trouvés sur la carte, et plus seulement ceux du relevé.
- Entrée ferme la fiche ouverte, sans rapport avec la recherche, avant de cadrer les résultats.
- Au doigt, la fiche s'efface pendant la saisie et garde sa forme quand le clavier réduit l'écran.

### Corrigé
- Fiche : sur tablette, un texte long débordait hors de l'écran à droite. Il tient en une colonne et défile.
- Fiche : le titre et le texte sautaient au dépliage. Photo, frise, titre et texte glissent ensemble, le texte garde ses lignes et le chevron sa place.
- Base de référence : deux bâtiments désignés par erreur comme architectes.

## 1.26.0
### Ajouté
- Fiche : l'adresse et le pays sous l'architecte.
- Fiche : un texte présente le projet, puis son architecture. Le chevron déplie la fiche jusqu'à la barre, la photo grandit, les commandes restent en place. Il vient, dans l'ordre, de `data/textes.json` (98 bâtiments, rédigés avec Claude), des notices du ministère de la Culture (4 457 édifices), puis de Wikipédia en français ou en anglais.
- Données, corrections du relevé : l'année de la Shinjuku Green Tower, du De Young Museum et de Ronchamp.

### Changé
- Notes et commentaires se lisent dans la fiche, avant le texte, et non plus dans « Plus ».

### Corrigé
- Mise à jour hebdomadaire de la base : elle pouvait échouer, faute de mémoire, en lisant les listes du ministère.

## 1.25.1
### Corrigé
- Base de référence : 2 466 bâtiments portaient une année antérieure aux 18 ans de leur architecte (Whitney Museum de Renzo Piano, 1931), celle d'un bâtiment plus ancien ou de l'institution. Elle est retirée.
- 31 édifices prennent l'année du ministère de la Culture, qui date le bâtiment quand Wikidata date l'institution : école d'architecture de Nantes, 2009 au lieu de 1919.
- Données, corrections du relevé : sept années de plus (gares de Kumamoto, Ryūō, Tabriz et Onagawa, Toledo Museum of Art, stade de Trani, couvent de Monte Carasso).

## 1.25.0
### Ajouté
- Import par architecte : quand plusieurs architectes répondent au nom cherché, un menu les propose avec leurs dates (Dominique, Claude ou Maurice Perrault) au lieu de mélanger leurs œuvres. « Lacaton Vassal » réunit les œuvres signées des deux noms.
- Fiche : « Plus » ouvre la notice de l'architecte dans l'ULAN, le répertoire d'artistes et d'architectes du Getty.

### Changé
- Base de référence : une personne y est un identifiant, et non plus un nom. Deux architectes du même nom sont séparés, le moins présent portant ses dates : Albert Speer et Albert Speer (1934-2017).
- « Dominique Perrault Architecture » rejoint Dominique Perrault dans la frise.
- Les noms écrits en japonais, en russe ou en chinois se cherchent.

### Corrigé
- Des bâtiments attribués à un homonyme d'un autre métier (cycliste, golfeur, historien) reviennent à l'architecte.

## 1.24.1
### Corrigé
- Les architectes qui ont restauré un monument ne passent plus pour ses auteurs (villa Savoye, villa Cavrois, halle Tony-Garnier) : un nom du ministère ne s'ajoute que si l'historique de la notice l'associe à la construction.
- Noms à particule remis dans l'ordre (Jean de Mailly, Paul de Rutté).

## 1.24.0
### Ajouté
- Base de référence : 670 monuments historiques du 20e siècle dont l'architecte est nommé (Guimard, Le Corbusier, Perret, Sauvage). La notice du ministère de la Culture s'ouvre depuis « Plus » pour 4 813 bâtiments.

### Changé
- Un bâtiment n'a plus qu'un point : quand il a deux fiches Wikidata, leurs informations sont réunies (54 cas relus, dont Valley, la Cité radieuse, la maison Dick et la Fondation Jérôme-Seydoux-Pathé). L'import le reconnaît aussi.
- Des bâtiments déjà présents gagnent les architectes que seul le ministère nomme, et 358 leur année. Trente dates d'un état antérieur sont corrigées (gare de Brest : 1932, et non 1865).

### Corrigé
- 587 bâtiments d'auteur inconnu affichaient une adresse web à la place de l'architecte.

## 1.23.0
### Ajouté
- Base de référence : 111 695 bâtiments au lieu de 94 562. Les œuvres sans photo y entrent (villa Savoye, La Tourette, maison du Brésil), ainsi que 1 075 édifices du label « Architecture contemporaine remarquable » du ministère de la Culture. Leur notice s'ouvre depuis « Plus ».
- Données : les corrections relues du relevé (villes, années, noms, doublons) s'appliquent en une fois et s'annulent. Ce qui a été modifié à la main ne change pas ; un projet visité n'est jamais retiré.

### Changé
- Années de la base : l'ouverture passe avant le début du projet, et une date connue seulement au siècle ou à la décennie n'est plus lue comme une année.
- Une œuvre sans photo est dessinée par les diagonales du vide, dans la fiche et dans les listes.

## 1.22.0
### Changé
- Volet au même dessin sombre que la carte et la fiche : liste, import, données et formulaire. Sur ordinateur et iPad, il prolonge la barre et la fiche ; sur iPhone, il reste une feuille.
- Filtres réunis en une seule section (statut, typologie, collections). On touche ce que l'on veut voir ; sans choix, tout est montré. Les boutons « Tout sélectionner » et « Tout désélectionner » n'ont plus lieu d'être.
- Liste : le projet dont la fiche est ouverte est signalé, les projets visités portent le même signe que sur la carte.
- Import : un seul champ pour chercher par architecte, lieu ou année, Entrée lance la recherche, les fautes de frappe dans les noms d'architectes sont tolérées. Vignettes demandées en 250 px.
- Formulaire sur une seule page, sans onglets, avec toutes les photos ensemble (la première illustre le projet). Entrée ajoute une photo, un plan, un commentaire ou une collection ; ce qui est saisi sans « Ajouter » est gardé à l'enregistrement.
- Nouveau projet : tous les champs sont proposés et enregistrés dès la création, y compris la ville et la typologie.
- Données : une fois connecté, l'accès GitHub se replie ; il se rouvre si le jeton est refusé. La publication n'apparaît que si la synchronisation est active.

### Corrigé
- Une typologie absente de la liste n'est plus effacée en enregistrant le projet.
- Les compteurs des filtres se mettent à jour quand la sélection publiée arrive.

### Retiré
- Liens externes, « Visité » et bannière photo du formulaire : ils sont dans la fiche.

## 1.21.2
### Corrigé
- Import par architecte, lieu ou année, et import d'un fichier `.json` : les projets étaient enregistrés, mais l'app annonçait un échec et la carte ne les montrait qu'au rechargement (depuis la 1.20.0).

## 1.21.1
### Changé
- Fiche : la photo d'un projet visité porte la mention « Visité », avec le même signe que sur la carte. Les autres œuvres visitées de l'architecte se repèrent aussi.

## 1.21.0
### Ajouté
- Fiche en frise : un bandeau au bas de la carte montre l'œuvre choisie parmi toutes celles de son architecte, dans mon relevé et dans la base de référence, chacune reliée à son année. Sur iPhone, un carrousel : la photo arrêtée au milieu est l'œuvre choisie.
- La carte suit la fiche : les œuvres de l'architecte ressortent, en rouge (relevé) ou en blanc (base), le reste s'efface.
- Photo en grand, avec toutes celles du projet.
- « Visité » se change directement dans la fiche.
- La recherche propose aussi les bâtiments de la base de référence.

### Changé
- Toucher un résultat de recherche ouvre sa fiche ; Entrée aussi, s'il n'y en a qu'un.
- Sur ordinateur et iPad, la liste reste ouverte à côté de la fiche ; sur iPhone, elle revient quand la fiche se ferme.
- Notes, commentaires, plans, liens, partage et modification sont réunis dans « Plus ».
- « Ajouter » répond tout de suite ; l'adresse se complète ensuite.

### Corrigé
- Un projet absent du relevé mais présent dans la base n'est plus annoncé comme introuvable.
- Barre du haut sur une seule ligne quand le volet est ouvert sur un écran étroit.

## 1.20.0
### Ajouté
- Carte « Semis » : le planisphère est dessiné par ses points. Chaque point grossit avec le nombre de bâtiments de la base de référence qu'il réunit et devient rouge s'il contient un projet du relevé. En zoomant, la trame se précise sans rupture jusqu'à l'adresse exacte de chaque bâtiment ; un anneau clair marque les projets visités.
- Frise des années sous la carte : une barre par année, deux poignées pour limiter la carte, la liste et la base de référence à une période. La période se garde dans l'adresse (`#annees=1952-1980`).
- Nom du bâtiment au survol, à la souris, et près du projet choisi.

### Changé
- À l'échelle du monde, aucune tuile n'est chargée ; le fond de carte n'arrive qu'en s'approchant.
- La base de référence est affichée par défaut et se calcule en arrière-plan ; la recherche la filtre sans bloquer la carte.
- Barre du haut, commandes et légende : même dessin (36 px à la souris, 44 px au toucher), commandes de carte en haut à droite dans toutes les vues.
- Au doigt, un toucher qui couvre plusieurs points rapproche la carte ; deux projets superposés s'ouvrent l'un après l'autre.
- Le projet choisi reste visible quand le volet ou la feuille s'ouvre.
- Vignettes de la liste et de la recherche demandées en 250 px au lieu de 1 280.

### Retiré
- Globe, épingles et groupes numérotés, remplacés par les points.
- Filtre par décennie, remplacé par la frise.
- Pastille de filtre répétant le texte de la recherche.

### Corrigé
- En tournant l'iPhone, la carte garde sa position.
- Le mode nuit de certains navigateurs ne change plus les couleurs de l'app.

## 1.19.0
### Ajouté
- Icône d'écran d'accueil (PNG 180, 192 et 512 px) et manifeste : Atlas s'ajoute à l'écran d'accueil de l'iPhone et de l'iPad (Partager, puis « Sur l'écran d'accueil ») et s'installe depuis Chrome ou Edge sur PC ; il s'ouvre alors en plein écran, sous le nom « Atlas ».

### Changé
- Logo en trois tailles optiques du même tracé régulateur : grande (bannière : carré, division au nombre d'or, diagonales, point rouge), moyenne (barre : carré, diagonales et point rouge en traits pleins d'au moins 1 px), petite (onglet et écran d'accueil : carré épais, une diagonale, point rouge agrandi).
- Bannière accordée à l'app : gris des traits, police mono IBM Plex, mention de la carte en globe et des fiches.

## 1.18.0
### Changé
- Mouvement : courbes franches (sortie rapide, arrivée douce) et entrées un peu plus longues que les sorties ; le volet et la carte s'ouvrent et se referment d'un même geste ; le contenu de la fiche apparaît en fondu léger, en lecture comme en modification.
- iPhone : la feuille du bas suit le doigt (poignée ou en-tête) et se pose sur trois hauteurs, 30, 55 et 90 % ; jetée, elle va à la hauteur suivante dans le sens du geste ; posée, à la plus proche ; elle résiste au-delà de 90 % et se ferme si on la jette vers le bas depuis la plus basse ; un toucher sur la poignée passe à la hauteur suivante.
- iPhone : la carte garde tout l'écran sous la feuille, sans se recadrer à chaque geste ; les recentrages visent la partie visible. Commandes, légende et attribution suivent la feuille, et s'effacent quand elle est haute.
- Suppression d'un projet ou d'une collection : immédiate, sans fenêtre de confirmation, avec « Annuler » dans le message pendant 6 secondes.
- Messages : apparition et disparition en glissé-fondu.

### Corrigé
- Les cinq onglets du formulaire tiennent dans le volet à sa largeur par défaut ; s'il est plus étroit, l'onglet choisi reste visible.
- La légende ne chevauche plus l'attribution de la carte.

## 1.17.0
### Changé
- Fiche unique : un projet s'ouvre d'abord en lecture (photo, architecte, liens), « Modifier » passe au formulaire, « Annuler » revient à la lecture sans rien enregistrer, « Enregistrer » revient à la lecture à jour. Même fiche pour mon relevé, la sélection publiée et la base de référence.
- La fiche s'ouvre dans le volet sur iPad et ordinateur, la carte reste visible et utilisable à côté ; sur iPhone, dans la feuille du bas (au moins 60 % de l'écran). La fermer rend le volet tel qu'il était.
- Base de référence : fiche de lecture et bouton « Ajouter à mon relevé », qui crée le projet en un geste (adresse retrouvée automatiquement).
- Sélection visible sur la carte : épingle agrandie au premier plan ; point cerclé de rouge pour un bâtiment de la base ou l'emplacement d'un nouveau projet.
- Toucher la carte referme une fiche consultée ; pendant une modification, rien n'est perdu (message d'avertissement).

## 1.16.0
### Changé
- Carte en globe : moteur MapLibre GL JS 5 seul (Leaflet retiré). Vue du globe avec halo d'atmosphère aux petites échelles, carte plane en se rapprochant ; plan toujours nord en haut, sans rotation ni inclinaison. Réglages du fond conservés (couleurs, routes, limites, étiquettes).
- Épingles du relevé : groupes calculés par supercluster ; en zoomant, les épingles glissent hors de leur groupe, en dézoomant elles s'y replient ; un zoom rapide reprend le mouvement en cours sans saut. Épingles masquées quand elles passent derrière le globe.
- Base de référence : calque WebGL avec ses propres groupes (plus fluide avec des dizaines de milliers de points) ; point gris toujours touchable à 8 px près.
- Commandes de carte redessinées (position, zoom) ; « Autour de moi » dessine la précision en mètres.
- Sans WebGL, un message remplace la carte ; le volet reste utilisable.

### Corrigé
- iPhone : le texte du champ de recherche ne passe plus sous le bouton « + ».

## 1.15.0
### Changé
- Couleurs lisibles : rouge « encre » #D42A22 pour le texte sur papier et les fonds porteurs de texte (boutons, groupes d'épingles, désormais en texte clair), rouge « lumière » #FF5A4E pour le texte sur fond sombre ; le rouge #E1332B reste celui des surfaces. Libellés gris portés à #5E5E5A, bordures « plan » à #707070 ; toutes les paires texte/fond à 4,5:1 ou plus.
- Voiles des fenêtres et attribution de la carte en noir neutre (dernier reste de l'ancienne palette bleu marine).
- Typographie : six tailles (11, 13, 15, 17, 22 et 28 px) au lieu de treize, 16 px pour les champs au toucher ; capitales en mono à +0,06 em, grands titres resserrés ; chiffres alignés sur les compteurs ; titres équilibrés sur plusieurs lignes ; polices préchargées.
- Libellés « worldarchitecture.org » retirés (sous-titre du logo, champ du lien) ; sur iPad, la barre du haut tient de nouveau sur une ligne volet ouvert.
- Au doigt, la fiche publiée s'ouvre sans cadre de focus sur le bouton de fermeture.

## 1.14.0
### Changé
- Socle mobile natif (iPhone, iPad) : zones sûres actives sous l'encoche et au-dessus de la barre d'accueil (`viewport-fit=cover`), couleur de la barre du navigateur, contrôles natifs sombres sur la carte et clairs sur le papier.
- Toucher : plus de flash gris ni de délai, appui visible sur tous les boutons, survols réservés à la souris et au stylet, libellés des commandes non sélectionnables à l'appui long.
- Champs à 16 px au toucher : l'iPhone ne zoome plus sur la page en saisie.
- Hauteurs en unités dynamiques (`dvh`) pour la fiche et la feuille iPhone ; le défilement du volet n'entraîne plus la page.

## 1.13.0
### Ajouté
- Lien « Voir la fiche PSS-archi » sur les fiches des bâtiments liés à Wikidata, vers la fiche PSS exacte, via l'identifiant Wikidata P1838 (« PSS-archi ID »). Identifiant lu dans la base de référence, sinon demandé à Wikidata une seule fois par bâtiment ; rien n'est extrait du site PSS.
- Base de référence : 8e colonne `pss` (identifiant PSS-archi) ajoutée par le script de construction.
- Lien archINFORM (identifiant Wikidata P5383, 9e colonne `archinform` de la base de référence), à côté du lien PSS-archi.
- Onglet Plans et section « Plans et documents » de la fiche publiée : « Plans sur Archweb », recherche des dessins du bâtiment sur Archweb.
- Recherche tolérante : mots indépendants et dans n'importe quel ordre, mots vides ignorés, accents ignorés, fautes de frappe tolérées, début de mot accepté ; résultats classés par pertinence (nom, puis architecte, ville, adresse) ; repli « Résultats approchants » si aucune fiche ne contient tous les mots. Même logique pour la carte, la liste et la base de référence.
- Recherche : Entrée valide (liste fermée, carte recadrée sur les résultats, clavier refermé) ; revenir dans le champ rouvre la liste.
- Liens regroupés dans une seule rangée sous « Lien vers l'article » : lien principal nommé d'après sa destination (Wikipédia, Wikidata, WorldArchitecture, Article), PSS-archi, archINFORM.
- Archweb : recherche par architecte (puis par mot distinctif du nom), rapprochement local des titres en ignorant les mots génériques et les petits mots ; lien direct vers la page de l'œuvre trouvée, pastille inactive « Pas de plans sur Archweb » sinon (laissée active si Archweb ne répond pas).
- Liens externes unifiés : une seule pastille (noire, capitales mono, flèche) pour Ouvrir, PSS-archi, archINFORM, Archweb, Itinéraire et les liens de la fiche publiée.
- Base de référence : noms en repli dans d'autres langues (allemand, espagnol, italien, néerlandais, portugais, catalan, polonais, tchèque, langues nordiques, japonais, chinois, coréen, russe) quand ni le français ni l'anglais n'existent ; le français reste prioritaire.
- Script de construction : nouvel essai automatique quand Wikidata renvoie une réponse tronquée.

## 1.12.0
### Changé
- Volet unique partageant l'écran avec la carte (à droite ; en bas sur iPhone), ancré par défaut, largeur réglable, ouvert par un seul bouton : onglets Projets (filtres, collections, base de référence et liste réunis), Import et Données. Remplace les panneaux gauche et droite, les fenêtres Import et Synchronisation, et le menu déroulant Données.
- Filtres : statut en tête, date de réalisation repliable avec résumé.
- Carte : plus de polygone au survol des groupes ; animations de regroupement rétablies (la règle de mouvement réduit ne vise plus que les effets décoratifs).
- Carte : routes masquées aux petites échelles (autoroutes à l'échelle régionale, rues à l'échelle de la ville), limites maritimes retirées, limites régionales à partir de l'échelle d'un pays ; Groenland et Antarctique dans la même teinte que les autres terres.
- Carte, lisibilité à toutes les échelles : noms de lieux hiérarchisés (villes moyennes, villages, quartiers, hameaux à des seuils distincts) ; routes en un seul trait, hiérarchisées par la luminosité (autoroutes, grands axes, rues, chemins) ; autoroutes plus en noir.

## 1.11.0
### Ajouté
- Fiche éditoriale pour la consultation des projets publiés : grande photo et galerie, titre, architecte et année, adresse avec itinéraire, notes, plans, commentaires publiés et liens (article, Wikidata, Structurae). Remplace le formulaire en lecture seule.
- Panneau latéral « Affichage » réunissant couches, filtres et collections (feuille par le bas sur iPhone), à la place d'un menu et de deux fenêtres.
- Pastilles des filtres actifs sous la barre de recherche, retirables une à une ou toutes ensemble.
- Liens partageables : `#projet=…` ouvre directement une fiche, `#q=…` une recherche ; bouton Partager dans la fiche (feuille de partage native sur iPhone et iPad).
- Vue liste des projets, triable (nom, architecte, année, ville), liée à la recherche et aux filtres, paginée par 200.
- « Autour de moi » : centrage sur la position de l'appareil, avec cercle de précision.
- Légende repliable de la carte ; bouton d'effacement dans les champs de saisie ; jeu d'icônes dessinées.

### Changé
- Nouveau logo (tracés régulateurs au nombre d'or) et signature en capitales espacées.
- Fond de carte recoloré : bâtiments, rues, eau et voies ferrées nettement plus lisibles.
- Une seule famille de polices (IBM Plex) ; mention de chargement de la base de référence.
- Épingles figées par défaut, déplacement via la fiche avec validation.
- Import sans doublon (identifiant Wikidata ou nom à moins de 150 m) ; fusion des doublons et vérification des épingles superposées.

## 1.10.0
### Ajouté
- Publication : bouton « Publier sur Archibase » qui fige l'état du relevé (tout, ou une collection) dans `data/published.json` du dépôt public ; notes et commentaires exclus par défaut.
- Les visiteurs consultent la sélection publiée à la place des exemples de démonstration, en fiches en lecture seule ; recherche et filtres s'y appliquent.
- Panneau de synchronisation reconnu par les gestionnaires de mots de passe (dépôt = identifiant, jeton = mot de passe).

### Changé
- Exemples de saisie distincts des valeurs réelles dans le panneau de synchronisation, messages d'erreur plus explicites.

## 1.9.0
### Ajouté
- Synchronisation multi-appareils du relevé personnel via un dépôt GitHub privé (menu ⇅ → Synchronisation) : fusion projet par projet sur la date de modification, suppressions mémorisées, gestion des conflits d'écriture, fonctionnement hors ligne avec envoi au retour du réseau.
- Pastille d'alerte sur le bouton ⇅ en cas d'échec de synchronisation ; avertissement si le dépôt choisi est public.

### Changé
- Les exemples de démonstration ne sont jamais synchronisés et disparaissent dès que de vrais projets existent ; un exemple modifié par l'utilisateur devient un projet à part entière.
- Workflow de la base de référence : limite de temps portée à 330 min (92 000 bâtiments).

## 1.8.0
### Ajouté
- Base de référence préconstruite : bâtiments Wikidata avec architecte, coordonnées et photo, reconstruits chaque semaine par GitHub Actions (`data/build/build.mjs`, `.github/workflows/build-reference.yml`) et publiés dans `data/reference.json`.
- Couche « Base de référence » sur la carte, grise et sous les épingles personnelles, activable depuis le menu Filtres ; état mémorisé.
- Un point de référence s'ouvre en fiche préremplie (titre, architecte, année, photo, adresse) avec un bouton « Ajouter à mon relevé » ; l'identifiant Wikidata est conservé.

### Changé
- Import par architecte, par lieu et par année : recherche dans la base locale, instantanée ; Wikidata en direct seulement si la base est absente.
- « Compléter automatiquement » utilise d'abord l'identifiant Wikidata exact quand il est connu, puis la base locale, avant toute recherche en ligne.
- La recherche de la barre filtre aussi la couche de référence.

## 1.7.0
### Ajouté
- Identité visuelle : symbole « fragment de plan » (trame, mur d'angle en coupe, refend, repère rouge), à angles francs — dans l'app, en favicon et sur la bannière du dépôt.
- Le bouton « ⋯ » est scindé en deux : un bouton Filtres/Collections (porteur de l'indicateur de filtre actif) et un bouton Import/Export.
- La recherche filtre désormais la carte en direct : seules les réalisations correspondantes restent affichées.

### Corrigé
- Contrôles de zoom Leaflet déplacés en bas à gauche : ils apparaissaient en transparence derrière le bloc de marque en haut à gauche.
- Menu de résultats de recherche ancré à la barre de recherche au lieu d'un décalage fixe — il recouvrait le champ sur iPad en portrait.
- Hiérarchie des boutons de la barre d'outils : import en aplat rouge, ajout en contour rouge sur fond noir.

## 1.6.0
### Ajouté
- Bannière photo en haut de la fiche projet, mise à jour en direct (URL tapée à la main, résultat de la recherche automatique) avec repli propre si l'image ne charge pas.
- « Compléter automatiquement » cherche désormais une photo dans trois sources en cascade : Wikidata (P18), champ image de l'infobox Wikipédia, puis catégorie Wikimedia Commons associée en dernier recours.

## 1.5.1
### Ajouté
- « Compléter automatiquement » croise désormais Wikidata puis l'infobox de l'article Wikipédia associé (architecte, année, adresse) avant de recourir au géocodage inversé — Wikidata seule est souvent incomplète sur la date d'achèvement et l'adresse.
- Message de statut détaillé : indique la source de chaque champ complété et liste explicitement ce qui reste introuvable après recherche.

## 1.5.0
### Ajouté
- Collections : regroupement de projets en ensembles nommés, affichables/masquables sur la carte, appartenance multiple par projet.
- Filtres par typologie, décennie et statut visité, cumulables avec les collections ; indicateur visuel quand un filtre est actif.
- Champ Typologie sur chaque projet, avec suggestion automatique (via Wikidata P31) dans « Compléter automatiquement ».
- Géocodage inversé : l'adresse se déduit automatiquement des coordonnées à la création par clic carte, et via la recherche automatique.
- Export/import JSON étendu aux collections.

### Corrigé
- Le champ Notes n'est plus rempli automatiquement d'un texte de provenance à l'import Wikidata en masse.

## 1.4.0
### Corrigé
- Fond de carte : `maxZoom` manquant sur l'instance Leaflet, requis par le binding MapLibre GL Leaflet — cause racine des plantages de carte observés depuis plusieurs versions.
- Barre d'outils : seuil du mode compact remonté de 700px à 900px pour couvrir l'iPad en portrait (~768-834px), qui restait en mode « bureau » trop à l'étroit.
- Largeur du menu de résultats de recherche contrainte à l'écran disponible.

### Retiré
- Import RCE (Pays-Bas) et enrichissement photo Wikimedia Commons — sources de blocages silencieux ; retour à un import Wikidata seul, plus simple et fiable.

### Changé
- Délai maximal ajouté sur tous les appels réseau restants (recherche Wikidata, géocodage, recherche automatique), avec état de chargement visible sur chaque bouton concerné — plus aucune recherche ne peut rester bloquée sans retour visuel.

## 1.3.0
### Ajouté
- Champs essentiels dès la création : nom, architecte, année, adresse, photo d'illustration.
- Enrichissement structuré : photos multiples, plans/documents, commentaires horodatés (journal cumulatif).
- Recherche automatique (« Compléter automatiquement ») : préremplissage des champs vides depuis Wikidata, sans écraser les données déjà saisies.
- Fiche à onglets (Infos / Photos / Plans / Commentaires) accessible en un seul clic sur l'épingle.

### Changé
- Suppression de l'aperçu au survol des épingles, qui exigeait un double tap sur mobile pour atteindre la fiche complète — un clic ou tap suffit désormais.

## 1.2.0
### Ajouté
- Menu « ⋯ » avec export et import des données au format JSON (sauvegarde avant mise à jour de l'app).
- Statut « visité » par épingle : bascule rapide, case dans la fiche d'édition, couleur dédiée sur la carte.
- Bannière du dépôt refondue avec des références au dessin d'architecture (élévation stylisée, ligne de cote, épingle).

### Changé
- Refonte complète de la palette : noir / blanc / rouge (accent unique), suivant les principes Apple HIG — remplace la palette bleu de plan initiale.
- Passe de design : rayons concentriques, boutons capsule, matériau verre sur la barre d'outils, ombres douces.

## 1.1.0
### Ajouté
- Import automatique depuis Wikidata : par architecte, par lieu (rayon réglable), par année d'achèvement/ouverture.
- Import automatique depuis le registre RCE (Pays-Bas / rijksmonumenten).
- Enrichissement photo automatique via les catégories Wikimedia Commons.
- Lien de recherche rapide vers Structurae sur chaque fiche.

### Corrigé
- Fond de carte : CARTO → Esri → OpenFreeMap (vectoriel, MapLibre GL), suite à la fermeture de l'accès anonyme de CARTO.
- Persistance : `window.storage` (réservé à l'aperçu claude.ai) → `localStorage`, fonctionnel en fichier autonome.
- Passe UX/accessibilité (Apple HIG) : barre d'outils responsive, cibles tactiles 44px, focus clavier visible, navigation clavier des résultats, contraste AA, zones sûres iPhone, `prefers-reduced-motion`.

## 1.0.0 — commit initial
### Ajouté
- Carte Leaflet avec regroupement d'épingles, ajout manuel et déplacement par glisser-déposer.
- Recherche locale par nom, architecte, ville.
- Sauvegarde locale des projets.
