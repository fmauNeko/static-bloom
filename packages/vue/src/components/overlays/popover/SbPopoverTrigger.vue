<script setup lang="ts">
import { PopoverTrigger, useForwardProps, type PopoverTriggerProps } from 'reka-ui'

/** Unstyled: pass `as-child` to turn your own button into the trigger. */
export type SbPopoverTriggerProps = PopoverTriggerProps

const props = defineProps<SbPopoverTriggerProps>()
const forwarded = useForwardProps(props)
</script>

<template>
  <PopoverTrigger v-bind="forwarded">
    <slot />
  </PopoverTrigger>
</template>
