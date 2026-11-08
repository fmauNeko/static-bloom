<script setup lang="ts">
import {
  HoverCardRoot,
  useForwardPropsEmits,
  type HoverCardRootEmits,
  type HoverCardRootProps,
} from 'reka-ui'

export type SbHoverCardProps = HoverCardRootProps

const props = defineProps<SbHoverCardProps>()
const emits = defineEmits<HoverCardRootEmits>()
const forwarded = useForwardPropsEmits(props, emits)
</script>

<template>
  <HoverCardRoot v-slot="slotProps" v-bind="forwarded">
    <slot v-bind="slotProps" />
  </HoverCardRoot>
</template>
