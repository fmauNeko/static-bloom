<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { reactiveOmit } from '@vueuse/core'
import {
  NavigationMenuList,
  useForwardProps,
  useForwardExpose,
  type NavigationMenuListProps,
} from 'reka-ui'
import { navigationMenu } from '../../../theme/navigation-menu'
export interface SbNavigationMenuListProps extends NavigationMenuListProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbNavigationMenuListProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <NavigationMenuList
    :ref="forwardRef"
    v-bind="forwarded"
    :class="cn(navigationMenu().list(), props.class)"
    ><slot
  /></NavigationMenuList>
</template>
