<script setup lang="ts">
import {
  ContextMenuSub,
  useForwardPropsEmits,
  type ContextMenuSubEmits,
  type ContextMenuSubProps,
} from 'reka-ui'

/** Wraps a SbContextMenuSubTrigger and its SbContextMenuSubContent. */
export type SbContextMenuSubProps = ContextMenuSubProps

const props = defineProps<SbContextMenuSubProps>()
const emits = defineEmits<ContextMenuSubEmits>()
const forwarded = useForwardPropsEmits(props, emits)
</script>

<template>
  <ContextMenuSub v-slot="slotProps" v-bind="forwarded">
    <slot v-bind="slotProps" />
  </ContextMenuSub>
</template>
