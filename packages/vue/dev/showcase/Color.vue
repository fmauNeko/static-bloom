<script setup lang="ts">
import { ref } from 'vue'
import type { Color } from 'reka-ui'
import {
  SbColorArea,
  SbColorAreaThumb,
  SbColorField,
  SbColorSlider,
  SbColorSwatch,
  SbColorSwatchPicker,
  SbColorSwatchPickerItem,
  SbColorPicker,
} from '../../src/components/color'

const paint = ref<string | Color>('#fd65b2')
const dye = ref<string | Color>('#b580ff99')
const neon = ref('#66e6ba')
const presets = [
  { value: '#fd65b2', label: 'Plasma pink' },
  { value: '#b580ff', label: 'Ultraviolet' },
  { value: '#66e6ba', label: 'Coolant green' },
  { value: '#ffa73e', label: 'Sodium orange' },
  { value: '#59a7ff', label: 'Ion blue' },
  { value: '#a1ee5480', label: 'Half-opacity acid' },
] as const
const channels = ['hue', 'saturation', 'lightness', 'alpha'] as const
</script>

<template>
  <div class="space-y-10">
    <h2 class="font-display text-3xl font-semibold">Color</h2>
    <section id="color-picker" class="space-y-4">
      <h3 class="font-display text-2xl font-semibold">Vehicle paint</h3>
      <p class="max-w-prose text-sm text-fg-muted">
        Choose body paint, clothing dye, or neon sign colors without leaving the in-game interface.
      </p>
      <div class="flex flex-wrap items-center gap-4">
        <SbColorPicker v-model="paint" label="Vehicle paint" :presets="presets" />
        <SbColorPicker v-model="dye" label="Clothing dye" format="hsl" />
        <SbColorPicker label="Locked paint" disabled :default-value="presets[1].value" />
      </div>
      <output class="block text-sm text-fg-muted" aria-label="Vehicle paint value">{{
        paint
      }}</output>
    </section>

    <div class="grid min-w-0 gap-10 xl:grid-cols-2">
      <section id="color-area" class="min-w-0 space-y-4">
        <h3 class="font-display text-2xl font-semibold">Color area</h3>
        <div class="grid gap-3">
          <span class="text-sm text-fg-muted">Saturation / brightness</span>
          <SbColorArea
            v-model="paint"
            color-space="hsb"
            x-channel="saturation"
            y-channel="brightness"
            aria-label="Paint saturation and brightness"
            ><SbColorAreaThumb
          /></SbColorArea>
        </div>
        <div class="grid gap-3">
          <span class="text-sm text-fg-muted">Disabled hue / saturation</span>
          <SbColorArea :model-value="paint" disabled aria-label="Locked color area" />
        </div>
      </section>

      <section id="color-slider" class="min-w-0 space-y-4">
        <h3 class="font-display text-2xl font-semibold">Color sliders</h3>
        <div v-for="channel in channels" :key="channel" class="grid gap-1">
          <span class="text-sm capitalize text-fg-muted">{{ channel }}</span>
          <SbColorSlider v-model="dye" :channel="channel" />
        </div>
        <div class="grid gap-1">
          <span class="text-sm text-fg-muted">Disabled hue</span>
          <SbColorSlider :model-value="paint" channel="hue" disabled />
        </div>
        <div class="flex items-start gap-6">
          <div class="grid justify-items-center gap-2">
            <span class="text-sm text-fg-muted">Vertical hue</span
            ><SbColorSlider v-model="paint" channel="hue" orientation="vertical" />
          </div>
          <div class="grid justify-items-center gap-2">
            <span class="text-sm text-fg-muted">Vertical alpha</span
            ><SbColorSlider v-model="dye" channel="alpha" orientation="vertical" />
          </div>
        </div>
      </section>

      <section id="color-field" class="min-w-0 space-y-4">
        <h3 class="font-display text-2xl font-semibold">Color fields</h3>
        <label class="grid gap-2 text-sm text-fg-muted"
          >Paint hex (small)<SbColorField v-model="paint" size="sm" label="Paint hex"
        /></label>
        <label class="grid gap-2 text-sm text-fg-muted"
          >Dye hex (medium)<SbColorField v-model="dye" label="Dye hex"
        /></label>
        <label class="grid gap-2 text-sm text-fg-muted"
          >Hue channel (large)<SbColorField
            v-model="paint"
            channel="hue"
            size="lg"
            label="Paint hue"
        /></label>
        <label class="grid gap-2 text-sm text-fg-muted"
          >Opacity channel<SbColorField v-model="dye" channel="alpha" label="Dye opacity"
        /></label>
        <label class="grid gap-2 text-sm text-fg-muted"
          >Invalid value<SbColorField
            :model-value="paint"
            invalid
            label="Invalid paint"
            aria-describedby="paint-error"
        /></label>
        <p id="paint-error" class="text-sm text-danger">
          This paint is unavailable for the selected vehicle. Choose another color.
        </p>
        <label class="grid gap-2 text-sm text-fg-muted"
          >Disabled<SbColorField :model-value="paint" disabled label="Locked paint value"
        /></label>
        <label class="grid gap-2 text-sm text-fg-muted"
          >Read-only<SbColorField :model-value="paint" readonly label="Current paint value"
        /></label>
      </section>

      <div class="min-w-0 space-y-10">
        <section id="color-swatch" class="space-y-4">
          <h3 class="font-display text-2xl font-semibold">Color swatches</h3>
          <div
            v-for="shape in ['rounded', 'square'] as const"
            :key="shape"
            class="flex flex-wrap items-center gap-4"
          >
            <span class="w-20 text-sm capitalize text-fg-muted">{{ shape }}</span>
            <SbColorSwatch
              v-for="size in ['sm', 'md', 'lg'] as const"
              :key="size"
              :color="paint"
              :shape="shape"
              :size="size"
              :label="`${size} ${shape} paint`"
            />
          </div>
          <div class="flex items-center gap-4">
            <SbColorSwatch :color="dye" size="lg" label="Translucent dye" /><SbColorSwatch
              color="#00000000"
              size="lg"
              label="Transparent"
            /><span class="text-sm text-fg-muted">Alpha / transparent</span>
          </div>
        </section>
        <section id="color-swatch-picker" class="space-y-4">
          <h3 class="font-display text-2xl font-semibold">Neon sign presets</h3>
          <SbColorSwatchPicker v-model="neon" aria-label="Neon sign presets">
            <SbColorSwatchPickerItem
              v-for="preset in presets"
              :key="preset.value"
              :value="preset.value"
              :label="preset.label"
            />
          </SbColorSwatchPicker>
          <output class="block text-sm text-fg-muted" aria-label="Neon sign value">{{
            neon
          }}</output>
          <span class="block text-sm text-fg-muted">Disabled presets</span>
          <SbColorSwatchPicker :model-value="neon" disabled aria-label="Locked neon presets">
            <SbColorSwatchPickerItem
              v-for="preset in presets"
              :key="preset.value"
              :value="preset.value"
              :label="preset.label"
              shape="square"
            />
          </SbColorSwatchPicker>
        </section>
      </div>
    </div>
  </div>
</template>
