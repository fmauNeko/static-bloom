<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { DialogDescription, useForwardProps, type DialogDescriptionProps } from 'reka-ui'
import { dialog } from '../../../theme/dialog'
import { cn } from '../../../utils'

export interface SbDialogDescriptionProps extends DialogDescriptionProps {
  class?: HTMLAttributes['class']
}

const props = defineProps<SbDialogDescriptionProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>

<template>
  <DialogDescription v-bind="forwarded" :class="cn(dialog().description(), props.class)">
    <slot />
  </DialogDescription>
</template>
