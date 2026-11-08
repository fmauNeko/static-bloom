<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import {
  SliderTrack,
  getSliderBackgroundStyle,
  injectColorSliderRootContext,
  useDirection,
  type ColorSliderTrackProps,
  type Direction,
} from 'reka-ui'
import { colorSlider } from '../../../theme/color-slider'
import { cn } from '../../../utils'

export interface SbColorSliderTrackProps extends ColorSliderTrackProps {
  readonly class?: HTMLAttributes['class']
  readonly dir?: Direction
}
const props = defineProps<SbColorSliderTrackProps>()
const context = injectColorSliderRootContext()
const direction = useDirection(computed(() => props.dir))
// Reka 2.11 computes horizontal gradients even for vertical sliders. Keep its
// color data and checkerboard, but align the gradient with the value axis.
const style = computed(() => {
  const result = getSliderBackgroundStyle(
    context.color.value,
    context.channel.value,
    context.colorSpace.value,
  )
  const reversed = context.inverted.value
  const axis =
    context.orientation.value === 'vertical'
      ? reversed
        ? 'to bottom'
        : 'to top'
      : (direction.value === 'rtl') !== reversed
        ? 'to left'
        : 'to right'
  return { ...result, background: result['background']?.replace('to right', axis) }
})
</script>
<template>
  <SliderTrack
    :as="as"
    :as-child="asChild"
    :style="style"
    :class="colorSlider().track({ class: cn(props.class) })"
    ><slot
  /></SliderTrack>
</template>
