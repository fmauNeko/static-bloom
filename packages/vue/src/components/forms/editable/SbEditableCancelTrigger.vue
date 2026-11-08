<script lang="ts">
import type { EditableCancelTriggerProps } from 'reka-ui'
import { normalizeClass, type HTMLAttributes } from 'vue'
export interface SbEditableCancelTriggerProps extends EditableCancelTriggerProps {
  readonly class?: HTMLAttributes['class']
  readonly label?: string
}
</script>
<script setup lang="ts">
import { EditableCancelTrigger, useForwardProps } from 'reka-ui'
import { reactiveOmit } from '@vueuse/core'
import { editable } from '../../../theme/editable'
const props = withDefaults(defineProps<SbEditableCancelTriggerProps>(), { label: 'Cancel' })
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'label'))
</script>
<template>
  <EditableCancelTrigger
    v-bind="forwarded"
    :aria-label="label"
    :class="editable().trigger({ class: normalizeClass(props.class) })"
    ><slot>{{ label }}</slot></EditableCancelTrigger
  >
</template>
