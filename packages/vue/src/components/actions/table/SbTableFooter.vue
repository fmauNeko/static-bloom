<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { PrimitiveProps } from 'reka-ui'

export interface SbTableFooterProps extends PrimitiveProps {
  readonly class?: HTMLAttributes['class']
}
</script>

<script setup lang="ts">
import { computed, inject } from 'vue'
import { Primitive } from 'reka-ui'
import { table } from '../../../theme/table'
import { cn } from '../../../utils'
import { TABLE_UI } from './context'

const props = withDefaults(defineProps<SbTableFooterProps>(), { as: 'tfoot' })
const ui = inject(
  TABLE_UI,
  computed(() => table()),
)
const classes = computed(() => cn(ui.value.footer(), props.class))
</script>

<template>
  <Primitive :as="as" :as-child="asChild" :class="classes" data-slot="table-footer"
    ><slot
  /></Primitive>
</template>
