// SPARQL generation for the "Query" tab (the entity search itself is shared: src/js/wikidata.js).
import { SETTLEMENT_CLASSES } from '@/data/wikidata-filter'

/**
 * The settlements of an area with a label in the local language.
 * - `simple`: `?id ?label`, what the Lingua Libre recording wizard needs
 * - `rich`: adds the macro-language label, coordinates and population, for dataviz
 */
export function buildToponymsQuery({ local, macro, area, variant = 'simple' }) {
  const rich = variant === 'rich'
  const languages = ['[AUTO_LANGUAGE]', local.code, macro?.code, 'en'].filter(Boolean).join(',')
  const types = SETTLEMENT_CLASSES.map(
    ({ qid, label }) => `    wd:${qid}${' '.repeat(Math.max(1, 14 - qid.length))}# ${label}`,
  ).join('\n')

  return [
    rich ? '#defaultView:Map' : '',
    `#title: Settlements of ${area.label} with a name in ${local.label} (${local.code})`,
    rich
      ? 'SELECT DISTINCT ?id ?label ?labelMacro ?coord ?population'
      : 'SELECT DISTINCT ?id ?label',
    'WHERE {',
    `  SERVICE wikibase:label { bd:serviceParam wikibase:language "${languages}". }`,
    '  VALUES ?settlementTypes {',
    types,
    '  }',
    `  VALUES ?administrativeArea { wd:${area.qid} } # ${area.label}`,
    '  ?id (wdt:P31/(wdt:P279*)) ?settlementTypes ;',
    '    wdt:P131 ?administrativeArea .',
    `  ?id rdfs:label ?label . FILTER(LANG(?label) = "${local.code}")`,
    ...(rich
      ? [
          ...(macro
            ? [
                `  OPTIONAL { ?id rdfs:label ?labelMacro . FILTER(LANG(?labelMacro) = "${macro.code}") }`,
              ]
            : []),
          '  ?id wdt:P625 ?coord . # geo coordinates',
          '  OPTIONAL { ?id wdt:P1082 ?population . }',
        ]
      : []),
    '}',
  ]
    .filter((line) => line !== '')
    .join('\n')
}

/** query.wikidata.org with the query preloaded in its editor. */
export const wikidataQueryUrl = (query) =>
  `https://query.wikidata.org/#${encodeURIComponent(query)}`

/** Same query as a SPARQL endpoint URL: what the Lingua Libre record wizard takes as "external tool". */
export const wikidataEndpointUrl = (query) =>
  `https://query.wikidata.org/sparql?query=${encodeURIComponent(query)}`
