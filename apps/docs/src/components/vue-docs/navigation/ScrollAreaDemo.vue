<script setup lang="ts">
import {
  SbProvider,
  SbScrollArea,
  SbScrollAreaScrollbar,
  SbScrollAreaThumb,
  SbScrollAreaViewport,
} from '@static-bloom/vue'

const dispatches = Array.from({ length: 20 }, (_, index) => ({
  id: index + 1,
  text: ['Courier run', 'Vehicle recovery', 'Escort', 'Data pickup'][index % 4],
}))
</script>

<template>
  <SbProvider>
    <SbScrollArea
      type="always"
      class="h-48 w-full max-w-md rounded-md border border-line bg-canvas-subtle"
    >
      <SbScrollAreaViewport role="region" aria-label="Dispatch feed">
        <ul class="m-0 list-none divide-y divide-line p-0">
          <li v-for="item in dispatches" :key="item.id" class="px-4 py-2 text-sm text-fg-muted">
            <span class="me-3 tabular-nums text-fg-subtle">{{
              String(item.id).padStart(2, '0')
            }}</span
            >{{ item.text }}
          </li>
        </ul>
      </SbScrollAreaViewport>
      <SbScrollAreaScrollbar>
        <SbScrollAreaThumb />
      </SbScrollAreaScrollbar>
    </SbScrollArea>
  </SbProvider>
</template>
