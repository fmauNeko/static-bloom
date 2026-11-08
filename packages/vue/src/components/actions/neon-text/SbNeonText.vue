<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { PrimitiveProps } from 'reka-ui'
import type { NeonTextVariants } from '../../../theme/neon-text'

export interface SbNeonTextProps extends PrimitiveProps {
  readonly class?: HTMLAttributes['class']
  readonly intent?: NeonTextVariants['intent']
  readonly glow?: NeonTextVariants['glow']
  /** Plasma to ultraviolet bloom gradient fill. */
  readonly gradient?: boolean
  /** Neon tube flicker; disabled under reduced motion. */
  readonly flicker?: boolean
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { Primitive } from 'reka-ui'
import { neonText } from '../../../theme/neon-text'
import { cn } from '../../../utils'

const props = withDefaults(defineProps<SbNeonTextProps>(), { as: 'span' })
const classes = computed(() =>
  cn(
    neonText({
      intent: props.gradient ? undefined : props.intent,
      glow: props.glow,
      gradient: props.gradient,
      flicker: props.flicker,
    }),
    props.class,
  ),
)
</script>

<template>
  <Primitive :as="as" :as-child="asChild" :class="classes"><slot /></Primitive>
</template>
