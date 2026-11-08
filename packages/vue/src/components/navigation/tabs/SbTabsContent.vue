<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { reactiveOmit } from '@vueuse/core'
import { TabsContent, useForwardProps, useForwardExpose, type TabsContentProps } from 'reka-ui'
import { tabs } from '../../../theme/tabs'
export interface SbTabsContentProps extends TabsContentProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbTabsContentProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <TabsContent :ref="forwardRef" v-bind="forwarded" :class="cn(tabs().content(), props.class)"
    ><slot
  /></TabsContent>
</template>
