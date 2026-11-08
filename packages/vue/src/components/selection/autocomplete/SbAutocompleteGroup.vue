<script setup lang="ts">
import { normalizeClass, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  AutocompleteGroup,
  useForwardProps,
  useForwardExpose,
  type ComboboxGroupProps as AutocompleteGroupProps,
} from 'reka-ui'
import { autocomplete } from '../../../theme/autocomplete'
export interface SbAutocompleteGroupProps extends AutocompleteGroupProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbAutocompleteGroupProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <AutocompleteGroup
    :ref="forwardRef"
    v-bind="forwarded"
    :class="autocomplete().group({ class: normalizeClass(props.class) })"
    ><slot
  /></AutocompleteGroup>
</template>
