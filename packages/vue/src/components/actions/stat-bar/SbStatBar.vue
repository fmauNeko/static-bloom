<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { StatBarVariants } from '../../../theme/stat-bar'

export interface SbStatBarProps {
  readonly class?: HTMLAttributes['class']
  /** Visible label, also the accessible name of the meter. */
  readonly label: string
  readonly value: number
  readonly max?: number
  /** Number of segments of the bar. */
  readonly segments?: number
  readonly intent?: StatBarVariants['intent']
  readonly size?: StatBarVariants['size']
  readonly glow?: boolean
  /** Pulsing danger state. */
  readonly critical?: boolean
  /** Hide the numeric readout. */
  readonly hideValue?: boolean
  /** Replaces the numeric readout in `aria-valuetext` (e.g. "42 of 100 HP"). */
  readonly valueText?: string
}
</script>

<script setup lang="ts">
import { computed, useId } from 'vue'
import { statBar } from '../../../theme/stat-bar'
import { cn } from '../../../utils'

const props = withDefaults(defineProps<SbStatBarProps>(), { max: 100, segments: 10 })
const labelId = useId()
const ui = computed(() =>
  statBar({ intent: props.intent, size: props.size, glow: props.glow, critical: props.critical }),
)
const clamped = computed(() => Math.min(props.max, Math.max(0, props.value)))
const percent = computed(() => (props.max > 0 ? (clamped.value / props.max) * 100 : 0))
</script>

<template>
  <div
    :class="cn(ui.root(), props.class)"
    :data-critical="critical ? '' : undefined"
    data-slot="stat-bar"
  >
    <span :id="labelId" :class="ui.label()"><slot name="icon" />{{ label }}</span>
    <span
      role="meter"
      :aria-labelledby="labelId"
      :aria-valuenow="clamped"
      aria-valuemin="0"
      :aria-valuemax="max"
      :aria-valuetext="valueText"
      :class="ui.meter()"
      :style="{ '--sb-segments': segments }"
    >
      <span :class="ui.fill()" :style="{ '--sb-value': percent }" />
    </span>
    <span v-if="!hideValue" :class="ui.value()" aria-hidden="true">{{ clamped }}</span>
  </div>
</template>
