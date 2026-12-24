<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { emptySlots } from '../../../theme/empty'
export interface SbEmptyProps {
  readonly class?: HTMLAttributes['class']
  readonly title: string
  readonly description?: string
}
const props = defineProps<SbEmptyProps>()
</script>
<template>
  <div :class="cn(emptySlots.root, props.class)">
    <strong :class="emptySlots.title">{{ title }}</strong>
    <p v-if="description" :class="emptySlots.description">{{ description }}</p>
    <slot />
  </div>
</template>
