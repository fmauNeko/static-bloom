<script lang="ts">
import type { HTMLAttributes } from 'vue'

export interface SbFlavorSelectProps {
  readonly class?: HTMLAttributes['class']
  readonly showLabels?: boolean
  readonly size?: 'sm' | 'md'
  readonly disabled?: boolean
  readonly label?: string
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { Monitor, Sunset, Moon, MoonStar, Sunrise } from '@lucide/vue'
import { ToggleGroupItem, ToggleGroupRoot } from 'reka-ui'
import type { FlavorPreference } from '../types'
import { flavorSelect } from '../theme/flavor-select'
import { cn } from '../utils'
import { isFlavorPreference } from './flavors'
import { useFlavor } from './useFlavor'

const props = withDefaults(defineProps<SbFlavorSelectProps>(), {
  size: 'md',
  showLabels: false,
  disabled: false,
  label: 'Flavor',
})
// Declared so a parent's listener gets a flavor, not Reka's raw payload falling through to the root.
const emit = defineEmits<{ 'update:modelValue': [value: FlavorPreference] }>()
const { flavor, setFlavor } = useFlavor()
const ui = computed(() => flavorSelect({ size: props.size }))
const options = [
  { value: 'auto', label: 'Auto', icon: Monitor },
  { value: 'dusk', label: 'Dusk', icon: Sunset },
  { value: 'midnight', label: 'Midnight', icon: Moon },
  { value: 'blackout', label: 'Blackout', icon: MoonStar },
  { value: 'daybreak', label: 'Daybreak', icon: Sunrise },
] as const

function select(value: unknown): void {
  // Reka emits undefined when the selected item is toggled off. Keep one selected.
  if (!isFlavorPreference(value)) return
  setFlavor(value)
  emit('update:modelValue', value)
}
</script>

<template>
  <ToggleGroupRoot
    type="single"
    orientation="horizontal"
    :roving-focus="true"
    :model-value="flavor"
    :disabled="disabled"
    :aria-label="label"
    :data-size="size"
    :class="cn(ui.root(), props.class)"
    @update:model-value="select"
  >
    <ToggleGroupItem
      v-for="option in options"
      :key="option.value"
      :value="option.value"
      :aria-label="option.label"
      :class="ui.item()"
    >
      <component :is="option.icon" aria-hidden="true" :class="ui.icon()" />
      <span v-if="showLabels" :class="ui.label()">{{ option.label }}</span>
    </ToggleGroupItem>
  </ToggleGroupRoot>
</template>
