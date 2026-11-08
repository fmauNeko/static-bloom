<script setup lang="ts">
/*
 * Island: the foundation's SbFlavorSelect inside SbProvider, plus the state useFlavor() reports.
 * On these pages window.staticBloom (Starlight's ThemeProvider override or FlavorScript) owns
 * <html>; useFlavor delegates to it and mirrors its change events, so this island and the
 * header select always agree.
 */
import { SbFlavorSelect, SbProvider, useFlavor } from '@static-bloom/vue'

const props = withDefaults(
  defineProps<{
    readonly showLabels?: boolean
    readonly size?: 'sm' | 'md'
    readonly status?: boolean
    readonly label?: string
  }>(),
  { showLabels: true, size: 'md', status: true, label: 'Flavor' },
)

const { flavor, resolvedFlavor, isDark } = useFlavor()
</script>

<template>
  <SbProvider>
    <div class="flex flex-wrap items-center gap-x-5 gap-y-3">
      <SbFlavorSelect
        class="max-w-full flex-wrap"
        :show-labels="props.showLabels"
        :size="props.size"
        :label="props.label"
      />
      <p
        v-if="props.status"
        class="m-0 font-mono text-xs text-fg-muted"
        aria-live="polite"
        data-flavor-status
      >
        <span class="text-fg-subtle">preference</span> {{ flavor }}
        <span class="text-fg-subtle">· resolved</span> {{ resolvedFlavor }}
        <span class="text-fg-subtle">· theme</span> {{ isDark ? 'dark' : 'light' }}
      </p>
    </div>
  </SbProvider>
</template>
