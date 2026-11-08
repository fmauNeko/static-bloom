<script setup lang="ts">
import { ref } from 'vue'
import { SbProvider, SbRating } from '@static-bloom/vue'
const rating = ref(3)
</script>

<template>
  <SbProvider>
    <div class="flex flex-wrap items-center gap-4">
      <SbRating v-model="rating" label="Rate this route" />
      <span class="text-sm text-fg-muted">{{ rating }} of 5</span>
    </div>
  </SbProvider>
</template>
