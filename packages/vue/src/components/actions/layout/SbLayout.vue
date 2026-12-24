<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { arrangement } from '../../../theme/layout'
export interface SbLayoutProps {
  readonly class?: HTMLAttributes['class']
  readonly layout?: 'container' | 'stack' | 'cluster' | 'grid'
}
const props = defineProps<SbLayoutProps>()
</script>
<template>
  <div :class="cn(arrangement({ layout }), props.class)"><slot /></div>
</template>
