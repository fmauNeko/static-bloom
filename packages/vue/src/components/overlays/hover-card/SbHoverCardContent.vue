<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  HoverCardArrow,
  HoverCardContent,
  HoverCardPortal,
  useForwardProps,
  type HoverCardContentProps,
} from 'reka-ui'
import { hoverCard, type HoverCardVariants } from '../../../theme/hover-card'
import { cn } from '../../../utils'

/** Portalled preview card. Listeners (`@escape-key-down`, …) and Popper props pass through to Reka. */
export interface SbHoverCardContentProps extends HoverCardContentProps {
  class?: HTMLAttributes['class']
  /** `glass` blurs what is behind the card (inventory previews over game imagery). @default 'solid' */
  variant?: HoverCardVariants['variant']
  /** Draw an arrow pointing at the trigger. @default false */
  arrow?: boolean
}

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<SbHoverCardContentProps>(), {
  sideOffset: 8,
  arrowPadding: 8,
  arrow: false,
})
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'variant', 'arrow'))
const ui = computed(() => hoverCard({ variant: props.variant }))
</script>

<template>
  <HoverCardPortal>
    <HoverCardContent v-bind="{ ...$attrs, ...forwarded }" :class="cn(ui.content(), props.class)">
      <slot />
      <HoverCardArrow v-if="arrow" :class="ui.arrow()" :width="12" :height="6" />
    </HoverCardContent>
  </HoverCardPortal>
</template>
