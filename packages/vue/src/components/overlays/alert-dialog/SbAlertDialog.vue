<script setup lang="ts">
import {
  AlertDialogRoot,
  useForwardPropsEmits,
  type AlertDialogEmits,
  type AlertDialogProps,
} from 'reka-ui'

export type SbAlertDialogProps = AlertDialogProps

const props = defineProps<SbAlertDialogProps>()
const emits = defineEmits<AlertDialogEmits>()
const forwarded = useForwardPropsEmits(props, emits)
</script>

<template>
  <AlertDialogRoot v-slot="slotProps" v-bind="forwarded">
    <slot v-bind="slotProps" />
  </AlertDialogRoot>
</template>
