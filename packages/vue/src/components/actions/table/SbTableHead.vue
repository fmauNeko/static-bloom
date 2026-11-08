<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { PrimitiveProps } from 'reka-ui'

export interface SbTableHeadProps extends PrimitiveProps {
  readonly class?: HTMLAttributes['class']
  /** Sort direction of the column; sets `aria-sort` and shows the direction icon. */
  readonly sort?: 'ascending' | 'descending' | 'none'
}
</script>

<script setup lang="ts">
import { computed, inject } from 'vue'
import { ArrowDown, ArrowUp, ChevronsUpDown } from '@lucide/vue'
import { Primitive } from 'reka-ui'
import { table } from '../../../theme/table'
import { cn } from '../../../utils'
import { TABLE_UI } from './context'

const props = withDefaults(defineProps<SbTableHeadProps>(), { as: 'th' })
const ui = inject(
  TABLE_UI,
  computed(() => table()),
)
const classes = computed(() => cn(ui.value.head(), props.class))
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    scope="col"
    :aria-sort="sort"
    :class="classes"
    data-slot="table-head"
  >
    <span v-if="sort" class="inline-flex items-center gap-1.5">
      <slot />
      <ArrowUp v-if="sort === 'ascending'" class="size-3.5" aria-hidden="true" />
      <ArrowDown v-else-if="sort === 'descending'" class="size-3.5" aria-hidden="true" />
      <ChevronsUpDown v-else class="size-3.5 opacity-60" aria-hidden="true" />
    </span>
    <slot v-else />
  </Primitive>
</template>
