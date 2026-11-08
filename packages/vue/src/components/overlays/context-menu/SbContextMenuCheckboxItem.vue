<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { Check, Minus } from '@lucide/vue'
import {
  ContextMenuCheckboxItem,
  ContextMenuItemIndicator,
  useForwardPropsEmits,
  type ContextMenuCheckboxItemEmits,
  type ContextMenuCheckboxItemProps,
} from 'reka-ui'
import { menu } from '../../../theme/menu'
import { cn } from '../../../utils'

/** Toggle item with `v-model` (`true | false | 'indeterminate'`); the check sits in the inset gutter. */
export interface SbContextMenuCheckboxItemProps extends ContextMenuCheckboxItemProps {
  class?: HTMLAttributes['class']
}

const props = defineProps<SbContextMenuCheckboxItemProps>()
const emits = defineEmits<ContextMenuCheckboxItemEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emits)
const ui = menu({ inset: true })
</script>

<template>
  <ContextMenuCheckboxItem
    v-slot="slotProps"
    v-bind="forwarded"
    :class="cn(ui.item(), props.class)"
  >
    <span :class="ui.indicator()">
      <ContextMenuItemIndicator>
        <Minus v-if="slotProps.modelValue === 'indeterminate'" aria-hidden="true" />
        <Check v-else aria-hidden="true" />
      </ContextMenuItemIndicator>
    </span>
    <slot v-bind="slotProps" />
  </ContextMenuCheckboxItem>
</template>
