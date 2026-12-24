<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { statSlots } from '../../../theme/stat'
export interface SbStatProps {
  readonly class?: HTMLAttributes['class']
  readonly label: string
  readonly value: string | number
  readonly detail?: string
}
const props = defineProps<SbStatProps>()
</script>
<template>
  <dl :class="cn(statSlots.root, props.class)">
    <dt :class="statSlots.label">{{ label }}</dt>
    <dd :class="statSlots.value">{{ value }}</dd>
    <dd v-if="detail" :class="statSlots.detail">{{ detail }}</dd>
  </dl>
</template>
