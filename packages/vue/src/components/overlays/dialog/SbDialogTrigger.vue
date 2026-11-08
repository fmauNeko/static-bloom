<script setup lang="ts">
import { DialogTrigger, useForwardProps, type DialogTriggerProps } from 'reka-ui'

/** Unstyled: pass `as-child` to turn your own button into the trigger. */
export type SbDialogTriggerProps = DialogTriggerProps

const props = defineProps<SbDialogTriggerProps>()
const forwarded = useForwardProps(props)
</script>

<template>
  <DialogTrigger v-bind="forwarded">
    <slot />
  </DialogTrigger>
</template>
