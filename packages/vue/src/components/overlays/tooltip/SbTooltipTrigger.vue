<script setup lang="ts">
import { TooltipTrigger, useForwardProps, type TooltipTriggerProps } from 'reka-ui'

/** Unstyled: pass `as-child` to put the tooltip on your own focusable element. */
export type SbTooltipTriggerProps = TooltipTriggerProps

const props = defineProps<SbTooltipTriggerProps>()
const forwarded = useForwardProps(props)
</script>

<template>
  <TooltipTrigger v-bind="forwarded">
    <slot />
  </TooltipTrigger>
</template>
