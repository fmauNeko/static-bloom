<script setup lang="ts">
import { normalizeClass, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  ComboboxInput,
  useForwardPropsEmits,
  useForwardExpose,
  type ComboboxInputProps,
  type ComboboxInputEmits,
} from 'reka-ui'
import { comboboxInput, type ComboboxVariants } from '../../../theme/combobox'
export interface SbComboboxInputProps extends ComboboxInputProps {
  class?: HTMLAttributes['class']
  size?: ComboboxVariants['size']
  invalid?: boolean
}
const props = defineProps<SbComboboxInputProps>()
const emits = defineEmits<ComboboxInputEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'size', 'invalid'), emits)
const { forwardRef } = useForwardExpose()
</script>
<template>
  <ComboboxInput
    :ref="forwardRef"
    v-bind="forwarded"
    :class="
      comboboxInput({
        size: props.size,
        invalid: props.invalid,
        class: normalizeClass(props.class),
      })
    "
    :aria-invalid="props.invalid || undefined"
    ><slot
  /></ComboboxInput>
</template>
