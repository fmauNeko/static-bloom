<script lang="ts">
import type { FieldLabelProps } from 'reka-ui'
import { normalizeClass, type HTMLAttributes } from 'vue'
export interface SbFieldLabelProps extends FieldLabelProps {
  readonly class?: HTMLAttributes['class']
}
</script>
<script setup lang="ts">
import { FieldLabel, useForwardProps } from 'reka-ui'
import { reactiveOmit } from '@vueuse/core'
import { label } from '../../../theme/label'
const props = defineProps<SbFieldLabelProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>
<template>
  <FieldLabel v-bind="forwarded" :class="label({ class: normalizeClass(props.class) })"
    ><slot
  /></FieldLabel>
</template>
