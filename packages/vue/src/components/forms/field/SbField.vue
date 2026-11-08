<script lang="ts">
import type { FieldRootProps } from 'reka-ui'
import { normalizeClass, type HTMLAttributes } from 'vue'
import type { FieldVariants } from '../../../theme/field'
export interface SbFieldProps extends FieldRootProps {
  readonly class?: HTMLAttributes['class']
  readonly orientation?: FieldVariants['orientation']
}
</script>
<script setup lang="ts">
import { FieldRoot, useForwardProps, useForwardExpose } from 'reka-ui'
import { reactiveOmit } from '@vueuse/core'
import { field } from '../../../theme/field'
const props = defineProps<SbFieldProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'orientation'))
const { forwardRef } = useForwardExpose()
</script>
<template>
  <FieldRoot
    :ref="forwardRef"
    v-slot="scope"
    v-bind="forwarded"
    :class="field({ orientation }).root({ class: normalizeClass(props.class) })"
    ><slot v-bind="scope"
  /></FieldRoot>
</template>
