<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { reactiveOmit } from '@vueuse/core'
import {
  NavigationMenuContent,
  useForwardPropsEmits,
  useForwardExpose,
  type NavigationMenuContentProps,
  type NavigationMenuContentEmits,
} from 'reka-ui'
import { navigationMenu } from '../../../theme/navigation-menu'
export interface SbNavigationMenuContentProps extends NavigationMenuContentProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbNavigationMenuContentProps>()
const emits = defineEmits<NavigationMenuContentEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emits)
const { forwardRef } = useForwardExpose()
</script>
<template>
  <NavigationMenuContent
    :ref="forwardRef"
    v-bind="forwarded"
    :class="cn(navigationMenu().content(), props.class)"
    ><slot
  /></NavigationMenuContent>
</template>
