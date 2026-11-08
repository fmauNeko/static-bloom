<script setup lang="ts">
import { normalizeClass, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  AutocompleteInput,
  useForwardPropsEmits,
  useForwardExpose,
  type AutocompleteInputProps,
  type AutocompleteInputEmits,
} from 'reka-ui'
import { autocompleteInput, type AutocompleteVariants } from '../../../theme/autocomplete'
export interface SbAutocompleteInputProps extends AutocompleteInputProps {
  class?: HTMLAttributes['class']
  size?: AutocompleteVariants['size']
  invalid?: boolean
}
const props = defineProps<SbAutocompleteInputProps>()
const emits = defineEmits<AutocompleteInputEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'size', 'invalid'), emits)
const { forwardRef } = useForwardExpose()
</script>
<template>
  <AutocompleteInput
    :ref="forwardRef"
    v-bind="forwarded"
    :class="
      autocompleteInput({
        size: props.size,
        invalid: props.invalid,
        class: normalizeClass(props.class),
      })
    "
    :aria-invalid="props.invalid || undefined"
    ><slot
  /></AutocompleteInput>
</template>
