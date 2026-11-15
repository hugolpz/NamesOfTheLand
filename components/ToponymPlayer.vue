<template>
  <audio :src="src" controls preload="none" class="w-full">Your browser does not support the audio element.</audio>
</template>

<script setup>
defineProps({ src: { type: String, required: true } })
</script>
