<script lang="ts">
import type { EditableRootProps } from 'reka-ui'
import { normalizeClass, type HTMLAttributes } from 'vue'
export interface SbEditableProps extends EditableRootProps {
  readonly class?: HTMLAttributes['class']
}
</script>
<script setup lang="ts">
import { EditableRoot, useForwardPropsEmits, type EditableRootEmits } from 'reka-ui'
import { reactiveOmit } from '@vueuse/core'
import { editable } from '../../../theme/editable'
const props = defineProps<SbEditableProps>()
const emit = defineEmits<EditableRootEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class'), emit)
</script>
<template>
  <EditableRoot
    v-bind="forwarded"
    v-slot="scope"
    :class="editable().root({ class: normalizeClass(props.class) })"
    ><slot v-bind="scope"
  /></EditableRoot>
</template>
