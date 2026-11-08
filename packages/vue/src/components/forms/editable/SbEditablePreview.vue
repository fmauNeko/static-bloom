<script lang="ts">
import type { EditablePreviewProps } from 'reka-ui'
import { normalizeClass, type HTMLAttributes } from 'vue'
export interface SbEditablePreviewProps extends EditablePreviewProps {
  readonly class?: HTMLAttributes['class']
}
</script>
<script setup lang="ts">
import { EditablePreview, useForwardProps } from 'reka-ui'
import { reactiveOmit } from '@vueuse/core'
import { editable } from '../../../theme/editable'
const props = defineProps<SbEditablePreviewProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>
<template>
  <EditablePreview
    v-bind="forwarded"
    :class="editable().preview({ class: normalizeClass(props.class) })"
    ><slot v-if="$slots['default']"
  /></EditablePreview>
</template>
