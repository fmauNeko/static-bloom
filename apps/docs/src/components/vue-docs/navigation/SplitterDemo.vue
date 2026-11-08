<script setup lang="ts">
import {
  SbProvider,
  SbSplitterGroup,
  SbSplitterPanel,
  SbSplitterResizeHandle,
} from '@static-bloom/vue'
</script>

<template>
  <SbProvider>
    <div class="h-48 w-full rounded-md border border-line">
      <SbSplitterGroup direction="horizontal">
        <SbSplitterPanel :default-size="35" :min-size="20" class="bg-canvas-subtle p-4"
          >District intel</SbSplitterPanel
        >
        <SbSplitterResizeHandle label="Resize intel and map" />
        <SbSplitterPanel :default-size="65" :min-size="20" class="p-4">
          Route planning. Focus the grip and use the arrow keys to resize.
        </SbSplitterPanel>
      </SbSplitterGroup>
    </div>
  </SbProvider>
</template>
