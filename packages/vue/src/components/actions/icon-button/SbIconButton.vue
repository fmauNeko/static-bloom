<script setup lang="ts">
import { SbButton, type SbButtonProps } from '../button'
export interface SbIconButtonProps extends Pick<
  SbButtonProps,
  'class' | 'intent' | 'size' | 'variant' | 'loading' | 'disabled' | 'type'
> {
  readonly label: string
}
const { label, ...buttonProps } = defineProps<SbIconButtonProps>()
</script>
<template>
  <SbButton v-bind="buttonProps" icon :aria-label="label"><slot /></SbButton>
</template>
