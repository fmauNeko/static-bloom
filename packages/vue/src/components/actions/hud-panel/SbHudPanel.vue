<script lang="ts">
import type { HTMLAttributes } from 'vue'
import type { PrimitiveProps } from 'reka-ui'
import type { HudPanelVariants } from '../../../theme/hud-panel'

export interface SbHudPanelProps extends PrimitiveProps {
  readonly class?: HTMLAttributes['class']
  readonly intent?: HudPanelVariants['intent']
  /** Eyebrow title shown in the header. */
  readonly title?: string
  /** Heading element of the title. */
  readonly titleAs?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span'
  /** Glowing status dot before the title. */
  readonly status?: boolean
  /** Corner brackets (default on). */
  readonly brackets?: boolean
  readonly scanlines?: boolean
  /** Opaque surface instead of glass. */
  readonly solid?: boolean
}
</script>

<script setup lang="ts">
import { computed, useSlots } from 'vue'
import { Primitive } from 'reka-ui'
import { hudPanel } from '../../../theme/hud-panel'
import { cn } from '../../../utils'

const props = withDefaults(defineProps<SbHudPanelProps>(), {
  as: 'section',
  titleAs: 'h3',
  brackets: true,
})
const slots = useSlots()
const ui = computed(() =>
  hudPanel({
    intent: props.intent,
    brackets: props.brackets,
    scanlines: props.scanlines,
    solid: props.solid,
  }),
)
const hasHeader = computed(() => !!props.title || !!slots['header'] || !!slots['actions'])
</script>

<template>
  <Primitive :as="as" :as-child="asChild" :class="cn(ui.root(), props.class)" data-slot="hud-panel">
    <header v-if="hasHeader" :class="ui.header()">
      <slot name="header">
        <component :is="titleAs" v-if="title" :class="ui.title()"
          ><span v-if="status" :class="ui.dot()" aria-hidden="true" />{{ title }}</component
        >
      </slot>
      <div v-if="$slots['actions']" :class="ui.actions()"><slot name="actions" /></div>
    </header>
    <div :class="ui.body()"><slot /></div>
  </Primitive>
</template>
