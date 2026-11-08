<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { Check } from '@lucide/vue'
import {
  ColorSwatchPickerItem,
  useForwardPropsEmits,
  type ColorSwatchPickerItemProps,
  type ListboxItemEmits,
} from 'reka-ui'
import { colorSwatchPicker } from '../../../theme/color-swatch-picker'
import { cn } from '../../../utils'
import { type ColorSwatchVariants } from '../../../theme/color-swatch'
import SbColorSwatch from '../color-swatch/SbColorSwatch.vue'
export interface SbColorSwatchPickerItemProps extends ColorSwatchPickerItemProps {
  class?: HTMLAttributes['class']
  label?: string
  shape?: ColorSwatchVariants['shape']
}
const props = defineProps<SbColorSwatchPickerItemProps>()
const emits = defineEmits<ListboxItemEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'label', 'shape'), emits)
const ui = colorSwatchPicker()
</script>
<template>
  <ColorSwatchPickerItem
    v-slot="{ selected }"
    v-bind="{ ...forwarded, ...(label ? { 'aria-label': label } : {}) }"
    :class="ui.item({ class: cn(props.class) })"
  >
    <slot :selected="selected">
      <SbColorSwatch :color="value" :label="label" :shape="shape" />
      <span v-if="selected" :class="ui.check()"><Check class="size-3" aria-hidden="true" /></span>
    </slot>
  </ColorSwatchPickerItem>
</template>
