import type { AccentName, FlavorName, FlavorPreference, ThemeName } from '../types'

export interface FlavorMeta<Id extends FlavorName = FlavorName> {
  readonly id: Id
  readonly label: string
  readonly dark: boolean
}

/**
 * Flavor metadata, duplicated from `@static-bloom/palette` on purpose: the Vue package
 * only needs ids, labels and the dark flag, and must not pull the palette data in.
 */
export const flavors = [
  { id: 'dusk', label: 'Dusk', dark: true },
  { id: 'midnight', label: 'Midnight', dark: true },
  { id: 'blackout', label: 'Blackout', dark: true },
  { id: 'daybreak', label: 'Daybreak', dark: false },
] as const satisfies readonly FlavorMeta[]

export const flavorNames: readonly FlavorName[] = flavors.map((flavor) => flavor.id)
export const flavorPreferences: readonly FlavorPreference[] = ['auto', ...flavorNames]

export const accentNames: readonly AccentName[] = [
  'plasma',
  'laser',
  'ember',
  'sodium',
  'halogen',
  'acid',
  'coolant',
  'frost',
  'ion',
  'ultraviolet',
  'orchid',
  'chrome',
]

export function isFlavorName(value: unknown): value is FlavorName {
  return typeof value === 'string' && flavorNames.some((name) => name === value)
}

export function isFlavorPreference(value: unknown): value is FlavorPreference {
  return typeof value === 'string' && flavorPreferences.some((choice) => choice === value)
}

export function isAccentName(value: unknown): value is AccentName {
  return typeof value === 'string' && accentNames.some((name) => name === value)
}

export function isDarkFlavor(flavor: FlavorName): boolean {
  return flavors.some((meta) => meta.id === flavor && meta.dark)
}

export function themeOf(flavor: FlavorName): ThemeName {
  return isDarkFlavor(flavor) ? 'dark' : 'light'
}
