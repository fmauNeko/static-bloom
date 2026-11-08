<script setup lang="ts">
import { normalizeClass, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { ComboboxLabel, useForwardProps, useForwardExpose, type ComboboxLabelProps } from 'reka-ui'
import { combobox } from '../../../theme/combobox'
export interface SbComboboxLabelProps extends ComboboxLabelProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbComboboxLabelProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <ComboboxLabel
    :ref="forwardRef"
    v-bind="forwarded"
    :class="combobox().label({ class: normalizeClass(props.class) })"
    ><slot
  /></ComboboxLabel>
</template>
