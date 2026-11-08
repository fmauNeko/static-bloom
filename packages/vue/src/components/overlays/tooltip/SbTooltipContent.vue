<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  TooltipArrow,
  TooltipContent,
  TooltipPortal,
  useForwardPropsEmits,
  type TooltipContentEmits,
  type TooltipContentProps,
} from 'reka-ui'
import { tooltip } from '../../../theme/tooltip'
import { cn } from '../../../utils'

/** DOM-rendered tooltip (never a `title=` attribute, which OPEN//77 CEF pages cannot rely on). */
export interface SbTooltipContentProps extends TooltipContentProps {
  class?: HTMLAttributes['class']
  /** Draw an arrow pointing at the trigger. @default true */
  arrow?: boolean
}

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<SbTooltipContentProps>(), {
  sideOffset: 6,
  arrowPadding: 6,
  arrow: true,
})
const emits = defineEmits<TooltipContentEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'arrow'), emits)
const ui = tooltip()
</script>

<template>
  <TooltipPortal>
    <TooltipContent v-bind="{ ...$attrs, ...forwarded }" :class="cn(ui.content(), props.class)">
      <slot />
      <TooltipArrow v-if="arrow" :class="ui.arrow()" :width="10" :height="5" />
    </TooltipContent>
  </TooltipPortal>
</template>
