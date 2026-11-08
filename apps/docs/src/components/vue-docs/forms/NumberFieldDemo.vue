<script setup lang="ts">
import { SbNumberField, SbProvider } from '@static-bloom/vue'
</script>

<template>
  <SbProvider>
    <div class="w-full max-w-xs">
      <SbNumberField label="Crew capacity" :default-value="3" :min="1" :max="8" />
    </div>
  </SbProvider>
</template>
