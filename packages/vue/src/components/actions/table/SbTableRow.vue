<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { PrimitiveProps } from 'reka-ui'

export interface SbTableRowProps extends PrimitiveProps {
  readonly class?: HTMLAttributes['class']
  readonly selected?: boolean
}
</script>

<script setup lang="ts">
import { computed, inject } from 'vue'
import { Primitive } from 'reka-ui'
import { table } from '../../../theme/table'
import { cn } from '../../../utils'
import { TABLE_UI } from './context'

const props = withDefaults(defineProps<SbTableRowProps>(), { as: 'tr' })
const ui = inject(
  TABLE_UI,
  computed(() => table()),
)
const classes = computed(() => cn(ui.value.row(), props.class))
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    :class="classes"
    :data-selected="selected ? '' : undefined"
    :aria-selected="selected ? true : undefined"
    data-slot="table-row"
    ><slot
  /></Primitive>
</template>
