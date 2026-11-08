<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { KbdVariants } from '../../../theme/kbd'

export interface SbKeyHintProps {
  readonly class?: HTMLAttributes['class']
  /** Keys of the combination, e.g. `['Ctrl', 'K']`. */
  readonly keys: readonly string[]
  /** Action the keys trigger. */
  readonly label?: string
  readonly size?: KbdVariants['size']
  readonly highlight?: boolean
  readonly disabled?: boolean
}
</script>

<script setup lang="ts">
import { cn } from '../../../utils'
import { computed } from 'vue'
import { keyHint } from '../../../theme/kbd'
import SbKbd from './SbKbd.vue'

const props = defineProps<SbKeyHintProps>()
const ui = computed(() => keyHint({ disabled: props.disabled }))
</script>

<template>
  <span :class="cn(ui.root(), props.class)" :aria-disabled="disabled ? 'true' : undefined">
    <span :class="ui.keys()">
      <template v-for="(key, index) in keys" :key="`${index}-${key}`">
        <span v-if="index > 0" :class="ui.plus()" aria-hidden="true">+</span>
        <SbKbd
          :size="size"
          :highlight="highlight && !disabled"
          :class="disabled ? 'border-line text-fg-disabled' : undefined"
          >{{ key }}</SbKbd
        >
      </template>
    </span>
    <span v-if="label || $slots['default']"
      ><slot>{{ label }}</slot></span
    >
  </span>
</template>
