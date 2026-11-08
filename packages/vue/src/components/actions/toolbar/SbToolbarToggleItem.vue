<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { ToolbarToggleItemProps } from 'reka-ui'
import type { ToggleVariants } from '../../../theme/toggle'

export interface SbToolbarToggleItemProps extends ToolbarToggleItemProps {
  readonly class?: HTMLAttributes['class']
  readonly variant?: ToggleVariants['variant']
  readonly size?: ToggleVariants['size']
}
</script>

<script setup lang="ts">
import { cn } from '../../../utils'
import { computed, inject } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { ToolbarToggleItem, useForwardProps } from 'reka-ui'
import { toggle } from '../../../theme/toggle'
import { TOGGLE_GROUP_STYLE } from '../toggle/context'

const props = defineProps<SbToolbarToggleItemProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'variant', 'size'))
const group = inject(TOGGLE_GROUP_STYLE, null)
const classes = computed(() =>
  cn(
    toggle({
      variant: props.variant ?? group?.variant.value,
      size: props.size ?? group?.size.value ?? 'sm',
    }),
    props.class,
  ),
)
</script>

<template>
  <ToolbarToggleItem v-bind="forwarded" :class="classes"><slot /></ToolbarToggleItem>
</template>
