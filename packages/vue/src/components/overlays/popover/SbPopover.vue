<script setup lang="ts">
import {
  PopoverRoot,
  useForwardPropsEmits,
  type PopoverRootEmits,
  type PopoverRootProps,
} from 'reka-ui'

export type SbPopoverProps = PopoverRootProps

const props = defineProps<SbPopoverProps>()
const emits = defineEmits<PopoverRootEmits>()
const forwarded = useForwardPropsEmits(props, emits)
</script>

<template>
  <PopoverRoot v-slot="slotProps" v-bind="forwarded">
    <slot v-bind="slotProps" />
  </PopoverRoot>
</template>
