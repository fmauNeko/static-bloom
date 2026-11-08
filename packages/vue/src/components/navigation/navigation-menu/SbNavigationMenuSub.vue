<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { reactiveOmit } from '@vueuse/core'
import {
  NavigationMenuSub,
  useForwardPropsEmits,
  useForwardExpose,
  type NavigationMenuSubProps,
  type NavigationMenuSubEmits,
} from 'reka-ui'
import { navigationMenu } from '../../../theme/navigation-menu'
export interface SbNavigationMenuSubProps extends NavigationMenuSubProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbNavigationMenuSubProps>()
const emits = defineEmits<NavigationMenuSubEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emits)
const { forwardRef } = useForwardExpose()
</script>
<template>
  <NavigationMenuSub
    :ref="forwardRef"
    v-slot="slotProps"
    v-bind="forwarded"
    :class="cn(navigationMenu().sub(), props.class)"
    ><slot v-bind="slotProps"
  /></NavigationMenuSub>
</template>
