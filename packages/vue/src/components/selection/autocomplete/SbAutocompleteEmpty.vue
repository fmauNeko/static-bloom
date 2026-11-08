<script setup lang="ts">
import { normalizeClass, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  AutocompleteEmpty,
  useForwardProps,
  useForwardExpose,
  type ComboboxEmptyProps as AutocompleteEmptyProps,
} from 'reka-ui'
import { autocomplete } from '../../../theme/autocomplete'
export interface SbAutocompleteEmptyProps extends AutocompleteEmptyProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbAutocompleteEmptyProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <AutocompleteEmpty
    :ref="forwardRef"
    v-bind="forwarded"
    :class="autocomplete().empty({ class: normalizeClass(props.class) })"
    ><slot
  /></AutocompleteEmpty>
</template>
