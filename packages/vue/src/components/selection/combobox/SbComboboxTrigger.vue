<script setup lang="ts">
import { normalizeClass, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  ComboboxTrigger,
  useForwardProps,
  useForwardExpose,
  type ComboboxTriggerProps,
} from 'reka-ui'
import { ChevronDown } from '@lucide/vue'
import { combobox } from '../../../theme/combobox'
export interface SbComboboxTriggerProps extends ComboboxTriggerProps {
  class?: HTMLAttributes['class']
  label?: string
}
const props = withDefaults(defineProps<SbComboboxTriggerProps>(), { label: 'Show options' })
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'label'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <ComboboxTrigger
    :ref="forwardRef"
    v-bind="forwarded"
    :aria-label="props.label"
    :class="combobox().trigger({ class: normalizeClass(props.class) })"
    ><slot><ChevronDown aria-hidden="true" /></slot
  ></ComboboxTrigger>
</template>
