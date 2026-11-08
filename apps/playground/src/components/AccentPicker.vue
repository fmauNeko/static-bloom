<script setup lang="ts">
import {
  accentNames,
  isAccentName,
  SbToggleGroup,
  SbToggleGroupItem,
  SbTooltip,
  SbTooltipContent,
  SbTooltipTrigger,
  type AccentName,
} from '@static-bloom/vue'
import { game, setAccent } from '../game'

const swatch = {
  plasma: 'bg-sb-plasma',
  laser: 'bg-sb-laser',
  ember: 'bg-sb-ember',
  sodium: 'bg-sb-sodium',
  halogen: 'bg-sb-halogen',
  acid: 'bg-sb-acid',
  coolant: 'bg-sb-coolant',
  frost: 'bg-sb-frost',
  ion: 'bg-sb-ion',
  ultraviolet: 'bg-sb-ultraviolet',
  orchid: 'bg-sb-orchid',
  chrome: 'bg-sb-chrome',
} as const satisfies Record<AccentName, string>

defineProps<{ readonly labelledby: string }>()

function onChange(value: unknown): void {
  if (isAccentName(value)) setAccent(value)
}
</script>

<template>
  <SbToggleGroup
    type="single"
    :model-value="game.settings.accent"
    size="sm"
    class="grid grid-cols-6 gap-1"
    :aria-labelledby="labelledby"
    @update:model-value="onChange"
  >
    <SbTooltip v-for="accent in accentNames" :key="accent">
      <SbTooltipTrigger as-child>
        <SbToggleGroupItem :value="accent" :aria-label="accent" class="capitalize">
          <span
            class="size-4 rounded-full ring-1 ring-fg/20"
            :class="swatch[accent]"
            aria-hidden="true"
          />
        </SbToggleGroupItem>
      </SbTooltipTrigger>
      <SbTooltipContent class="capitalize">{{ accent }}</SbTooltipContent>
    </SbTooltip>
  </SbToggleGroup>
</template>
