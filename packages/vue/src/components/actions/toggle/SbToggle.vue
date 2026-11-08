<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { ToggleProps } from 'reka-ui'
import type { ToggleVariants } from '../../../theme/toggle'

export interface SbToggleProps extends ToggleProps {
  readonly class?: HTMLAttributes['class']
  readonly variant?: ToggleVariants['variant']
  readonly size?: ToggleVariants['size']
}
</script>

<script setup lang="ts">
import { cn } from '../../../utils'
import { computed } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { Toggle, useForwardPropsEmits, type ToggleEmits } from 'reka-ui'
import { toggle } from '../../../theme/toggle'

const props = defineProps<SbToggleProps>()
const emits = defineEmits<ToggleEmits>()
const forwarded = useForwardPropsEmits(reactiveOmit(props, 'class', 'variant', 'size'), emits)
const classes = computed(() =>
  cn(toggle({ variant: props.variant, size: props.size }), props.class),
)
</script>

<template>
  <Toggle v-bind="forwarded" :class="classes"><slot /></Toggle>
</template>
