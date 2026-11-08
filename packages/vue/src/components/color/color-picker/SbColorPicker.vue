<script setup lang="ts">
import { computed, ref, type HTMLAttributes } from 'vue'
import { X } from '@lucide/vue'
import {
  PopoverRoot,
  PopoverTrigger,
  PopoverPortal,
  PopoverContent,
  PopoverClose,
  colorToString,
  normalizeColor,
  type Color,
  type ColorFormat,
} from 'reka-ui'
import { colorPicker } from '../../../theme/color-picker'
import { cn } from '../../../utils'
import SbColorArea from '../color-area/SbColorArea.vue'
import SbColorSlider from '../color-slider/SbColorSlider.vue'
import SbColorField from '../color-field/SbColorField.vue'
import SbColorSwatch from '../color-swatch/SbColorSwatch.vue'
import SbColorSwatchPicker from '../color-swatch-picker/SbColorSwatchPicker.vue'
import SbColorSwatchPickerItem from '../color-swatch-picker/SbColorSwatchPickerItem.vue'

defineOptions({ inheritAttrs: false })
export interface SbColorPreset {
  readonly value: string
  readonly label?: string
}
export interface SbColorPickerProps {
  readonly modelValue?: string | Color
  readonly defaultValue?: string | Color
  readonly format?: ColorFormat
  readonly label?: string
  readonly disabled?: boolean
  readonly presets?: readonly SbColorPreset[]
  readonly class?: HTMLAttributes['class']
  readonly open?: boolean
  readonly defaultOpen?: boolean
  readonly closeLabel?: string
}
const props = withDefaults(defineProps<SbColorPickerProps>(), {
  label: 'Choose color',
  format: 'hex',
  closeLabel: 'Close color picker',
  open: undefined,
})
const emits = defineEmits<{
  'update:modelValue': [value: string]
  'update:open': [value: boolean]
}>()
const internalColor = ref<string | Color>(
  props.defaultValue ?? { space: 'hsl', h: 0, s: 100, l: 50, alpha: 1 },
)
const model = computed(() => props.modelValue ?? internalColor.value)
const internalOpen = ref(props.defaultOpen ?? false)
const open = computed({
  get: () => props.open ?? internalOpen.value,
  set: (value: boolean) => {
    internalOpen.value = value
    emits('update:open', value)
  },
})
const value = computed(() => colorToString(normalizeColor(model.value), 'hex'))
function updateColor(color: string | Color): void {
  const formatted = colorToString(normalizeColor(color), props.format)
  internalColor.value = formatted
  emits('update:modelValue', formatted)
}
function selectPreset(color: unknown): void {
  // Reka's Listbox emits AcceptableValue; this single-selection picker supplies strings.
  if (typeof color === 'string') updateColor(color)
}
const ui = colorPicker()
</script>
<template>
  <PopoverRoot v-model:open="open">
    <PopoverTrigger
      v-bind="$attrs"
      :disabled="disabled"
      :aria-label="label"
      :class="ui.trigger({ class: cn(props.class) })"
    >
      <SbColorSwatch :color="value" size="sm" />
      <slot :value="value">{{ label }}</slot>
    </PopoverTrigger>
    <PopoverPortal>
      <PopoverContent
        :aria-label="label"
        :side-offset="8"
        align="start"
        :collision-padding="16"
        :class="ui.content()"
      >
        <div :class="ui.header()">
          <span :class="ui.title()">{{ label }}</span>
          <PopoverClose :aria-label="closeLabel" :class="ui.close()"
            ><X class="size-4" aria-hidden="true"
          /></PopoverClose>
        </div>
        <SbColorArea
          :model-value="value"
          color-space="hsb"
          x-channel="saturation"
          y-channel="brightness"
          :disabled="disabled"
          @update:model-value="updateColor"
        />
        <div :class="ui.label()">
          <span>Hue</span
          ><SbColorSlider
            :model-value="value"
            channel="hue"
            :disabled="disabled"
            @update:model-value="updateColor"
          />
        </div>
        <div :class="ui.label()">
          <span>Opacity</span
          ><SbColorSlider
            :model-value="value"
            channel="alpha"
            :disabled="disabled"
            @update:model-value="updateColor"
          />
        </div>
        <label :class="ui.label()"
          ><span>Color value</span
          ><SbColorField
            :model-value="value"
            :disabled="disabled"
            @update:model-value="updateColor"
        /></label>
        <SbColorSwatchPicker
          v-if="presets?.length"
          :model-value="value"
          aria-label="Color presets"
          :disabled="disabled"
          @update:model-value="selectPreset"
        >
          <SbColorSwatchPickerItem
            v-for="preset in presets"
            :key="preset.value"
            :value="preset.value"
            :label="preset.label"
          />
        </SbColorSwatchPicker>
      </PopoverContent>
    </PopoverPortal>
  </PopoverRoot>
</template>
