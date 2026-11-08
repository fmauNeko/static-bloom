<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { PrimitiveProps } from 'reka-ui'
import type { CardVariants } from '../../../theme/card'

export interface SbCardProps extends PrimitiveProps {
  readonly class?: HTMLAttributes['class']
  readonly variant?: CardVariants['variant']
  readonly selected?: boolean
}
</script>

<script setup lang="ts">
import { cn } from '../../../utils'
import { computed } from 'vue'
import { Primitive } from 'reka-ui'
import { card } from '../../../theme/card'

const props = withDefaults(defineProps<SbCardProps>(), { as: 'div' })
const classes = computed(() =>
  cn(card({ variant: props.variant, selected: props.selected }).root(), props.class),
)
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    :class="classes"
    :data-selected="selected ? '' : undefined"
    data-slot="card"
    ><slot
  /></Primitive>
</template>
