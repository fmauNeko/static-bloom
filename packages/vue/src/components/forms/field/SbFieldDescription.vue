<script lang="ts">
import type { FieldDescriptionProps } from 'reka-ui'
import { normalizeClass, type HTMLAttributes } from 'vue'
export interface SbFieldDescriptionProps extends FieldDescriptionProps {
  readonly class?: HTMLAttributes['class']
}
</script>
<script setup lang="ts">
import { FieldDescription, useForwardProps } from 'reka-ui'
import { reactiveOmit } from '@vueuse/core'
import { field } from '../../../theme/field'
const props = defineProps<SbFieldDescriptionProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>
<template>
  <FieldDescription
    v-bind="forwarded"
    :class="field().description({ class: normalizeClass(props.class) })"
    ><slot
  /></FieldDescription>
</template>
