import { accentNames, flavorEntries } from '@static-bloom/palette'
import type { AccentName, DarkFlavorName, FlavorName } from '@static-bloom/palette'

export type FlavorPreference = 'auto' | FlavorName
export type StaticBloomOptions = {
  readonly flavors?: { readonly dark?: DarkFlavorName; readonly light?: 'daybreak' }
  readonly defaultFlavor?: FlavorPreference
  readonly accent?: AccentName
  readonly styles?: 'full' | 'tokens' | false
}
export type FlavorConfig = {
  readonly flavors: { readonly dark: DarkFlavorName; readonly light: 'daybreak' }
  readonly defaultFlavor: FlavorPreference
  readonly accent: AccentName
  readonly styles: 'full' | 'tokens' | false
}

export const FLAVOR_STORAGE_KEY = 'static-bloom:flavor'
export const FLAVOR_CHANGE_EVENT = 'static-bloom:flavor-change'
export const flavorIds: readonly FlavorName[] = flavorEntries.map((flavor) => flavor.id)
export const FLAVOR_IDS = flavorIds
export const darkFlavorIds: readonly FlavorName[] = flavorEntries
  .filter((flavor) => flavor.dark)
  .map((flavor) => flavor.id)

export class StaticBloomOptionsError extends TypeError {
  constructor(
    readonly option: string,
    readonly expected: string,
  ) {
    super(`@static-bloom/astro: ${option} must be ${expected}.`)
    this.name = 'StaticBloomOptionsError'
  }
}

export function isFlavorPreference(value: unknown): value is FlavorPreference {
  return value === 'auto' || flavorIds.some((id) => id === value)
}

function object(value: unknown, name: string): Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw new StaticBloomOptionsError(name, 'an object')
  }
  return Object.fromEntries(Object.entries(value))
}

export function normalizeOptions(options: unknown = {}): FlavorConfig {
  const input = object(options, 'options')
  for (const key of Object.keys(input)) {
    if (!['flavors', 'defaultFlavor', 'accent', 'styles'].includes(key)) {
      throw new StaticBloomOptionsError(
        key,
        'a recognized option (flavors, defaultFlavor, accent, styles)',
      )
    }
  }
  const selected = input['flavors'] === undefined ? {} : object(input['flavors'], 'flavors')
  for (const key of Object.keys(selected)) {
    if (key !== 'dark' && key !== 'light')
      throw new StaticBloomOptionsError(`flavors.${key}`, 'dark or light')
  }
  const dark = selected['dark'] === undefined ? 'midnight' : selected['dark']
  if (dark !== 'dusk' && dark !== 'midnight' && dark !== 'blackout') {
    throw new StaticBloomOptionsError('flavors.dark', 'dusk, midnight, or blackout')
  }
  const light = selected['light'] === undefined ? 'daybreak' : selected['light']
  if (light !== 'daybreak') throw new StaticBloomOptionsError('flavors.light', 'daybreak')
  const defaultFlavor = input['defaultFlavor'] === undefined ? 'auto' : input['defaultFlavor']
  if (!isFlavorPreference(defaultFlavor)) {
    throw new StaticBloomOptionsError('defaultFlavor', `auto or ${flavorIds.join(', ')}`)
  }
  const accent = input['accent'] === undefined ? 'plasma' : input['accent']
  const parsedAccent = accentNames.find((name) => name === accent)
  if (parsedAccent === undefined)
    throw new StaticBloomOptionsError('accent', accentNames.join(', '))
  const styles = input['styles'] === undefined ? 'full' : input['styles']
  if (styles !== 'full' && styles !== 'tokens' && styles !== false) {
    throw new StaticBloomOptionsError('styles', 'full, tokens, or false')
  }
  return { flavors: { dark, light }, defaultFlavor, accent: parsedAccent, styles }
}
