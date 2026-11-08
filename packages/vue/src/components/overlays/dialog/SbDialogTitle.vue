<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { DialogTitle, useForwardProps, type DialogTitleProps } from 'reka-ui'
import { dialog } from '../../../theme/dialog'
import { cn } from '../../../utils'

export interface SbDialogTitleProps extends DialogTitleProps {
  class?: HTMLAttributes['class']
}

const props = defineProps<SbDialogTitleProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>

<template>
  <DialogTitle v-bind="forwarded" :class="cn(dialog().title(), props.class)">
    <slot />
  </DialogTitle>
</template>
