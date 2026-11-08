<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { ToolbarButtonProps } from 'reka-ui'
import type { ButtonVariants } from '../../../theme/button'

export interface SbToolbarButtonProps extends ToolbarButtonProps {
  readonly class?: HTMLAttributes['class']
  readonly variant?: ButtonVariants['variant']
  readonly intent?: ButtonVariants['intent']
  readonly size?: ButtonVariants['size']
  readonly icon?: boolean
}
</script>

<script setup lang="ts">
import { cn } from '../../../utils'
import { computed } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { ToolbarButton, useForwardProps } from 'reka-ui'
import { button } from '../../../theme/button'

const props = withDefaults(defineProps<SbToolbarButtonProps>(), {
  variant: 'ghost',
  intent: 'neutral',
  size: 'sm',
})
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'variant', 'intent', 'size', 'icon'))
const classes = computed(() =>
  cn(
    button({ variant: props.variant, intent: props.intent, size: props.size, icon: props.icon }),
    props.class,
  ),
)
</script>

<template>
  <ToolbarButton v-bind="forwarded" :class="classes"><slot /></ToolbarButton>
</template>
