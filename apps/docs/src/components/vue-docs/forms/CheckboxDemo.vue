<script setup lang="ts">
import { SbCheckbox, SbCheckboxGroup, SbProvider } from '@static-bloom/vue'
</script>

<template>
  <SbProvider>
    <SbCheckboxGroup :default-value="['radio']" aria-label="Starting equipment">
      <label class="inline-flex min-h-8 items-center gap-3 text-sm"
        ><SbCheckbox value="radio" aria-label="Radio" />Radio</label
      >
      <label class="inline-flex min-h-8 items-center gap-3 text-sm"
        ><SbCheckbox value="toolkit" aria-label="Toolkit" />Toolkit</label
      >
    </SbCheckboxGroup>
  </SbProvider>
</template>
