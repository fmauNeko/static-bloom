<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { PrimitiveProps } from 'reka-ui'
import type { BadgeVariants } from '../../../theme/badge'

export interface SbBadgeProps extends PrimitiveProps {
  readonly class?: HTMLAttributes['class']
  readonly variant?: BadgeVariants['variant']
  /** Semantic colour; ignored when `accent` is set. */
  readonly intent?: BadgeVariants['intent']
  /** One of the 12 palette accents. */
  readonly accent?: BadgeVariants['accent']
  readonly size?: BadgeVariants['size']
  readonly dot?: boolean
}
</script>

<script setup lang="ts">
import { cn } from '../../../utils'
import { computed } from 'vue'
import { Primitive } from 'reka-ui'
import { badge } from '../../../theme/badge'

const props = withDefaults(defineProps<SbBadgeProps>(), { as: 'span' })
const classes = computed(() =>
  cn(
    badge({
      variant: props.variant,
      intent: props.accent ? undefined : (props.intent ?? 'primary'),
      accent: props.accent,
      size: props.size,
      dot: props.dot,
    }),
    props.class,
  ),
)
</script>

<template>
  <Primitive :as="as" :as-child="asChild" :class="classes"><slot /></Primitive>
</template>
