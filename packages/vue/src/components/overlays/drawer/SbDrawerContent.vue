<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { X } from '@lucide/vue'
import {
  DrawerClose,
  DrawerContent,
  DrawerOverlay,
  DrawerPortal,
  useForwardPropsEmits,
  type DrawerContentEmits,
  type DrawerContentProps,
} from 'reka-ui'
import { drawer } from '../../../theme/drawer'
import { cn } from '../../../utils'
import SbDrawerHandle from './SbDrawerHandle.vue'

export interface SbDrawerContentProps extends DrawerContentProps {
  class?: HTMLAttributes['class']
  /** Render the grab handle on the edge facing the page. @default true */
  showHandle?: boolean
  /** Render a close button in the top-end corner (useful without touch input). @default false */
  showClose?: boolean
  /** Accessible name of the close button. @default 'Close' */
  closeLabel?: string
}

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<SbDrawerContentProps>(), {
  showHandle: true,
  showClose: false,
  closeLabel: 'Close',
})
const emits = defineEmits<DrawerContentEmits>()
const forwarded = useForwardPropsEmits(
  reactiveOmit(props, 'class', 'showHandle', 'showClose', 'closeLabel'),
  emits,
)
const ui = drawer()
</script>

<template>
  <DrawerPortal>
    <DrawerOverlay :class="ui.overlay()" />
    <DrawerContent v-bind="{ ...$attrs, ...forwarded }" :class="cn(ui.content(), props.class)">
      <SbDrawerHandle v-if="showHandle" />
      <slot />
      <DrawerClose v-if="showClose" :class="ui.close()" :aria-label="closeLabel">
        <X aria-hidden="true" />
      </DrawerClose>
    </DrawerContent>
  </DrawerPortal>
</template>
