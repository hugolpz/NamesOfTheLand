<template>
  <div id="names-about" class="grid gap-8 lg:grid-cols-2">
    <section id="names-about-projects">
      <h2 class="mb-2">Projects involved</h2>
      <ul class="mb-6 grid gap-3">
        <li v-for="p in projects" :key="p.url" class="card flex items-center gap-4 p-3">
          <img :src="p.logo" alt="" class="h-16 w-16 shrink-0 object-contain" />
          <div>
            <h3 class="text-base">{{ p.title }}</h3>
            <a :href="p.url" target="_blank" rel="noopener">{{ p.label }}</a>
          </div>
        </li>
      </ul>
    </section>

    <section id="names-about-team">
      <h2 class="mb-2">Behind the project</h2>
      <ul class="prose grid gap-3">
        <li>
          Philippe Biu teaches whistled Occitan and chairs the association “Lo siular d'Aas”, which
          aims to revive this practice in its territory.
        </li>
        <li>
          Hugo Lopez is a web developer and Wikimedian in residence at URFIST Occitanie, Université
          de Toulouse. Of Gascon origin, he has been involved in Lingua Libre for 10 years,
          supporting minority languages.
        </li>
        <li>
          Delphine Montagne is a cartographer at the Université de Pau. She contributes to the
          OpenStreetMap and Wikipedia projects.
        </li>
      </ul>
    </section>
  </div>
</template>

<script setup>
const COMMONS = 'https://upload.wikimedia.org/wikipedia/commons'
const projects = [
  {
    title: 'Lend your voice: Lingua Libre',
    label: 'lingualibre.org',
    url: 'https://lingualibre.org',
    logo: `${COMMONS}/1/13/Lingualibre-logo-square.png`,
  },
  {
    title: 'Map your surroundings: OpenStreetMap',
    label: 'openstreetmap.org',
    url: 'https://openstreetmap.org',
    logo: `${COMMONS}/b/b0/Openstreetmap_logo.svg`,
  },
  {
    title: 'Share your educational files: Wikimedia Commons',
    label: 'commons.wikimedia.org',
    url: 'https://commons.wikimedia.org',
    logo: `${COMMONS}/4/41/Commons-logo-en.svg`,
  },
  {
    title: 'Share your knowledge: Wikipedia',
    label: 'fr.wikipedia.org',
    url: 'https://fr.wikipedia.org',
    logo: `${COMMONS}/d/d1/Wikipedia-logo-v2-fr.svg`,
  },
  {
    title: 'Tinker with the code: GitHub',
    label: 'github.com/hugolpz/NamesOfTheLand',
    url: 'https://github.com/hugolpz/NamesOfTheLand/issues',
    logo: `${COMMONS}/a/ae/Github-desktop-logo-symbol.svg`,
  },
]
</script>
