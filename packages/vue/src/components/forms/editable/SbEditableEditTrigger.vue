<script lang="ts">
import type { EditableEditTriggerProps } from 'reka-ui'
import { normalizeClass, type HTMLAttributes } from 'vue'
export interface SbEditableEditTriggerProps extends EditableEditTriggerProps {
  readonly class?: HTMLAttributes['class']
  readonly label?: string
}
</script>
<script setup lang="ts">
import { EditableEditTrigger, useForwardProps } from 'reka-ui'
import { reactiveOmit } from '@vueuse/core'
import { editable } from '../../../theme/editable'
const props = withDefaults(defineProps<SbEditableEditTriggerProps>(), { label: 'Edit' })
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'label'))
</script>
<template>
  <EditableEditTrigger
    v-bind="forwarded"
    :aria-label="label"
    :class="editable().trigger({ class: normalizeClass(props.class) })"
    ><slot>{{ label }}</slot></EditableEditTrigger
  >
</template>
