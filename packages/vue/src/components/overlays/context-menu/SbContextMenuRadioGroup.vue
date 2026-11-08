<script setup lang="ts">
import {
  ContextMenuRadioGroup,
  useForwardPropsEmits,
  type ContextMenuRadioGroupEmits,
  type ContextMenuRadioGroupProps,
} from 'reka-ui'

/** Single-choice group; bind the selected item value with `v-model`. */
export type SbContextMenuRadioGroupProps = ContextMenuRadioGroupProps

const props = defineProps<SbContextMenuRadioGroupProps>()
const emits = defineEmits<ContextMenuRadioGroupEmits>()
const forwarded = useForwardPropsEmits(props, emits)
</script>

<template>
  <ContextMenuRadioGroup v-slot="slotProps" v-bind="forwarded">
    <slot v-bind="slotProps" />
  </ContextMenuRadioGroup>
</template>
