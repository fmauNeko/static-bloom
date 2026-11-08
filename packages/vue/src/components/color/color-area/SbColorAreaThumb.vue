<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { ColorAreaThumb, useForwardProps, type ColorAreaThumbProps } from 'reka-ui'
import { colorArea } from '../../../theme/color-area'
import { cn } from '../../../utils'
export interface SbColorAreaThumbProps extends ColorAreaThumbProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbColorAreaThumbProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>
<template>
  <ColorAreaThumb v-bind="forwarded" :class="colorArea().thumb({ class: cn(props.class) })"
    ><slot
  /></ColorAreaThumb>
</template>
