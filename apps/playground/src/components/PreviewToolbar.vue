<script setup lang="ts">
import { computed } from 'vue'
import { CloudRain, Palette, Zap } from '@lucide/vue'
import {
  flavors,
  SbDropdownMenu,
  SbDropdownMenuContent,
  SbDropdownMenuItem,
  SbDropdownMenuLabel,
  SbDropdownMenuTrigger,
  SbKbd,
  SbToolbar,
  SbToolbarButton,
  SbToolbarSeparator,
  SbToolbarToggleGroup,
  SbToolbarToggleItem,
  SbTooltip,
  SbTooltipContent,
  SbTooltipTrigger,
  useFlavor,
} from '@static-bloom/vue'
import { game, isScreenId, selectScreen } from '../game'
import { preview, simulate, simulatedEvents, toggleBackdrop } from '../preview'
import { allScreens } from '../screens'

const { resolvedFlavor, setFlavor } = useFlavor()

const flavorLabel = computed(
  () => flavors.find((flavor) => flavor.id === resolvedFlavor.value)?.label ?? '',
)

/** Blackout first: it is the in-game default. */
const flavorCycle = ['blackout', 'midnight', 'dusk', 'daybreak'] as const

function nextFlavor(): void {
  const index = flavorCycle.findIndex((flavor) => flavor === resolvedFlavor.value)
  setFlavor(flavorCycle[(index + 1) % flavorCycle.length] ?? 'blackout')
}

function onScreen(value: unknown): void {
  if (isScreenId(value)) selectScreen(value)
}

function onBackdrop(value: unknown): void {
  const wanted = Array.isArray(value) && value.includes('backdrop')
  if (wanted !== preview.backdrop) toggleBackdrop()
}
</script>

<template>
  <div class="pointer-events-none fixed inset-x-0 top-3 z-20 flex justify-center px-4">
    <SbToolbar
      aria-label="Browser preview"
      class="glass pointer-events-auto gap-1 rounded-lg border border-line px-2 py-1.5 shadow-md"
    >
      <span class="px-2 font-mono text-xs uppercase tracking-widest text-fg-subtle">Preview</span>
      <SbToolbarToggleGroup
        type="single"
        :model-value="game.screen"
        aria-label="Screen"
        @update:model-value="onScreen"
      >
        <SbTooltip v-for="screen in allScreens" :key="screen.id">
          <SbTooltipTrigger as-child>
            <SbToolbarToggleItem :value="screen.id" :aria-label="screen.label">
              <component :is="screen.icon" aria-hidden="true" />
            </SbToolbarToggleItem>
          </SbTooltipTrigger>
          <SbTooltipContent side="bottom"
            >{{ screen.label }}
            <SbKbd size="sm" class="ms-1">{{ game.bindings[screen.id] }}</SbKbd></SbTooltipContent
          >
        </SbTooltip>
      </SbToolbarToggleGroup>
      <SbToolbarSeparator />
      <SbDropdownMenu>
        <SbDropdownMenuTrigger as-child>
          <SbToolbarButton><Zap aria-hidden="true" />Simulate</SbToolbarButton>
        </SbDropdownMenuTrigger>
        <SbDropdownMenuContent align="center" class="w-56">
          <SbDropdownMenuLabel>Game events</SbDropdownMenuLabel>
          <SbDropdownMenuItem
            v-for="event in simulatedEvents"
            :key="event.id"
            @select="simulate(event.id)"
            >{{ event.label }}</SbDropdownMenuItem
          >
        </SbDropdownMenuContent>
      </SbDropdownMenu>
      <SbToolbarSeparator />
      <SbToolbarToggleGroup
        type="multiple"
        :model-value="preview.backdrop ? ['backdrop'] : []"
        aria-label="Backdrop"
        @update:model-value="onBackdrop"
      >
        <SbToolbarToggleItem value="backdrop"
          ><CloudRain aria-hidden="true" />Backdrop <SbKbd size="sm">B</SbKbd></SbToolbarToggleItem
        >
      </SbToolbarToggleGroup>
      <SbToolbarButton
        :aria-label="`Flavor: ${flavorLabel}. Switch to the next flavor`"
        @click="nextFlavor"
      >
        <Palette aria-hidden="true" />{{ flavorLabel }}
      </SbToolbarButton>
    </SbToolbar>
  </div>
</template>
