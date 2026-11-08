<script lang="ts">
import type { EditableSubmitTriggerProps } from 'reka-ui'
import { normalizeClass, type HTMLAttributes } from 'vue'
export interface SbEditableSubmitTriggerProps extends EditableSubmitTriggerProps {
  readonly class?: HTMLAttributes['class']
  readonly label?: string
}
</script>
<script setup lang="ts">
import { EditableSubmitTrigger, useForwardProps } from 'reka-ui'
import { reactiveOmit } from '@vueuse/core'
import { editable } from '../../../theme/editable'
const props = withDefaults(defineProps<SbEditableSubmitTriggerProps>(), { label: 'Submit' })
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'label'))
</script>
<template>
  <EditableSubmitTrigger
    v-bind="forwarded"
    :aria-label="label"
    :class="editable().trigger({ class: normalizeClass(props.class) })"
    ><slot>{{ label }}</slot></EditableSubmitTrigger
  >
</template>
