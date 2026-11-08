<script setup lang="ts">
import { normalizeClass, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  ComboboxCancel,
  useForwardProps,
  useForwardExpose,
  type ComboboxCancelProps,
} from 'reka-ui'
import { X } from '@lucide/vue'
import { combobox } from '../../../theme/combobox'
export interface SbComboboxCancelProps extends ComboboxCancelProps {
  class?: HTMLAttributes['class']
  label?: string
}
const props = withDefaults(defineProps<SbComboboxCancelProps>(), { label: 'Clear selection' })
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'label'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <ComboboxCancel
    :ref="forwardRef"
    v-bind="forwarded"
    :aria-label="props.label"
    :class="combobox().cancel({ class: normalizeClass(props.class) })"
    ><slot><X aria-hidden="true" /></slot
  ></ComboboxCancel>
</template>
