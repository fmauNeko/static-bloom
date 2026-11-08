import { reactive, shallowRef } from 'vue'
import { accentNames, type SbColorPreset, type SbDatePickerProps } from '@static-bloom/vue'

export const profile = {
  name: 'Kai Morrow',
  initials: 'KM',
  role: 'Courier',
  level: 12,
  xp: 7420,
  xpForNextLevel: 10_000,
} as const

export const questStep = 3

export const character = reactive({ spawn: 'apartment', paint: '' })

type DateValue = NonNullable<SbDatePickerProps['modelValue']>

/** Date values keep private class fields, which break inside a deep reactive proxy: shallow ref only. */
export const birthDate = shallowRef<DateValue | null>(null)

export function setBirthDate(date: DateValue | undefined): void {
  birthDate.value = date ?? null
}

/**
 * Vehicle paint presets are the 12 palette accents, read from the Midnight palette (shared by every
 * dark flavor) so a saved paint does not change with the UI flavor.
 */
export function paintPresets(): SbColorPreset[] {
  const probe = document.createElement('span')
  probe.dataset['flavor'] = 'midnight'
  document.body.append(probe)
  const style = getComputedStyle(probe)
  const presets = accentNames.map((name) => ({
    value: style.getPropertyValue(`--sb-${name}`).trim(),
    label: name.charAt(0).toUpperCase() + name.slice(1),
  }))
  probe.remove()
  return presets.filter((preset) => preset.value !== '')
}
