<script setup lang="ts">
import { normalizeClass, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  ListboxGroupLabel,
  useForwardProps,
  useForwardExpose,
  type ListboxGroupLabelProps,
} from 'reka-ui'
import { listbox } from '../../../theme/listbox'
export interface SbListboxGroupLabelProps extends ListboxGroupLabelProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbListboxGroupLabelProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <ListboxGroupLabel
    :ref="forwardRef"
    v-bind="forwarded"
    :class="listbox().label({ class: normalizeClass(props.class) })"
    ><slot
  /></ListboxGroupLabel>
</template>
