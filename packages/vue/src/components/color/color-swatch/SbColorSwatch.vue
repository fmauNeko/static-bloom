<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { ColorSwatch, useForwardProps, type ColorSwatchProps } from 'reka-ui'
import { colorSwatch, type ColorSwatchVariants } from '../../../theme/color-swatch'
import { cn } from '../../../utils'

export interface SbColorSwatchProps extends ColorSwatchProps {
  class?: HTMLAttributes['class']
  size?: ColorSwatchVariants['size']
  shape?: ColorSwatchVariants['shape']
}
const props = defineProps<SbColorSwatchProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'size', 'shape'))
const ui = computed(() => colorSwatch({ size: props.size, shape: props.shape }))
</script>
<template>
  <ColorSwatch v-bind="forwarded" :class="ui.root({ class: cn(props.class) })">
    <span aria-hidden="true" :class="ui.color()" />
    <slot />
  </ColorSwatch>
</template>
