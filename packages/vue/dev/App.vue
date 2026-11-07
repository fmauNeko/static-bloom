<script setup lang="ts">
import { SbProvider } from '../src'
import Actions from './showcase/Actions.vue'
import Forms from './showcase/Forms.vue'
import Selection from './showcase/Selection.vue'
import Datetime from './showcase/Datetime.vue'
import Color from './showcase/Color.vue'
import Overlays from './showcase/Overlays.vue'
import Navigation from './showcase/Navigation.vue'
</script>

<template>
  <SbProvider
    ><main>
      <h1>Static Bloom Vue</h1>
      <Actions /><Forms /><Selection /><Datetime /><Color /><Overlays /><Navigation /></main
  ></SbProvider>
</template>
