<script setup lang="ts">
import { ref } from 'vue'
import { SbLayout, SbProvider, SbToggleGroup, SbToggleGroupItem } from '@static-bloom/vue'
const layout = ref<'stack' | 'cluster' | 'grid'>('cluster')
function choose(value: unknown) {
  if (value === 'stack' || value === 'cluster' || value === 'grid') layout.value = value
}
</script>

<template>
  <SbProvider>
    <div class="flex w-full flex-col gap-4">
      <SbToggleGroup
        :model-value="layout"
        type="single"
        size="sm"
        variant="outline"
        aria-label="Arrangement"
        @update:model-value="choose"
      >
        <SbToggleGroupItem value="stack">Stack</SbToggleGroupItem>
        <SbToggleGroupItem value="cluster">Cluster</SbToggleGroupItem>
        <SbToggleGroupItem value="grid">Grid</SbToggleGroupItem>
      </SbToggleGroup>
      <SbLayout :layout="layout" data-demo-result>
        <div
          v-for="name in ['north-1', 'south-2', 'east-1']"
          :key="name"
          class="rounded-md border border-line bg-panel px-3 py-2 font-mono text-sm"
        >
          {{ name }}
        </div>
      </SbLayout>
    </div>
  </SbProvider>
</template>
