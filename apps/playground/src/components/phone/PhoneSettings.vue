<script setup lang="ts">
import { computed } from 'vue'
import {
  flavors,
  SbCheckbox,
  SbFlavorSelect,
  SbNumberField,
  SbRadioGroup,
  SbRadioGroupItem,
  SbScrollArea,
  SbScrollAreaScrollbar,
  SbScrollAreaThumb,
  SbScrollAreaViewport,
  SbSelect,
  SbSelectContent,
  SbSelectItem,
  SbSelectTrigger,
  SbSelectValue,
  SbSlider,
  SbSwitch,
  useFlavor,
} from '@static-bloom/vue'
import AccentPicker from '../AccentPicker.vue'
import { game, type ToastPosition, type Units } from '../../game'

const settings = game.settings
const { resolvedFlavor } = useFlavor()
const flavorLabel = computed(
  () => flavors.find((flavor) => flavor.id === resolvedFlavor.value)?.label ?? '',
)

const toastPositions: readonly { readonly id: ToastPosition; readonly label: string }[] = [
  { id: 'top-left', label: 'Top left' },
  { id: 'top-center', label: 'Top center' },
  { id: 'top-right', label: 'Top right' },
  { id: 'bottom-left', label: 'Bottom left' },
  { id: 'bottom-center', label: 'Bottom center' },
  { id: 'bottom-right', label: 'Bottom right' },
]
const unitOptions: readonly { readonly id: Units; readonly label: string }[] = [
  { id: 'metric', label: 'Kilometres' },
  { id: 'imperial', label: 'Miles' },
]

function onToastPosition(value: unknown): void {
  const match = toastPositions.find((position) => position.id === value)
  if (match) settings.toastPosition = match.id
}

function onUnits(value: unknown): void {
  const match = unitOptions.find((unit) => unit.id === value)
  if (match) settings.units = match.id
}

function firstOf(values: number[] | undefined, fallback: number): number {
  return values?.[0] ?? fallback
}
</script>

<template>
  <SbScrollArea class="h-full">
    <SbScrollAreaViewport role="region" aria-label="Settings">
      <div class="grid gap-6 px-4 pt-4 pb-6">
        <section aria-labelledby="settings-display" class="grid gap-4">
          <h3
            id="settings-display"
            class="font-mono text-xs uppercase tracking-widest text-fg-subtle"
          >
            Display
          </h3>
          <div class="grid gap-2">
            <p id="flavor-label" class="flex items-baseline justify-between text-sm text-fg">
              Flavor <span class="text-fg-muted">{{ flavorLabel }}</span>
            </p>
            <SbFlavorSelect size="sm" label="Flavor" class="self-start" />
          </div>
          <div class="grid gap-2">
            <p id="accent-label" class="flex items-baseline justify-between text-sm text-fg">
              Accent <span class="capitalize text-fg-muted">{{ settings.accent }}</span>
            </p>
            <AccentPicker labelledby="accent-label" />
          </div>
          <div class="grid gap-3">
            <p class="flex items-baseline justify-between text-sm text-fg">
              HUD scale
              <span class="font-mono tabular-nums text-fg-muted">{{ settings.hudScale }}%</span>
            </p>
            <SbSlider
              :model-value="[settings.hudScale]"
              :min="80"
              :max="120"
              :step="5"
              :thumb-labels="['HUD scale']"
              @update:model-value="settings.hudScale = firstOf($event, settings.hudScale)"
            />
          </div>
        </section>

        <section aria-labelledby="settings-hud" class="grid gap-4 border-t border-line pt-5">
          <h3 id="settings-hud" class="font-mono text-xs uppercase tracking-widest text-fg-subtle">
            HUD
          </h3>
          <div class="flex items-center justify-between gap-4">
            <label for="show-minimap" class="text-sm text-fg">Show minimap</label>
            <SbSwitch id="show-minimap" v-model="settings.showMinimap" />
          </div>
          <div class="flex items-center justify-between gap-4">
            <span class="text-sm text-fg" aria-hidden="true">Minimap zoom</span>
            <SbNumberField
              v-model="settings.minimapZoom"
              :min="1"
              :max="4"
              size="sm"
              label="Minimap zoom"
              class="w-32"
            />
          </div>
          <div class="flex items-center justify-between gap-4">
            <label for="show-key-hints" class="text-sm text-fg">Show key hints</label>
            <SbSwitch id="show-key-hints" v-model="settings.showKeyHints" />
          </div>
          <div class="flex items-center justify-between gap-4">
            <label for="toast-position" class="text-sm text-fg">Notifications</label>
            <SbSelect :model-value="settings.toastPosition" @update:model-value="onToastPosition">
              <SbSelectTrigger id="toast-position" size="sm" class="w-40"
                ><SbSelectValue
              /></SbSelectTrigger>
              <SbSelectContent>
                <SbSelectItem
                  v-for="position in toastPositions"
                  :key="position.id"
                  :value="position.id"
                  >{{ position.label }}</SbSelectItem
                >
              </SbSelectContent>
            </SbSelect>
          </div>
          <div class="grid gap-2">
            <p id="units-label" class="text-sm text-fg">Distances</p>
            <SbRadioGroup
              :model-value="settings.units"
              orientation="horizontal"
              aria-labelledby="units-label"
              class="flex gap-6"
              @update:model-value="onUnits"
            >
              <SbRadioGroupItem v-for="unit in unitOptions" :key="unit.id" :value="unit.id">{{
                unit.label
              }}</SbRadioGroupItem>
            </SbRadioGroup>
          </div>
        </section>

        <section aria-labelledby="settings-sound" class="grid gap-4 border-t border-line pt-5">
          <h3
            id="settings-sound"
            class="font-mono text-xs uppercase tracking-widest text-fg-subtle"
          >
            Sound and alerts
          </h3>
          <div class="grid gap-3">
            <p class="flex items-baseline justify-between text-sm text-fg">
              Volume
              <span class="font-mono tabular-nums text-fg-muted">{{ settings.volume }}%</span>
            </p>
            <SbSlider
              :model-value="[settings.volume]"
              :max="100"
              :step="5"
              :thumb-labels="['Volume']"
              @update:model-value="settings.volume = firstOf($event, settings.volume)"
            />
          </div>
          <div class="flex items-center justify-between gap-4">
            <span class="grid gap-0.5">
              <label for="do-not-disturb" class="text-sm text-fg">Do not disturb</label>
              <span class="text-xs text-fg-subtle">Only danger alerts get through</span>
            </span>
            <SbSwitch id="do-not-disturb" v-model="settings.doNotDisturb" />
          </div>
        </section>

        <section aria-labelledby="settings-contracts" class="grid gap-4 border-t border-line pt-5">
          <h3
            id="settings-contracts"
            class="font-mono text-xs uppercase tracking-widest text-fg-subtle"
          >
            Contracts
          </h3>
          <div class="flex items-center gap-3">
            <SbCheckbox
              id="confirm-abandon"
              :model-value="settings.confirmAbandon"
              @update:model-value="settings.confirmAbandon = $event === true"
            />
            <label for="confirm-abandon" class="text-sm text-fg"
              >Ask before abandoning a contract</label
            >
          </div>
        </section>
      </div>
    </SbScrollAreaViewport>
    <SbScrollAreaScrollbar><SbScrollAreaThumb /></SbScrollAreaScrollbar>
  </SbScrollArea>
</template>
