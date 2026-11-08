<script setup lang="ts">
import { computed, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import {
  DropdownMenuItem,
  useForwardPropsEmits,
  type DropdownMenuItemEmits,
  type DropdownMenuItemProps,
} from 'reka-ui'
import { menu, type MenuVariants } from '../../../theme/menu'
import { cn } from '../../../utils'

export interface SbDropdownMenuItemProps extends DropdownMenuItemProps {
  class?: HTMLAttributes['class']
  /** `danger` paints destructive items in the danger color. @default 'default' */
  intent?: MenuVariants['intent']
  /** Indent the label so it lines up with checkbox and radio items. @default false */
  inset?: boolean
}

const props = withDefaults(defineProps<SbDropdownMenuItemProps>(), { inset: false })
const emits = defineEmits<DropdownMenuItemEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'intent', 'inset'), emits)
const ui = computed(() => menu({ intent: props.intent, inset: props.inset }))
</script>

<template>
  <DropdownMenuItem v-bind="forwarded" :class="cn(ui.item(), props.class)">
    <slot />
  </DropdownMenuItem>
</template>
