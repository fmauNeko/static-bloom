<script setup lang="ts">
import { normalizeClass, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  AutocompleteAnchor,
  useForwardProps,
  useForwardExpose,
  type ComboboxAnchorProps as AutocompleteAnchorProps,
} from 'reka-ui'
import { autocomplete } from '../../../theme/autocomplete'
export interface SbAutocompleteAnchorProps extends AutocompleteAnchorProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbAutocompleteAnchorProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <AutocompleteAnchor
    :ref="forwardRef"
    v-bind="forwarded"
    :class="autocomplete().anchor({ class: normalizeClass(props.class) })"
    ><slot
  /></AutocompleteAnchor>
</template>
