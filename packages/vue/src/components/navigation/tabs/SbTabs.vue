<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { reactiveOmit } from '@vueuse/core'
import {
  TabsRoot,
  useForwardPropsEmits,
  useForwardExpose,
  type TabsRootProps,
  type TabsRootEmits,
} from 'reka-ui'
import { tabs, type TabsVariants } from '../../../theme/tabs'
export interface SbTabsProps extends TabsRootProps {
  class?: HTMLAttributes['class']
  variant?: TabsVariants['variant']
  size?: TabsVariants['size']
  stretch?: boolean
}
const props = withDefaults(defineProps<SbTabsProps>(), {
  variant: 'underline',
  size: 'md',
  stretch: false,
})
const emits = defineEmits<TabsRootEmits>()
const forwarded = useForwardPropsEmits(
  reactiveOmit(props, 'class', 'variant', 'size', 'stretch'),
  emits,
)
const { forwardRef } = useForwardExpose()
</script>
<template>
  <TabsRoot
    :ref="forwardRef"
    v-slot="slotProps"
    v-bind="forwarded"
    :data-variant="variant"
    :data-size="size"
    :data-stretch="stretch"
    :class="cn(tabs().root(), props.class)"
    ><slot v-bind="slotProps"
  /></TabsRoot>
</template>
