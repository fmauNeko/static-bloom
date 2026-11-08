<script setup lang="ts">
import { normalizeClass, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  AutocompleteRoot,
  useForwardPropsEmits,
  useForwardExpose,
  type AutocompleteRootProps,
  type AutocompleteRootEmits,
} from 'reka-ui'
import { autocomplete } from '../../../theme/autocomplete'
export interface SbAutocompleteProps extends AutocompleteRootProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbAutocompleteProps>()
const emits = defineEmits<AutocompleteRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emits)
const { forwardRef } = useForwardExpose()
</script>
<template>
  <AutocompleteRoot
    :ref="forwardRef"
    v-slot="state"
    v-bind="forwarded"
    :class="autocomplete().root({ class: normalizeClass(props.class) })"
    ><slot v-bind="state"
  /></AutocompleteRoot>
</template>
