<script setup lang="ts">
import { ref } from 'vue'
import { SbColorField, SbColorSwatch, SbProvider, type SbColorFieldProps } from '@static-bloom/vue'

const trim = ref<SbColorFieldProps['modelValue']>('#66e6ba')
</script>

<template>
  <SbProvider>
    <div class="grid w-full max-w-xs gap-4">
      <label class="grid gap-2 text-sm text-fg-muted">
        Trim color
        <div class="flex items-center gap-3">
          <SbColorSwatch :color="trim" label="Trim color" />
          <SbColorField v-model="trim" label="Trim color" />
        </div>
      </label>
      <label class="grid gap-2 text-sm text-fg-muted">
        Trim hue
        <SbColorField v-model="trim" channel="hue" size="sm" label="Trim hue" />
      </label>
    </div>
  </SbProvider>
</template>
