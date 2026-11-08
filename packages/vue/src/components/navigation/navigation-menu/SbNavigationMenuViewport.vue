<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { reactiveOmit } from '@vueuse/core'
import {
  NavigationMenuViewport,
  useForwardProps,
  useForwardExpose,
  type NavigationMenuViewportProps,
} from 'reka-ui'
import { navigationMenu } from '../../../theme/navigation-menu'
export interface SbNavigationMenuViewportProps extends NavigationMenuViewportProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbNavigationMenuViewportProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <NavigationMenuViewport
    :ref="forwardRef"
    v-bind="forwarded"
    :class="cn(navigationMenu().viewport(), props.class)"
    ><slot
  /></NavigationMenuViewport>
</template>
