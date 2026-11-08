<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  ContextMenuItemIndicator,
  ContextMenuRadioItem,
  useForwardPropsEmits,
  type ContextMenuRadioItemEmits,
  type ContextMenuRadioItemProps,
} from 'reka-ui'
import { menu } from '../../../theme/menu'
import { cn } from '../../../utils'

/** Option of a SbContextMenuRadioGroup; the selected one shows a glowing dot in the inset gutter. */
export interface SbContextMenuRadioItemProps extends ContextMenuRadioItemProps {
  class?: HTMLAttributes['class']
}

const props = defineProps<SbContextMenuRadioItemProps>()
const emits = defineEmits<ContextMenuRadioItemEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emits)
const ui = menu({ inset: true })
</script>

<template>
  <ContextMenuRadioItem v-slot="slotProps" v-bind="forwarded" :class="cn(ui.item(), props.class)">
    <span :class="ui.indicator()">
      <ContextMenuItemIndicator>
        <span :class="ui.radioDot()" />
      </ContextMenuItemIndicator>
    </span>
    <slot v-bind="slotProps" />
  </ContextMenuRadioItem>
</template>
