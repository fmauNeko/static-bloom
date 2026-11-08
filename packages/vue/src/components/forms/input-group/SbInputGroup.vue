<script lang="ts">
import type { PrimitiveProps } from 'reka-ui'
import { normalizeClass, type HTMLAttributes } from 'vue'
import type { InputGroupVariants } from '../../../theme/input-group'
export interface SbInputGroupProps extends PrimitiveProps {
  readonly class?: HTMLAttributes['class']
  readonly size?: InputGroupVariants['size']
}
</script>
<script setup lang="ts">
import { Primitive, useForwardProps } from 'reka-ui'
import { reactiveOmit } from '@vueuse/core'
import { inputGroup } from '../../../theme/input-group'
const props = defineProps<SbInputGroupProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'size'))
</script>
<template>
  <Primitive
    v-bind="forwarded"
    :class="inputGroup({ size }).root({ class: normalizeClass(props.class) })"
    ><slot
  /></Primitive>
</template>
