<script setup lang="ts">
import { normalizeClass, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { SelectLabel, useForwardProps, useForwardExpose, type SelectLabelProps } from 'reka-ui'
import { select } from '../../../theme/select'
export interface SbSelectLabelProps extends SelectLabelProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbSelectLabelProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <SelectLabel
    :ref="forwardRef"
    v-bind="forwarded"
    :class="select().label({ class: normalizeClass(props.class) })"
    ><slot
  /></SelectLabel>
</template>
