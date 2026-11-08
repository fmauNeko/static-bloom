<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  MenubarContent,
  MenubarPortal,
  useForwardPropsEmits,
  type MenubarContentEmits,
  type MenubarContentProps,
} from 'reka-ui'
import { menu, type MenuVariants } from '../../../theme/menu'
import { cn } from '../../../utils'

/** Portalled menu panel (`bg-panel border-line rounded-md shadow-overlay`). Popper props are forwarded. */
export interface SbMenubarContentProps extends MenubarContentProps {
  class?: HTMLAttributes['class']
  /** `glass` blurs what is behind the menu (HUD menus over game imagery). @default 'solid' */
  variant?: MenuVariants['variant']
}

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<SbMenubarContentProps>(), { sideOffset: 6, align: 'start' })
const emits = defineEmits<MenubarContentEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'variant'), emits)
const ui = computed(() => menu({ variant: props.variant }))
</script>

<template>
  <MenubarPortal>
    <MenubarContent v-bind="{ ...$attrs, ...forwarded }" :class="cn(ui.content(), props.class)">
      <slot />
    </MenubarContent>
  </MenubarPortal>
</template>
