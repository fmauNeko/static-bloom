<script lang="ts">
import type { EditableAreaProps } from 'reka-ui'
import { normalizeClass, type HTMLAttributes } from 'vue'
export interface SbEditableAreaProps extends EditableAreaProps {
  readonly class?: HTMLAttributes['class']
}
</script>
<script setup lang="ts">
import { EditableArea, useForwardProps } from 'reka-ui'
import { reactiveOmit } from '@vueuse/core'
import { editable } from '../../../theme/editable'
const props = defineProps<SbEditableAreaProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>
<template>
  <EditableArea v-bind="forwarded" :class="editable().area({ class: normalizeClass(props.class) })"
    ><slot
  /></EditableArea>
</template>
