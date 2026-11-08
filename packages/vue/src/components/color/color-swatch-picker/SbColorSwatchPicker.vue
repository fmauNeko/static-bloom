<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  ColorSwatchPickerRoot,
  useForwardPropsEmits,
  type ColorSwatchPickerRootProps,
  type ColorSwatchPickerRootEmits,
} from 'reka-ui'
import { colorSwatchPicker } from '../../../theme/color-swatch-picker'
import { cn } from '../../../utils'
export interface SbColorSwatchPickerProps extends ColorSwatchPickerRootProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbColorSwatchPickerProps>()
const emits = defineEmits<ColorSwatchPickerRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emits)
</script>
<template>
  <ColorSwatchPickerRoot
    v-slot="slotProps"
    v-bind="forwarded"
    :class="colorSwatchPicker().root({ class: cn(props.class) })"
    ><slot v-bind="slotProps"
  /></ColorSwatchPickerRoot>
</template>
