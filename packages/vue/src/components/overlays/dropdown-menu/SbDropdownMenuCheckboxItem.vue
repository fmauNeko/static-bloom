<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { Check, Minus } from '@lucide/vue'
import {
  DropdownMenuCheckboxItem,
  DropdownMenuItemIndicator,
  useForwardPropsEmits,
  type DropdownMenuCheckboxItemEmits,
  type DropdownMenuCheckboxItemProps,
} from 'reka-ui'
import { menu } from '../../../theme/menu'
import { cn } from '../../../utils'

/** Toggle item with `v-model` (`true | false | 'indeterminate'`); the check sits in the inset gutter. */
export interface SbDropdownMenuCheckboxItemProps extends DropdownMenuCheckboxItemProps {
  class?: HTMLAttributes['class']
}

const props = defineProps<SbDropdownMenuCheckboxItemProps>()
const emits = defineEmits<DropdownMenuCheckboxItemEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emits)
const ui = menu({ inset: true })
</script>

<template>
  <DropdownMenuCheckboxItem
    v-slot="slotProps"
    v-bind="forwarded"
    :class="cn(ui.item(), props.class)"
  >
    <span :class="ui.indicator()">
      <DropdownMenuItemIndicator>
        <Minus v-if="slotProps.modelValue === 'indeterminate'" aria-hidden="true" />
        <Check v-else aria-hidden="true" />
      </DropdownMenuItemIndicator>
    </span>
    <slot v-bind="slotProps" />
  </DropdownMenuCheckboxItem>
</template>
