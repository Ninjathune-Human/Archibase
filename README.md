<p align="center">
  <img src="banner.svg" alt="Archi-Atlas, relevé de projets d'architecture" width="100%">
</p>

# Archi-Atlas

**[Ouvrir l'app / Open the app](https://ninjathune-human.github.io/Archibase/)**

[Français](#français) · [English](#english)

## Français

Une carte pour relever, documenter et partager les bâtiments d'architecture que l'on visite ou que l'on veut voir. Plus de 110 000 bâtiments de référence, des fiches qui se remplissent seules, une recherche qui tolère les fautes, et un relevé qui suit sur PC, iPad et iPhone, sans compte ni installation.

**Principes**
- **Carte** : un planisphère en points. Plus un point est gros, plus il réunit de bâtiments ; rouge, il contient un projet du relevé ; jaune, un bâtiment visité. En zoomant, il se divise jusqu'à l'adresse exacte. Une frise des années limite la carte à une période.
- **Un seul fichier** : `index.html`, publié tel quel sur GitHub Pages ; un manifeste et des icônes permettent de l'ajouter à l'écran d'accueil.
- **Base de référence** : chaque semaine, une GitHub Action extrait de Wikidata les bâtiments ayant un architecte et une position, et y ajoute deux listes du ministère de la Culture (label « Architecture contemporaine remarquable », monuments historiques signés : ceux du 20e siècle, et 939 plus anciens dont la notice a été lue), dans `data/reference.json`. S'y ajoutent des réalisations récentes que Wikidata ne connaît pas encore, confirmées chacune par deux sources (`data/build/recents.json`). Un bâtiment n'a qu'un point : ce que chaque source en sait est réuni. L'année est celle de l'achèvement : celle que donne l'encart de l'article de Wikipédia passe avant un début de chantier, et une année impossible pour l'architecte cité est remplacée ou retirée. Les positions douteuses sont reprises d'OpenStreetMap. Les architectes du même nom sont distingués par leurs dates (`data/architectes.json`), avec un lien vers leur notice au Getty (ULAN).
- **Fiches** : chaque bâtiment est placé parmi les œuvres de son architecte, ou parmi les bâtiments du filtre actif, année par année, avec son adresse et un texte sur le projet et son architecture. Elles sont complétées depuis Wikidata, Wikipédia, Wikimedia Commons et les notices du ministère de la Culture, avec liens vers PSS-archi, archINFORM et Archweb.
- **Données personnelles** : gardées dans le navigateur, synchronisées si on le souhaite entre appareils via un dépôt GitHub **privé**.
- **Publication** : une sélection figée est écrite dans `data/published.json` et consultable par tous, en lecture seule.

## English

A map to record, document and share the architecture you visit or want to see. Over 110,000 reference buildings, entries that fill themselves in, typo-tolerant search, and a record that follows you across PC, iPad and iPhone, with no account or install.

**How it works**
- **Map**: a world map made of dots. The larger the dot, the more buildings it holds; red means it contains one of your projects; yellow, a visited building. Zooming in splits it down to the exact address. A timeline narrows the map to a period.
- **One file**: `index.html`, served as is on GitHub Pages; a manifest and icons let you add it to the home screen.
- **Reference base**: every week, a GitHub Action pulls from Wikidata the buildings that have an architect and a location, and adds two lists from the French Ministry of Culture (“Architecture contemporaine remarquable” label, historic monuments with a named architect: those of the 20th century, and 939 older ones whose record has been read), into `data/reference.json`. Recent works that Wikidata does not know yet are added too, each confirmed by two sources (`data/build/recents.json`). A building has a single point: what each source knows is merged. The year is that of completion: the one in the Wikipedia article's infobox takes precedence over a construction start, and a year that is impossible for the named architect is replaced or removed. Doubtful positions are taken from OpenStreetMap. Architects who share a name are told apart by their dates (`data/architectes.json`), with a link to their Getty record (ULAN).
- **Entries**: each building sits among its architect's works, or among the buildings of the active filter, year by year, with its address and a text about the project and its architecture. They are filled in from Wikidata, Wikipedia, Wikimedia Commons and French Ministry of Culture records, with links to PSS-archi, archINFORM and Archweb.
- **Personal data**: kept in the browser, optionally synced across devices through a **private** GitHub repository.
- **Publishing**: a frozen selection is written to `data/published.json`, readable by anyone.

## Licences / Licenses

| | |
|---|---|
| Code d'Archi-Atlas / Archi-Atlas code | © 2026 Ninjathune, GPL 3.0, voir / see [LICENSE](LICENSE) |
| MapLibre GL JS | BSD-3-Clause |
| Fond de carte / Basemap | © OpenFreeMap · © contributeurs OpenStreetMap / contributors (ODbL) |
| Contour des terres / Land outline | Natural Earth, domaine public / public domain |
| Géocodage, limites des communes / Geocoding, city limits | Nominatim, données OpenStreetMap / data (ODbL) |
| Villes / Cities (`data/villes.json`) | [GeoNames](https://www.geonames.org) (CC BY 4.0) |
| Base de référence / Reference base | Wikidata (CC0) · [Label Architecture contemporaine remarquable](https://www.data.gouv.fr/datasets/liste-des-edifices-labellises-architecture-contemporaine-remarquable-acr) et [monuments historiques](https://www.data.gouv.fr/datasets/immeubles-proteges-au-titre-des-monuments-historiques-2), ministère de la Culture (Licence Ouverte 2.0) · années d'achèvement lues dans / completion years read from Wikipédia (`data/build/annees.json`) · positions corrigées d'après / positions corrected from OpenStreetMap (`data/build/positions.json`, ODbL). `data/reference.json` est donc réutilisable sous / is therefore reusable under [ODbL](https://opendatacommons.org/licenses/odbl/1-0/) |
| Liens d'archives / Archive links (`data/fonds.json`) | Wikidata (CC0) · catalogue du MoMA / MoMA collection dataset (CC0, [DOI](http://dx.doi.org/10.5281/zenodo.25529495)) · [HABS/HAER/HALS](https://www.loc.gov/collections/historic-american-buildings-landscapes-and-engineering-records/), Library of Congress · Fondations Le Corbusier, Renzo Piano, Alvar Aalto (liens seulement / links only) |
| Textes des fiches / Entry texts | Wikipédia (CC BY-SA 4.0) · notices du ministère de la Culture (Licence Ouverte 2.0) · `data/textes.json`, rédigés avec Claude d'après la source citée dans chaque fiche / written with Claude from the source cited in each entry (GPL 3.0) |
| Photos | Wikimedia Commons, licence propre à chaque auteur / each author's own license |
| Polices / Fonts | IBM Plex (SIL OFL 1.1) |
