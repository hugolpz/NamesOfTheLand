<template>
  <div id="names-list">
    <input id="names-list-filter" v-model="query" type="search" class="field mb-4 max-w-md" placeholder="Filter the list (e.g. a name)" aria-label="Filter toponyms" />
    <div v-if="loading" id="names-list-loading" class="alert alert-info">Loading toponyms…</div>
    <div v-else-if="error" id="names-list-error" class="alert alert-error">{{ error }}</div>
    <p v-else class="mb-2 text-sm text-secondary">{{ filtered.length }} of {{ toponyms.length }} toponyms</p>
    <ul id="names-list-items" class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      <li v-for="t in filtered" :id="`names-list-${t.qid.toLowerCase()}`" :key="t.qid" class="card p-3">
        <h3 class="mb-2 text-base">{{ t.name }}</h3>
        <ToponymPlayer :src="t.audioUrl" />
      </li>
    </ul>
  </div>
</template>

<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import ToponymPlayer from './components/ToponymPlayer.vue'
import { fetchToponyms, readParams } from './data/toponyms'

const route = useRoute()
const toponyms = ref([])
const loading = ref(true)
const error = ref(null)
const query = ref(route.query.search || '')

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  return q ? toponyms.value.filter((t) => t.name.toLowerCase().includes(q)) : toponyms.value
})

async function load() {
  loading.value = true
  error.value = null
  try {
    toponyms.value = (await fetchToponyms(readParams(route.query))).sort((a, b) => a.name.localeCompare(b.name))
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}

onMounted(load)
watch(() => [route.query.languageQid, route.query.iso2local, route.query.iso2macro], load)
</script>
