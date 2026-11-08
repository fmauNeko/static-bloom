<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  ColorSliderRoot,
  ColorSliderThumb,
  useForwardPropsEmits,
  type ColorSliderRootProps,
  type ColorSliderRootEmits,
} from 'reka-ui'
import { colorSlider } from '../../../theme/color-slider'
import { cn } from '../../../utils'
import SbColorSliderTrack from './SbColorSliderTrack.vue'

export interface SbColorSliderProps extends ColorSliderRootProps {
  class?: HTMLAttributes['class']
  label?: string
}
const props = defineProps<SbColorSliderProps>()
const emits = defineEmits<ColorSliderRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'label'), emits)
const ui = colorSlider()
</script>
<template>
  <ColorSliderRoot v-bind="forwarded" :class="ui.root({ class: cn(props.class) })">
    <SbColorSliderTrack :dir="dir" />
    <ColorSliderThumb v-bind="label ? { 'aria-label': label } : {}" :class="ui.thumb()" />
  </ColorSliderRoot>
</template>
