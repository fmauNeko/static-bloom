<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  MenubarPortal,
  MenubarSubContent,
  useForwardPropsEmits,
  type MenubarSubContentEmits,
  type MenubarSubContentProps,
} from 'reka-ui'
import { menu, type MenuVariants } from '../../../theme/menu'
import { cn } from '../../../utils'

/** Submenu panel, portalled to `body` so it never gets clipped by the scrolling parent menu. */
export interface SbMenubarSubContentProps extends MenubarSubContentProps {
  class?: HTMLAttributes['class']
  /** `glass` blurs what is behind the menu (HUD menus over game imagery). @default 'solid' */
  variant?: MenuVariants['variant']
}

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<SbMenubarSubContentProps>(), {
  sideOffset: 4,
  alignOffset: -5,
})
const emits = defineEmits<MenubarSubContentEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'variant'), emits)
const ui = computed(() => menu({ variant: props.variant }))
</script>

<template>
  <MenubarPortal>
    <MenubarSubContent v-bind="{ ...$attrs, ...forwarded }" :class="cn(ui.content(), props.class)">
      <slot />
    </MenubarSubContent>
  </MenubarPortal>
</template>
