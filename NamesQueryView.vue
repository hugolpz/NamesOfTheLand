<template>
  <div id="names-query" class="max-w-3xl">
    <h2 class="mb-2">Build the list of names to record</h2>
    <ol id="names-query-steps" class="prose mb-6 list-decimal pl-6">
      <li>
        Choose your <strong>language(s)</strong> and the <strong>area</strong> whose places you want
        to record.
      </li>
      <li>
        Check the generated SPARQL. If it looks good, click <em>Copy for the Recording Studio</em>.
      </li>
      <li>
        In
        <a href="https://lingualibre.org/wiki/Special:RecordWizard" target="_blank" rel="noopener"
          >Recording Studio</a
        >, step 4, click <em>External tools</em> and paste that address.
      </li>
      <li>
        Record the labels and publish them to Wikimedia Commons. Within a week or two the audios are
        linked to their Wikidata items, and appear on the map.
      </li>
    </ol>

    <div id="names-query-note" class="alert alert-warning mb-6" role="note">
      <strong>Only places already named in your language show up.</strong> The query returns the
      Wikidata items that have a <em>label in your language</em>. If the result is empty or short,
      add those labels on Wikidata first.
    </div>

    <form id="names-query-form" class="mb-6 grid gap-4 sm:grid-cols-2" @submit.prevent>
      <EntitySearch
        id="names-query-form-language"
        v-model="local"
        label="Language to record"
        filter="language"
        with-code
        placeholder="e.g. Occitan"
      />
      <EntitySearch
        id="names-query-form-macro-language"
        v-model="macro"
        label="Larger language (optional)"
        filter="language"
        with-code
        placeholder="e.g. French"
      />
      <EntitySearch
        id="names-query-form-area"
        v-model="area"
        label="Administrative area"
        filter="location"
        placeholder="e.g. Pyrénées-Atlantiques"
        class="sm:col-span-2"
      />
      <fieldset class="sm:col-span-2">
        <legend class="mb-1 text-sm font-semibold">Result</legend>
        <label v-for="v in variants" :key="v.value" class="mr-4 inline-flex items-center gap-2">
          <input :id="`names-query-form-variant-${v.value}`" v-model="variant" type="radio" name="variant" :value="v.value" /> {{ v.label }}
        </label>
      </fieldset>
    </form>

    <p class="mb-2 text-sm text-secondary">
      Language codes are ISO 639-1 codes (Wikidata property P218); only languages having one can be
      picked.
    </p>

    <template v-if="query">
      <pre class="card mb-3 overflow-auto p-3 text-sm"><code>{{ query }}</code></pre>
      <div class="flex flex-wrap gap-2">
        <a :href="wikidataQueryUrl(query)" target="_blank" rel="noopener" class="btn"
          >Continue on query.wikidata.org</a
        >
        <a
          href="https://lingualibre.org/app"
          target="_blank"
          type="button"
          class="btn btn-primary"
          @click="copy(wikidataEndpointUrl(query))"
          >{{ copied ? 'Copied' : 'Copy for the Recording Studio' }}</a
        >
      </div>
    </template>
    <p v-else class="text-secondary">Pick a language and an area to generate the query.</p>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import EntitySearch from '@/components/EntitySearch.vue'
import { buildToponymsQuery, wikidataEndpointUrl, wikidataQueryUrl } from './data/queryBuilder'

const variants = [
  { value: 'simple', label: 'Names only (for the recording wizard)' },
  { value: 'rich', label: 'With coordinates and population (for a map)' },
]

const local = ref(null)
const macro = ref(null)
const area = ref(null)
const variant = ref('simple')
const copied = ref(false)

const query = computed(() =>
  local.value && area.value
    ? buildToponymsQuery({
        local: local.value,
        macro: macro.value,
        area: area.value,
        variant: variant.value,
      })
    : '',
)

async function copy(text) {
  try {
    await navigator.clipboard.writeText(text)
    copied.value = true
    setTimeout(() => (copied.value = false), 1500)
  } catch {
    copied.value = false
  }
}
</script>
