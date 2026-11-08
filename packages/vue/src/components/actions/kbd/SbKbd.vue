<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { KbdVariants } from '../../../theme/kbd'

export interface SbKbdProps {
  readonly class?: HTMLAttributes['class']
  readonly size?: KbdVariants['size']
  /** Primary ink + bloom for a bound / active key. */
  readonly highlight?: boolean
}
</script>

<script setup lang="ts">
import { cn } from '../../../utils'
import { computed } from 'vue'
import { kbd } from '../../../theme/kbd'

const props = defineProps<SbKbdProps>()
const classes = computed(() =>
  cn(kbd({ size: props.size, highlight: props.highlight }), props.class),
)
</script>

<template>
  <kbd :class="classes"><slot /></kbd>
</template>
