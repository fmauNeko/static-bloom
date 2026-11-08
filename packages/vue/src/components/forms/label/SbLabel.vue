<script lang="ts">
import type { LabelProps } from 'reka-ui'
import { normalizeClass, type HTMLAttributes } from 'vue'
export interface SbLabelProps extends LabelProps {
  readonly class?: HTMLAttributes['class']
}
</script>
<script setup lang="ts">
import { Label, useForwardProps, useForwardExpose } from 'reka-ui'
import { reactiveOmit } from '@vueuse/core'
import { label } from '../../../theme/label'
const props = defineProps<SbLabelProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <Label :ref="forwardRef" v-bind="forwarded" :class="label({ class: normalizeClass(props.class) })"
    ><slot
  /></Label>
</template>
