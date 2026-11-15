<template>
  <div id="names" class="page">
    <h1 class="mb-2">Names of the Land</h1>
    <p class="prose mb-4 text-secondary">
      Toponyms of regional and endangered languages, pronounced by their speakers, on the territories they belong to.
    </p>
    <nav id="names-nav" class="mb-4 flex gap-2" aria-label="Names of the Land sections">
      <router-link v-for="tab in tabs" :key="tab.name" :to="{ name: tab.name, query: $route.query }" class="btn btn-sm" exact-active-class="btn-primary">
        {{ tab.meta.label }}
      </router-link>
    </nav>
    <router-view />
  </div>
</template>

<script setup>
import { namesOfTheLandRoutes as tabs } from './routes.js'
</script>
