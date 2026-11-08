<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  ColorAreaRoot,
  ColorAreaArea,
  useForwardPropsEmits,
  type ColorAreaRootProps,
  type ColorAreaRootEmits,
} from 'reka-ui'
import { colorArea } from '../../../theme/color-area'
import { cn } from '../../../utils'
import SbColorAreaThumb from './SbColorAreaThumb.vue'

export interface SbColorAreaProps extends ColorAreaRootProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbColorAreaProps>()
const emits = defineEmits<ColorAreaRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emits)
const ui = colorArea()
</script>

<template>
  <ColorAreaRoot v-slot="{ style }" v-bind="forwarded" :class="ui.root({ class: cn(props.class) })">
    <ColorAreaArea :style="style" :class="ui.area()">
      <slot><SbColorAreaThumb /></slot>
    </ColorAreaArea>
  </ColorAreaRoot>
</template>
