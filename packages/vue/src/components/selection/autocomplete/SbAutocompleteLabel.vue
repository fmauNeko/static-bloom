<script setup lang="ts">
import { normalizeClass, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  AutocompleteLabel,
  useForwardProps,
  useForwardExpose,
  type ComboboxLabelProps as AutocompleteLabelProps,
} from 'reka-ui'
import { autocomplete } from '../../../theme/autocomplete'
export interface SbAutocompleteLabelProps extends AutocompleteLabelProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbAutocompleteLabelProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <AutocompleteLabel
    :ref="forwardRef"
    v-bind="forwarded"
    :class="autocomplete().label({ class: normalizeClass(props.class) })"
    ><slot
  /></AutocompleteLabel>
</template>
