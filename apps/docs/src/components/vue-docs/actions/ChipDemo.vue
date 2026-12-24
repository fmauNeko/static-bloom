<script setup lang="ts">
import { ref } from 'vue'
import { SbButton, SbChip, SbProvider } from '@static-bloom/vue'
const initial = ['eu-west', 'us-east', 'ap-south']
const regions = ref([...initial])
</script>

<template>
  <SbProvider>
    <div class="flex flex-wrap items-center gap-2">
      <SbChip
        v-for="region in regions"
        :key="region"
        intent="primary"
        :remove-label="`Remove ${region}`"
        @remove="regions = regions.filter((item) => item !== region)"
        >{{ region }}</SbChip
      >
      <SbChip intent="neutral" variant="outline" remove-label="Remove pinned" disabled
        >pinned</SbChip
      >
      <SbButton
        v-if="regions.length < initial.length"
        size="xs"
        variant="ghost"
        intent="neutral"
        @click="regions = [...initial]"
        >Reset</SbButton
      >
      <span class="text-sm text-fg-muted" aria-live="polite" data-demo-result
        >{{ regions.length }} regions selected</span
      >
    </div>
  </SbProvider>
</template>
