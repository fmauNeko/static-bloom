<script setup lang="ts">
import { normalizeClass, type HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { SelectGroup, useForwardProps, useForwardExpose, type SelectGroupProps } from 'reka-ui'
import { select } from '../../../theme/select'
export interface SbSelectGroupProps extends SelectGroupProps {
  class?: HTMLAttributes['class']
}
const props = defineProps<SbSelectGroupProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <SelectGroup
    :ref="forwardRef"
    v-bind="forwarded"
    :class="select().group({ class: normalizeClass(props.class) })"
    ><slot
  /></SelectGroup>
</template>
