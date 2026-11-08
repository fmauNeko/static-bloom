<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { reactiveOmit } from '@vueuse/core'
import { TabsTrigger, useForwardProps, useForwardExpose, type TabsTriggerProps } from 'reka-ui'
import { tabs } from '../../../theme/tabs'
export interface SbTabsTriggerProps extends TabsTriggerProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbTabsTriggerProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <TabsTrigger :ref="forwardRef" v-bind="forwarded" :class="cn(tabs().trigger(), props.class)"
    ><slot
  /></TabsTrigger>
</template>
