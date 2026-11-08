<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { PrimitiveProps } from 'reka-ui'
import type { TableVariants } from '../../../theme/table'

export interface SbTableProps extends PrimitiveProps {
  readonly class?: HTMLAttributes['class']
  readonly striped?: TableVariants['striped']
  readonly hover?: TableVariants['hover']
  readonly compact?: TableVariants['compact']
}
</script>

<script setup lang="ts">
import { computed, provide } from 'vue'
import { Primitive } from 'reka-ui'
import { table } from '../../../theme/table'
import { cn } from '../../../utils'
import { TABLE_UI } from './context'

const props = withDefaults(defineProps<SbTableProps>(), { as: 'table' })
const ui = computed(() =>
  table({ striped: props.striped, hover: props.hover, compact: props.compact }),
)
provide(TABLE_UI, ui)
</script>

<template>
  <div :class="ui.wrapper()" data-slot="table-wrapper">
    <Primitive :as="as" :as-child="asChild" :class="cn(ui.root(), props.class)" data-slot="table"
      ><slot
    /></Primitive>
  </div>
</template>
