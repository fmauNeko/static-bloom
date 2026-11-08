<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { reactiveOmit } from '@vueuse/core'
import { TabsIndicator, useForwardProps, useForwardExpose, type TabsIndicatorProps } from 'reka-ui'
import { tabs } from '../../../theme/tabs'
export interface SbTabsIndicatorProps extends TabsIndicatorProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbTabsIndicatorProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <TabsIndicator
    :ref="forwardRef"
    v-bind="forwarded"
    aria-hidden="true"
    :class="cn(tabs().indicator(), props.class)"
    ><slot
  /></TabsIndicator>
</template>
