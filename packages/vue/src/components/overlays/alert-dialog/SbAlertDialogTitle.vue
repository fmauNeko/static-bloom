<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { AlertDialogTitle, useForwardProps, type AlertDialogTitleProps } from 'reka-ui'
import { alertDialog } from '../../../theme/alert-dialog'
import { cn } from '../../../utils'

export interface SbAlertDialogTitleProps extends AlertDialogTitleProps {
  class?: HTMLAttributes['class']
}

const props = defineProps<SbAlertDialogTitleProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>

<template>
  <AlertDialogTitle v-bind="forwarded" :class="cn(alertDialog().title(), props.class)">
    <slot />
  </AlertDialogTitle>
</template>
