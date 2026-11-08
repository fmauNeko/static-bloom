<script setup lang="ts">
// Server-rendered Lucide icons for the showcase (no hydration). Astro renders Vue SFCs, so icons
// go through this wrapper instead of being used in .astro files directly.
import { HeartPulse, MoonStar, Store, Truck } from '@lucide/vue'

const props = defineProps<{ readonly name: 'brand' | 'courier' | 'clinic' | 'market' }>()
const icons = { brand: MoonStar, courier: Truck, clinic: HeartPulse, market: Store } as const
</script>

<template>
  <component :is="icons[props.name]" aria-hidden="true" />
</template>
