# NamesOfTheLand

**NamesOfTheLand** uses citizen-created maps to put regional and endangered languages back upon their territories. We therefore showcast the traditional names of the land, questioning the visitor and the comunity on their current naming usage of their territories.

## Background

This project has been initiated by Gascon, a subgroup of the Occitan people. A lively language family with about 15 millions speakers around 1900, this practice was mostly disapeared following sustained monolingualist French policies. Today, rare elders and few younger people support its conservation and modest revitalisation. We want to remember, hear, pronunce the native names of our villages, our mountains, our plains, rivers and modest lakes. We wish to share these calls, voices, whistles with our gone grand parents. We these ancient sounds waves of our land, we connect back with generations and generations of our ancestors living accross these landscapes they knew and cared for for centuries.

## Structure

Part of the lingua-deck Vue SPA, served under `/names-of-the-land`. The tabs are declared once in `routes.js` (router and tab bar share it) and keep the URL parameters when switching.

```
├── routes.js : the four tabs (Map `/`, List `/list`, Query `/query`, About `/about`)
├── NamesOfTheLandView.vue : shell with the tab bar and a router-view
├── NamesMapView.vue : interactive multimedia map (Leaflet)
├── NamesListView.vue : filterable audio list, sorted by name
├── NamesQueryView.vue : SPARQL generator and guide for the recording phase
├── NamesAboutView.vue : about and credit page
├── components/ToponymPlayer.vue : audio player for a toponym
├── data/toponyms.js : defaults, URL parameters, Wikidata query, Commons audio URLs, map bounds
├── data/queryBuilder.js : SPARQL generation for the Query tab
├── js/data-800.json : static sample of 800 settlements (currently unused)
└── doc/ : documentations and copyrighted images from media coverages
```

Shared code lives outside the module: `src/components/EntitySearch.vue` (language and area picker), `src/js/wikidata.js`, `src/data/wikidata-filter.js` (settlement classes) and `src/js/languages-locations.js` (coordinates parsing).

## Visuals

<img src="doc/NamesOfTheLand-List.png" style="height:150px;"/> <img src="doc/NamesOfTheLands-Expo-App.png" style="height:150px;"/> <img src="doc/NamesOfTheLand-map.png" style="height:150px;"/>

## Authors

- Hugo Lopez, URFIST Occitanie, Université de Toulouse (UT) : project management, training, SPARQL, conception, coding.
- Philippe Biu, professor of Occitan whistled : recordings, exhibition.
  See also [./about.html](https://hugolpz.github.io/NamesOfTheLand/about.html)

## See also

- [Lingualibre.org](https://lingualibre.org)

## Media

- [Siffler le gascon, histoire d’une renaissance](https://www.anglet.fr/sorties/agendas/detail-dun-agenda/actualites/siffler-le-gascon-histoire-dune-renaissance/)
- [Shiular lo gascon](https://www.calameo.com/villeanglet/read/0002051056b581caa133c)
- [Wikimedia Commons Occitan Whistle](<https://commons.wikimedia.org/wiki/Category:Lingua_Libre_pronunciation-other_(Q117707514)>)
- Hugo Pierre Lopez, Delphine Montagne. _Adiu ! Quand l'union des communs fait la force du patrimoine immatériel_. State of the Map France 2024, OpenStreetMap France, Jun 2024, Lyon, France. [⟨hal-04628915⟩](https://hal.science/hal-04628915) [⟨pretalx⟩](https://pretalx.com/sotm-fr-2024/talk/CL7UFN/)

<img src="doc/NamesOfTheLands-Expo-App-Intro.png" style="height:150px;"/> <img src="doc/Ville d'Anglet, site officiel - Siffler le gascon, histoire d’une renaissance.png" style="height:150px;"/> <img src="./doc/2024_Shiular_lo_gascon.png" style="height:150px;"/>

## Replication

### Requirements

Skills :

- Wikidata (basic), SPARQL is generated for you
- Lingua Libre recording
- URL editing, for parameters

Parameters (all optional, read from the URL by every tab):

| Parameter | Default | Meaning |
| --- | --- | --- |
| `languageQid` | `Q117707514` | Wikidata Qid of your Lingua Libre language (whistled Occitan from Aas). Audios are selected on the Commons prefix `LL-<languageQid>` |
| `iso2local` | `oc` | Label language of the place names, the local language |
| `iso2macro` | `fr` | Fallback label language, the larger language |
| `lat`, `lon`, `zoom` | `43.9`, `-0.3`, `9` | Map view. If none is given, the map fits the main cluster of points (the 5% farthest outliers are ignored) |
| `search` | empty | Initial text of the List tab filter |

### Recording toponyms

0. Wikidata items with a label in your language are required: **only places already named in your language show up**. Add missing labels on Wikidata first.

1. Open the **Query** tab.
2. Pick the language to record, optionally a larger language, and the administrative area. Choose the result:
   - _Names only_: `?id ?label`, what the recording wizard needs.
   - _With coordinates and population_: for a map or dataviz.
3. Check the generated SPARQL, then click **Copy for the Recording Studio** (or **Continue on query.wikidata.org** to refine it).
4. Open the [Lingua Libre Recording Studio](https://lingualibre.org/wiki/Special:RecordWizard) > step 4: click "External tools" > paste the address.
5. Record these labels, publish them to Wikimedia Commons.

Within a week or two, these toponyms recordings will be added to their Wikidata concepts.

### Hack the map

1. Ensure you recorded your toponyms via Lingua Libre. (Check your audios [in Wikimedia Commons LinguaLibre's categories](https://commons.wikimedia.org/wiki/Category:Lingua_Libre_pronunciation))
2. Wait 2~3 weeks so the audios spread on wikidata items
3. Open `/names-of-the-land?lat=43.2&lon=-0.3&zoom=9&iso2local=oc&iso2macro=fr&languageQid=Q117707514`
4. Update the parameters to fit your case

The Map and List tabs query Wikidata live: items with a pronunciation audio (P443) from the given Lingua Libre language, with coordinates (P625) and an optional image (P18).

## Licence

- (c) 2024 Hugo Lopez
- CC-BY-SA-4.0 for contents
- `/doc/*` contains copyrighted materials
