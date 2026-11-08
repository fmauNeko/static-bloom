<script lang="ts">
import type { PinInputInputProps } from 'reka-ui'
import { normalizeClass, type HTMLAttributes } from 'vue'
import type { PinInputVariants } from '../../../theme/pin-input'
export interface SbPinInputInputProps extends PinInputInputProps {
  readonly class?: HTMLAttributes['class']
  readonly size?: PinInputVariants['size']
}
</script>
<script setup lang="ts">
import { PinInputInput, useForwardProps } from 'reka-ui'
import { reactiveOmit } from '@vueuse/core'
import { pinInputInput } from '../../../theme/pin-input'
const props = defineProps<SbPinInputInputProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'size'))
</script>
<template>
  <PinInputInput
    v-bind="forwarded"
    :class="pinInputInput({ size, class: normalizeClass(props.class) })"
    ><slot
  /></PinInputInput>
</template>
