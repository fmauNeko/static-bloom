<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { SeparatorProps } from 'reka-ui'

export interface SbSeparatorProps extends SeparatorProps {
  readonly class?: HTMLAttributes['class']
  /** Text shown in the middle of a horizontal separator. */
  readonly label?: string
  /** Plasma to ultraviolet gradient tube with bloom. */
  readonly neon?: boolean
}
</script>

<script setup lang="ts">
import { cn } from '../../../utils'
import { computed } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { Separator, useForwardProps } from 'reka-ui'
import { separator } from '../../../theme/separator'

const props = defineProps<SbSeparatorProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'label', 'neon'))
const ui = computed(() =>
  separator({ orientation: props.orientation, labelled: !!props.label, neon: props.neon }),
)
</script>

<template>
  <Separator v-bind="forwarded" :class="cn(ui.root(), props.class)">
    <template v-if="label">
      <span :class="ui.line()" aria-hidden="true" />
      <span :class="ui.label()">{{ label }}</span>
      <span :class="ui.line()" aria-hidden="true" />
    </template>
  </Separator>
</template>
