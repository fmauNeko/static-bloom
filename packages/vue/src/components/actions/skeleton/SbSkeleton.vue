<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { PrimitiveProps } from 'reka-ui'
import type { SkeletonVariants } from '../../../theme/skeleton'

export interface SbSkeletonProps extends PrimitiveProps {
  readonly class?: HTMLAttributes['class']
  readonly shape?: SkeletonVariants['shape']
  /** Disable the shimmer sweep (it is always off under reduced motion). */
  readonly static?: boolean
}
</script>

<script setup lang="ts">
import { cn } from '../../../utils'
import { computed } from 'vue'
import { Primitive } from 'reka-ui'
import { skeleton } from '../../../theme/skeleton'

const props = withDefaults(defineProps<SbSkeletonProps>(), { as: 'div' })
const classes = computed(() =>
  cn(skeleton({ shape: props.shape, animated: !props.static }), props.class),
)
</script>

<template>
  <Primitive :as="as" :as-child="asChild" :class="classes" aria-hidden="true" data-slot="skeleton"
    ><slot
  /></Primitive>
</template>
