<template>
  <div id="names-map">
    <div v-if="error" id="names-map-error" class="alert alert-error">{{ error }}</div>
    <div v-else-if="loading" id="names-map-loading" class="alert alert-info">Loading toponyms…</div>
    <div id="names-map-canvas" class="relative">
      <div ref="mapEl" class="names-map" role="application" aria-label="Map of toponyms"></div>
      <aside
        v-if="selected"
        id="names-map-selected"
        class="card absolute bottom-4 left-4 z-[1000] w-72 max-w-[calc(100%-2rem)] p-4"
      >
        <div class="mb-2 flex items-start justify-between gap-2">
          <h2 class="text-lg">{{ selected.name }}</h2>
          <button class="btn btn-sm btn-icon" aria-label="Close" @click="selected = null">×</button>
        </div>
        <ToponymPlayer :key="selected.qid" :src="selected.audioUrl" />
      </aside>
    </div>

    <section id="names-map-about" class="mt-8 grid gap-8 lg:grid-cols-2">
      <div>
        <h2 class="mb-2">Toponyms in whistled Occitan</h2>
        <p class="prose mb-6">
          This map lets you hear place names in whistled Occitan, as they once echoed through the
          valleys between speakers. By giving a voice back to an ancient practice that disappeared
          in the 1980s, it highlights the intangible cultural heritage of the territory. What makes
          it special? All the data is freely licensed! Five free, collaborative projects
          (OpenStreetMap, Lingua Libre, Wikipedia, Wikidata, Commons), built by thousands of
          volunteers, make this map possible. We also contributed to them while designing it. Now
          it's your turn to take part!
        </p>
      </div>

      <div>
        <h2 class="mb-2">Communications</h2>
        <ul id="names-map-communications" class="prose mb-4 grid gap-3">
          <li v-for="c in communications" :key="c.title">
            {{ c.authors }}. <em>{{ c.title }}</em
            >. {{ c.venue }}.
            <template v-for="(link, i) in c.links" :key="link.url">
              <a :href="link.url" target="_blank" rel="noopener">{{ link.label }}</a
              ><template v-if="i < c.links.length - 1"> · </template>
            </template>
          </li>
        </ul>

        <h3 class="mb-2 text-base">In the press</h3>
        <ul id="names-map-press" class="prose grid gap-2">
          <li v-for="m in press" :key="m.url">
            <a :href="m.url" target="_blank" rel="noopener">{{ m.title }}</a>
          </li>
        </ul>
      </div>
    </section>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import ToponymPlayer from './components/ToponymPlayer.vue'
import { fetchToponyms, mainClusterBounds, readParams } from './data/toponyms'

const communications = [
  {
    authors: 'Hugo Pierre Lopez, Delphine Montagne',
    title: "Adiu ! Quand l'union des communs fait la force du patrimoine immatériel",
    venue: 'State of the Map France 2024, OpenStreetMap France, Lyon, June 2024',
    links: [
      { label: 'HAL hal-04628915', url: 'https://hal.science/hal-04628915' },
      { label: 'Programme', url: 'https://pretalx.com/sotm-fr-2024/talk/CL7UFN/' },
    ],
  },
]

const press = [
  {
    title: 'Siffler le gascon, histoire d’une renaissance (Ville d’Anglet)',
    url: 'https://www.anglet.fr/sorties/agendas/detail-dun-agenda/actualites/siffler-le-gascon-histoire-dune-renaissance/',
  },
  {
    title: 'Shiular lo gascon (Ville d’Anglet, Calaméo)',
    url: 'https://www.calameo.com/villeanglet/read/0002051056b581caa133c',
  },
]

const route = useRoute()
const mapEl = ref(null)
const loading = ref(true)
const error = ref(null)
const selected = ref(null)
let map = null
let markers = null

const markerIcon = L.divIcon({
  className: 'names-marker',
  html: '<svg width="12" height="12"><circle cx="6" cy="6" r="5.5" fill="#80008088" stroke="#400080" /></svg>',
  iconSize: [12, 12],
  iconAnchor: [6, 6],
})

function initMap({ lat, lon, zoom }) {
  map = L.map(mapEl.value).setView([lat, lon], zoom)
  const relief = L.tileLayer('https://tile.osm.ch/switzerland/{z}/{x}/{y}.png', {
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 18,
  }).addTo(map)
  const satellite = L.tileLayer(
    'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    {
      attribution: 'Tiles &copy; Esri',
      maxZoom: 18,
    },
  )
  L.control.layers({ Relief: relief, Satellite: satellite }).addTo(map)
  L.control.scale({ position: 'topright', imperial: false }).addTo(map)
  markers = L.layerGroup().addTo(map)
}

async function load() {
  const params = readParams(route.query)
  loading.value = true
  error.value = null
  selected.value = null
  try {
    if (!map) initMap(params)
    else map.setView([params.lat, params.lon], params.zoom)
    markers.clearLayers()
    const toponyms = await fetchToponyms(params)
    // Frame the main cluster, unless the URL sets the view explicitly
    const explicitView = ['lat', 'lon', 'zoom'].some((k) => route.query[k] !== undefined)
    const bounds = explicitView ? null : mainClusterBounds(toponyms)
    if (bounds) map.fitBounds(bounds, { padding: [24, 24] })
    for (const t of toponyms) {
      L.marker([t.lat, t.lon], { icon: markerIcon, title: t.name })
        .on('click', () => (selected.value = t))
        .addTo(markers)
    }
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}

onMounted(load)
watch(() => route.query, load)
onBeforeUnmount(() => map?.remove())
</script>

<style scoped>
.names-map {
  height: 70vh;
  min-height: 420px;
  z-index: 0;
}
</style>
