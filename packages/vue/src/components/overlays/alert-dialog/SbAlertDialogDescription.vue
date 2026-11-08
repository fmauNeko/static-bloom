<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { AlertDialogDescription, useForwardProps, type AlertDialogDescriptionProps } from 'reka-ui'
import { alertDialog } from '../../../theme/alert-dialog'
import { cn } from '../../../utils'

export interface SbAlertDialogDescriptionProps extends AlertDialogDescriptionProps {
  class?: HTMLAttributes['class']
}

const props = defineProps<SbAlertDialogDescriptionProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>

<template>
  <AlertDialogDescription v-bind="forwarded" :class="cn(alertDialog().description(), props.class)">
    <slot />
  </AlertDialogDescription>
</template>
