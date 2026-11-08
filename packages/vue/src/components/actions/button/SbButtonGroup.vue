<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { ButtonGroupVariants } from '../../../theme/button'

export interface SbButtonGroupProps {
  readonly class?: HTMLAttributes['class']
  readonly orientation?: ButtonGroupVariants['orientation']
  /** Accessible name of the group. */
  readonly label?: string
}
</script>

<script setup lang="ts">
import { cn } from '../../../utils'
import { computed } from 'vue'
import { buttonGroup } from '../../../theme/button'

const props = defineProps<SbButtonGroupProps>()
const classes = computed(() => cn(buttonGroup({ orientation: props.orientation }), props.class))
</script>

<template>
  <div
    role="group"
    :aria-label="label"
    :data-orientation="orientation ?? 'horizontal'"
    :class="classes"
  >
    <slot />
  </div>
</template>
