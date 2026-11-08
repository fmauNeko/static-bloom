<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { AlertVariants } from '../../../theme/alert'

export interface SbAlertProps {
  readonly class?: HTMLAttributes['class']
  readonly variant?: AlertVariants['variant']
  readonly intent?: AlertVariants['intent']
  /** Hide the leading icon. */
  readonly hideIcon?: boolean
  /** Show a dismiss button that emits `dismiss`. */
  readonly dismissible?: boolean
  readonly dismissLabel?: string
}
</script>

<script setup lang="ts">
import { cn } from '../../../utils'
import { computed } from 'vue'
import { CircleAlert, CircleCheck, Info, Sparkles, TriangleAlert, X } from '@lucide/vue'
import { alert } from '../../../theme/alert'

const props = withDefaults(defineProps<SbAlertProps>(), {
  variant: 'soft',
  intent: 'info',
  dismissLabel: 'Dismiss',
})
defineEmits<{ dismiss: [] }>()
const ui = computed(() => alert({ variant: props.variant, intent: props.intent }))
const icons = {
  primary: Sparkles,
  secondary: Sparkles,
  neutral: Info,
  info: Info,
  success: CircleCheck,
  warning: TriangleAlert,
  danger: CircleAlert,
} as const
const role = computed(() =>
  props.intent === 'danger' || props.intent === 'warning' ? 'alert' : 'status',
)
</script>

<template>
  <div
    :class="cn(ui.root(), props.class)"
    :role="role"
    :data-variant="variant"
    :data-intent="intent"
    data-slot="alert"
  >
    <slot name="icon">
      <component :is="icons[intent]" v-if="!hideIcon" :class="ui.icon()" aria-hidden="true" />
    </slot>
    <div :class="ui.content()"><slot /></div>
    <slot name="actions" />
    <button
      v-if="dismissible"
      type="button"
      :class="ui.dismiss()"
      :aria-label="dismissLabel"
      @click="$emit('dismiss')"
    >
      <X aria-hidden="true" />
    </button>
  </div>
</template>
