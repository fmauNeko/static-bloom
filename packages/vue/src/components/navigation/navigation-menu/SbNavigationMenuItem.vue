<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { reactiveOmit } from '@vueuse/core'
import {
  NavigationMenuItem,
  useForwardProps,
  useForwardExpose,
  type NavigationMenuItemProps,
} from 'reka-ui'
import { navigationMenu } from '../../../theme/navigation-menu'
export interface SbNavigationMenuItemProps extends NavigationMenuItemProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbNavigationMenuItemProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <NavigationMenuItem
    :ref="forwardRef"
    v-bind="forwarded"
    :class="cn(navigationMenu().item(), props.class)"
    ><slot
  /></NavigationMenuItem>
</template>
