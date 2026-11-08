<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { Check, Minus } from '@lucide/vue'
import {
  MenubarCheckboxItem,
  MenubarItemIndicator,
  useForwardPropsEmits,
  type MenubarCheckboxItemEmits,
  type MenubarCheckboxItemProps,
} from 'reka-ui'
import { menu } from '../../../theme/menu'
import { cn } from '../../../utils'

/** Toggle item with `v-model` (`true | false | 'indeterminate'`); the check sits in the inset gutter. */
export interface SbMenubarCheckboxItemProps extends MenubarCheckboxItemProps {
  class?: HTMLAttributes['class']
}

const props = defineProps<SbMenubarCheckboxItemProps>()
const emits = defineEmits<MenubarCheckboxItemEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emits)
const ui = menu({ inset: true })
</script>

<template>
  <MenubarCheckboxItem v-slot="slotProps" v-bind="forwarded" :class="cn(ui.item(), props.class)">
    <span :class="ui.indicator()">
      <MenubarItemIndicator>
        <Minus v-if="slotProps.modelValue === 'indeterminate'" aria-hidden="true" />
        <Check v-else aria-hidden="true" />
      </MenubarItemIndicator>
    </span>
    <slot v-bind="slotProps" />
  </MenubarCheckboxItem>
</template>
