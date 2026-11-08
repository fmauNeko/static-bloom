<script lang="ts">
import type { PrimitiveProps } from 'reka-ui'
import { normalizeClass, type HTMLAttributes } from 'vue'
export interface SbInputGroupAddonProps extends PrimitiveProps {
  readonly class?: HTMLAttributes['class']
}
</script>
<script setup lang="ts">
import { Primitive, useForwardProps } from 'reka-ui'
import { reactiveOmit } from '@vueuse/core'
import { inputGroup } from '../../../theme/input-group'
const props = withDefaults(defineProps<SbInputGroupAddonProps>(), { as: 'span' })
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>
<template>
  <Primitive v-bind="forwarded" :class="inputGroup().addon({ class: normalizeClass(props.class) })"
    ><slot
  /></Primitive>
</template>
