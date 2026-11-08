<script setup lang="ts">
import { ref } from 'vue'
import { SbButton, SbButtonGroup, SbProvider } from '@static-bloom/vue'
const accepted = ref(false)
</script>

<template>
  <SbProvider>
    <div class="flex flex-wrap items-center gap-4">
      <SbButton @click="accepted = !accepted">Accept job</SbButton>
      <SbButtonGroup label="Route actions">
        <SbButton variant="outline">Preview</SbButton>
        <SbButton variant="outline" disabled>Archive</SbButton>
      </SbButtonGroup>
      <span role="status" class="text-sm text-fg-muted">{{
        accepted ? 'Job accepted' : 'No active job'
      }}</span>
    </div>
  </SbProvider>
</template>
