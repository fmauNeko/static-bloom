<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { PrimitiveProps } from 'reka-ui'

export interface SbCardContentProps extends PrimitiveProps {
  readonly class?: HTMLAttributes['class']
}
</script>

<script setup lang="ts">
import { cn } from '../../../utils'
import { computed } from 'vue'
import { Primitive } from 'reka-ui'
import { card } from '../../../theme/card'

const props = withDefaults(defineProps<SbCardContentProps>(), { as: 'div' })
const classes = computed(() => cn(card().content(), props.class))
</script>

<template>
  <Primitive :as="as" :as-child="asChild" :class="classes" data-slot="card-content"
    ><slot
  /></Primitive>
</template>
