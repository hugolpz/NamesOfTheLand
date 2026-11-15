import SparkMD5 from 'spark-md5'
import { parseGeoPoint } from '@/js/languages-locations'

// Defaults: whistled Occitan from Aas, Pyrénées-Atlantiques
export const DEFAULTS = {
  languageQid: 'Q117707514',
  iso2local: 'oc',
  iso2macro: 'fr',
  lat: 43.9,
  lon: -0.3,
  zoom: 9,
}

/** Merge route query parameters over the defaults. */
export function readParams(query = {}) {
  const num = (v, d) => (v !== undefined && v !== '' && !Number.isNaN(Number(v)) ? Number(v) : d)
  return {
    languageQid: query.languageQid || DEFAULTS.languageQid,
    iso2local: query.iso2local || DEFAULTS.iso2local,
    iso2macro: query.iso2macro || DEFAULTS.iso2macro,
    lat: num(query.lat, DEFAULTS.lat),
    lon: num(query.lon, DEFAULTS.lon),
    zoom: num(query.zoom, DEFAULTS.zoom),
  }
}

const median = (values) => {
  const sorted = [...values].sort((a, b) => a - b)
  const mid = sorted.length >> 1
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2
}

/**
 * Bounds `[[south, west], [north, east]]` of the main cluster: the points left once the
 * `outlierShare` farthest from the median center are set aside. Null if there is no point.
 */
export function mainClusterBounds(points, outlierShare = 0.05) {
  if (!points.length) return null
  const lat0 = median(points.map((p) => p.lat))
  const lon0 = median(points.map((p) => p.lon))
  const kx = Math.cos((lat0 * Math.PI) / 180) // a degree of longitude is shorter away from the equator
  const distance = (p) => Math.hypot(p.lat - lat0, (p.lon - lon0) * kx)
  const kept = [...points].sort((a, b) => distance(a) - distance(b)).slice(0, Math.ceil(points.length * (1 - outlierShare)))
  const lats = kept.map((p) => p.lat)
  const lons = kept.map((p) => p.lon)
  return [
    [Math.min(...lats), Math.min(...lons)],
    [Math.max(...lats), Math.max(...lons)],
  ]
}

/** Last path segment of a Commons URL, as a Commons file name (underscores, no %-encoding). */
export function pathToFilename(filepath) {
  const last = filepath.split('/').pop()
  return decodeURI(last).replace(/ /g, '_').replace(/%2C/g, ',')
}

/** Direct upload.wikimedia.org URL of a Commons file (or of its transcoded variant, e.g. 'mp3'). */
export function commonsFileUrl(filename, fileFormat = null) {
  const hash = SparkMD5.hash(filename)
  const dir = `${hash[0]}/${hash.slice(0, 2)}`
  const base = 'https://upload.wikimedia.org/wikipedia/commons'
  return fileFormat
    ? `${base}/transcoded/${dir}/${filename}/${filename}.${fileFormat}`
    : `${base}/${dir}/${filename}`
}

function buildQuery({ languageQid, iso2local, iso2macro }) {
  return `
SELECT ?id ?idLabel ?audio ?audioLabel ?coord ?image
WHERE {
  SERVICE wikibase:label { bd:serviceParam wikibase:language "[AUTO_LANGUAGE],${iso2local},${iso2macro},en". }
  ?id wdt:P443 ?audio.
  FILTER(CONTAINS(STR(?audio), "LL-${languageQid}"))
  OPTIONAL { ?id wdt:P18 ?image }
  ?id wdt:P625 ?coord .
}`
}

/** Wikidata items having a pronunciation audio recorded in the given Lingua Libre language. */
export async function fetchToponyms(params) {
  const url = `https://query.wikidata.org/sparql?format=json&query=${encodeURIComponent(buildQuery(params))}`
  const response = await fetch(url)
  if (!response.ok) throw new Error(`Wikidata query failed (${response.status})`)
  const { results } = await response.json()

  const seen = new Set()
  const toponyms = []
  for (const row of results.bindings) {
    const point = parseGeoPoint(row.coord.value)
    const qid = row.id.value.split('/').pop()
    if (!point || seen.has(qid)) continue
    seen.add(qid)
    toponyms.push({
      qid,
      name: row.idLabel.value,
      lon: point.lon,
      lat: point.lat,
      audioUrl: commonsFileUrl(pathToFilename(row.audioLabel.value), 'mp3'),
      image: row.image?.value || '',
    })
  }
  return toponyms
}
