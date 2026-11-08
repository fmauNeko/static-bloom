<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { SpinnerVariants } from '../../../theme/spinner'

export interface SbSpinnerProps {
  readonly class?: HTMLAttributes['class']
  readonly size?: SpinnerVariants['size']
  readonly intent?: SpinnerVariants['intent']
  /** Accessible label announced through the status role. */
  readonly label?: string
  /** Purely visual (aria-hidden, no status role); use inside controls that carry their own state. */
  readonly decorative?: boolean
}
</script>

<script setup lang="ts">
import { cn } from '../../../utils'
import { computed } from 'vue'
import { spinner } from '../../../theme/spinner'

const props = withDefaults(defineProps<SbSpinnerProps>(), { label: 'Loading' })
const classes = computed(() => cn(spinner({ size: props.size, intent: props.intent }), props.class))
</script>

<template>
  <span v-if="decorative" :class="classes" aria-hidden="true" />
  <span v-else :class="classes" role="status"
    ><span class="sr-only">{{ label }}</span></span
  >
</template>
