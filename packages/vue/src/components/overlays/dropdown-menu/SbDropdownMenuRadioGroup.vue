<script setup lang="ts">
import {
  DropdownMenuRadioGroup,
  useForwardPropsEmits,
  type DropdownMenuRadioGroupEmits,
  type DropdownMenuRadioGroupProps,
} from 'reka-ui'

/** Single-choice group; bind the selected item value with `v-model`. */
export type SbDropdownMenuRadioGroupProps = DropdownMenuRadioGroupProps

const props = defineProps<SbDropdownMenuRadioGroupProps>()
const emits = defineEmits<DropdownMenuRadioGroupEmits>()
const forwarded = useForwardPropsEmits(props, emits)
</script>

<template>
  <DropdownMenuRadioGroup v-slot="slotProps" v-bind="forwarded">
    <slot v-bind="slotProps" />
  </DropdownMenuRadioGroup>
</template>
