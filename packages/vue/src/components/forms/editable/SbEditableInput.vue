<script lang="ts">
import type { EditableInputProps } from 'reka-ui'
import { normalizeClass, type HTMLAttributes } from 'vue'
import type { EditableVariants } from '../../../theme/editable'
export interface SbEditableInputProps extends EditableInputProps {
  readonly class?: HTMLAttributes['class']
  readonly size?: EditableVariants['size']
  readonly label?: string
}
</script>
<script setup lang="ts">
import { EditableInput, useForwardProps } from 'reka-ui'
import { reactiveOmit } from '@vueuse/core'
import { editableInput } from '../../../theme/editable'
const props = withDefaults(defineProps<SbEditableInputProps>(), { label: 'Editable text' })
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'size', 'label'))
</script>
<template>
  <EditableInput
    v-bind="forwarded"
    :aria-label="label"
    :class="editableInput({ size, class: normalizeClass(props.class) })"
    ><slot
  /></EditableInput>
</template>
