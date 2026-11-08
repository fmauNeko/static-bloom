<script lang="ts">
import type { NumberFieldInputProps } from 'reka-ui'
import { normalizeClass, type HTMLAttributes } from 'vue'
import type { NumberFieldVariants } from '../../../theme/number-field'
export interface SbNumberFieldInputProps extends NumberFieldInputProps {
  readonly class?: HTMLAttributes['class']
  readonly size?: NumberFieldVariants['size']
}
</script>
<script setup lang="ts">
import { inject } from 'vue'
import { NumberFieldInput, useForwardProps } from 'reka-ui'
import { reactiveOmit } from '@vueuse/core'
import { numberFieldInput } from '../../../theme/number-field'
import { numberFieldSizeKey } from './context'
const props = defineProps<SbNumberFieldInputProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'size'))
const inheritedSize = inject(numberFieldSizeKey, undefined)
</script>
<template>
  <NumberFieldInput
    v-bind="forwarded"
    :class="numberFieldInput({ size: size ?? inheritedSize, class: normalizeClass(props.class) })"
    ><slot
  /></NumberFieldInput>
</template>
