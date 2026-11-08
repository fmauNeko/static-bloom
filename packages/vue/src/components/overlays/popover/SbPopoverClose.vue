<script setup lang="ts">
import { PopoverClose, useForwardProps, type PopoverCloseProps } from 'reka-ui'

/** Unstyled: closes the popover. Use `as-child` with your own button. */
export type SbPopoverCloseProps = PopoverCloseProps

const props = defineProps<SbPopoverCloseProps>()
const forwarded = useForwardProps(props)
</script>

<template>
  <PopoverClose v-bind="forwarded">
    <slot />
  </PopoverClose>
</template>
