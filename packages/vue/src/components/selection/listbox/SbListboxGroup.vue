<script setup lang="ts">
import { normalizeClass, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { ListboxGroup, useForwardProps, useForwardExpose, type ListboxGroupProps } from 'reka-ui'
import { listbox } from '../../../theme/listbox'
export interface SbListboxGroupProps extends ListboxGroupProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbListboxGroupProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <ListboxGroup
    :ref="forwardRef"
    v-bind="forwarded"
    :class="listbox().group({ class: normalizeClass(props.class) })"
    ><slot
  /></ListboxGroup>
</template>
