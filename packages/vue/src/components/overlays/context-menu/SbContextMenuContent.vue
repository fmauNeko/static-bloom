<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  ContextMenuContent,
  ContextMenuPortal,
  useForwardPropsEmits,
  type ContextMenuContentEmits,
  type ContextMenuContentProps,
} from 'reka-ui'
import { menu, type MenuVariants } from '../../../theme/menu'
import { cn } from '../../../utils'

/** Portalled menu panel (`bg-panel border-line rounded-md shadow-overlay`). Popper props are forwarded. */
export interface SbContextMenuContentProps extends ContextMenuContentProps {
  class?: HTMLAttributes['class']
  /** `glass` blurs what is behind the menu (HUD menus over game imagery). @default 'solid' */
  variant?: MenuVariants['variant']
}

defineOptions({ inheritAttrs: false })

const props = defineProps<SbContextMenuContentProps>()
const emits = defineEmits<ContextMenuContentEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'variant'), emits)
const ui = computed(() => menu({ variant: props.variant }))
</script>

<template>
  <ContextMenuPortal>
    <ContextMenuContent v-bind="{ ...$attrs, ...forwarded }" :class="cn(ui.content(), props.class)">
      <slot />
    </ContextMenuContent>
  </ContextMenuPortal>
</template>
