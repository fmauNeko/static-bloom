<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { reactiveOmit } from '@vueuse/core'
import {
  NavigationMenuRoot,
  useForwardPropsEmits,
  useForwardExpose,
  type NavigationMenuRootProps,
  type NavigationMenuRootEmits,
} from 'reka-ui'
import { navigationMenu } from '../../../theme/navigation-menu'
export interface SbNavigationMenuProps extends NavigationMenuRootProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbNavigationMenuProps>()
const emits = defineEmits<NavigationMenuRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emits)
const { forwardRef } = useForwardExpose()
</script>
<template>
  <NavigationMenuRoot
    :ref="forwardRef"
    v-slot="slotProps"
    v-bind="forwarded"
    :class="cn(navigationMenu().root(), props.class)"
    ><slot v-bind="slotProps"
  /></NavigationMenuRoot>
</template>
