<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '../../../utils'
import { reactiveOmit } from '@vueuse/core'
import { TabsList, useForwardProps, useForwardExpose, type TabsListProps } from 'reka-ui'
import { tabs } from '../../../theme/tabs'
export interface SbTabsListProps extends TabsListProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbTabsListProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <TabsList :ref="forwardRef" v-bind="forwarded" :class="cn(tabs().list(), props.class)"
    ><slot
  /></TabsList>
</template>
