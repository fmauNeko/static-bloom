<script setup lang="ts">
import { ref } from 'vue'
import { SbProvider, SbToggle, SbToggleGroup, SbToggleGroupItem } from '@static-bloom/vue'
const muted = ref(false)
const view = ref('map')
</script>

<template>
  <SbProvider>
    <div class="flex flex-wrap gap-4">
      <SbToggle v-model="muted" aria-label="Mute radio">Mute radio</SbToggle>
      <SbToggleGroup v-model="view" type="single" variant="outline" aria-label="Route view">
        <SbToggleGroupItem value="map">Map</SbToggleGroupItem>
        <SbToggleGroupItem value="list">List</SbToggleGroupItem>
      </SbToggleGroup>
    </div>
  </SbProvider>
</template>
