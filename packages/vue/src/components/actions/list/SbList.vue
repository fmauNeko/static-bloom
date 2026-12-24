<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { listSlots } from '../../../theme/list'
export interface SbListProps {
  readonly class?: HTMLAttributes['class']
  readonly ordered?: boolean
  readonly items?: readonly string[]
}
const props = defineProps<SbListProps>()
</script>
<template>
  <component
    :is="ordered ? 'ol' : 'ul'"
    :class="cn(listSlots.root, ordered ? listSlots.ordered : listSlots.unordered, props.class)"
  >
    <slot
      ><li v-for="(item, index) in items" :key="index">{{ item }}</li></slot
    >
  </component>
</template>
