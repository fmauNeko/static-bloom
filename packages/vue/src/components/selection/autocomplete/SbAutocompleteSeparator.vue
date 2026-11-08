<script setup lang="ts">
import { normalizeClass, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  AutocompleteSeparator,
  useForwardProps,
  useForwardExpose,
  type ComboboxSeparatorProps as AutocompleteSeparatorProps,
} from 'reka-ui'
import { autocomplete } from '../../../theme/autocomplete'
export interface SbAutocompleteSeparatorProps extends AutocompleteSeparatorProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbAutocompleteSeparatorProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <AutocompleteSeparator
    :ref="forwardRef"
    v-bind="forwarded"
    :class="autocomplete().separator({ class: normalizeClass(props.class) })"
  />
</template>
