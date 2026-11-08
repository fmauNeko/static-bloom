<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  ContextMenuItem,
  useForwardPropsEmits,
  type ContextMenuItemEmits,
  type ContextMenuItemProps,
} from 'reka-ui'
import { menu, type MenuVariants } from '../../../theme/menu'
import { cn } from '../../../utils'

export interface SbContextMenuItemProps extends ContextMenuItemProps {
  class?: HTMLAttributes['class']
  /** `danger` paints destructive items in the danger color. @default 'default' */
  intent?: MenuVariants['intent']
  /** Indent the label so it lines up with checkbox and radio items. @default false */
  inset?: boolean
}

const props = withDefaults(defineProps<SbContextMenuItemProps>(), { inset: false })
const emits = defineEmits<ContextMenuItemEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'intent', 'inset'), emits)
const ui = computed(() => menu({ intent: props.intent, inset: props.inset }))
</script>

<template>
  <ContextMenuItem v-bind="forwarded" :class="cn(ui.item(), props.class)">
    <slot />
  </ContextMenuItem>
</template>
