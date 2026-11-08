<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { reactiveOmit } from '@vueuse/core'
import {
  NavigationMenuIndicator,
  useForwardProps,
  useForwardExpose,
  type NavigationMenuIndicatorProps,
} from 'reka-ui'
import { navigationMenu } from '../../../theme/navigation-menu'
export interface SbNavigationMenuIndicatorProps extends NavigationMenuIndicatorProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbNavigationMenuIndicatorProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <NavigationMenuIndicator
    :ref="forwardRef"
    v-bind="forwarded"
    :class="cn(navigationMenu().indicator(), props.class)"
    ><slot
  /></NavigationMenuIndicator>
</template>
