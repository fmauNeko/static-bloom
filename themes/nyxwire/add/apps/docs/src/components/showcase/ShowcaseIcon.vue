<script setup lang="ts">
// Server-rendered Lucide icons for the showcase (no hydration). Astro renders Vue SFCs, so icons
// go through this wrapper instead of being used in .astro files directly.
import { Route, ScanSearch, Unplug, Waypoints } from '@lucide/vue'

const props = defineProps<{ readonly name: 'brand' | 'declare' | 'drain' | 'trace' }>()
const icons = { brand: Waypoints, declare: Route, drain: Unplug, trace: ScanSearch } as const
</script>

<template>
  <component :is="icons[props.name]" aria-hidden="true" />
</template>
