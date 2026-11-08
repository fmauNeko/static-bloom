<script setup lang="ts">
import { normalizeClass, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { ComboboxEmpty, useForwardProps, useForwardExpose, type ComboboxEmptyProps } from 'reka-ui'
import { combobox } from '../../../theme/combobox'
export interface SbComboboxEmptyProps extends ComboboxEmptyProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbComboboxEmptyProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <ComboboxEmpty
    :ref="forwardRef"
    v-bind="forwarded"
    :class="combobox().empty({ class: normalizeClass(props.class) })"
    ><slot
  /></ComboboxEmpty>
</template>
