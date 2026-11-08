<script setup lang="ts">
import { SbButton, SbProvider, useFlavor } from '@static-bloom/vue'

const { flavor, resolvedFlavor, isDark, flavors, setFlavor } = useFlavor()
</script>

<template>
  <SbProvider>
    <div class="grid gap-3">
      <div class="flex flex-wrap gap-2" role="group" aria-label="Flavor">
        <SbButton
          size="sm"
          :variant="flavor === 'auto' ? 'solid' : 'outline'"
          :aria-pressed="flavor === 'auto'"
          @click="setFlavor('auto')"
        >
          Auto
        </SbButton>
        <SbButton
          v-for="item in flavors"
          :key="item.id"
          size="sm"
          :variant="flavor === item.id ? 'solid' : 'outline'"
          :aria-pressed="flavor === item.id"
          @click="setFlavor(item.id)"
        >
          {{ item.label }}
        </SbButton>
      </div>
      <output class="text-sm text-fg-muted">
        flavor: {{ flavor }} · resolvedFlavor: {{ resolvedFlavor }} · isDark: {{ isDark }}
      </output>
    </div>
  </SbProvider>
</template>
