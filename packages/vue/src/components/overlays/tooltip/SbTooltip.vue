<script setup lang="ts">
import {
  TooltipRoot,
  useForwardPropsEmits,
  type TooltipRootEmits,
  type TooltipRootProps,
} from 'reka-ui'

/** Needs the TooltipProvider that SbProvider already mounts; never add another provider. */
export type SbTooltipProps = TooltipRootProps

const props = defineProps<SbTooltipProps>()
const emits = defineEmits<TooltipRootEmits>()
const forwarded = useForwardPropsEmits(props, emits)
</script>

<template>
  <TooltipRoot v-slot="slotProps" v-bind="forwarded">
    <slot v-bind="slotProps" />
  </TooltipRoot>
</template>
