import { flavors } from '@static-bloom/palette'
import type { FlavorName } from '@static-bloom/palette'
import {
  FLAVOR_CHANGE_EVENT,
  FLAVOR_STORAGE_KEY,
  flavorIds,
  isFlavorPreference,
  normalizeOptions,
} from './options.js'
import type { FlavorConfig, FlavorPreference, StaticBloomOptions } from './options.js'

export type FlavorChangeDetail = {
  readonly flavor: FlavorPreference
  readonly resolved: FlavorName
  readonly theme: 'dark' | 'light'
}
export type FlavorController = {
  readonly getFlavor: () => FlavorPreference
  readonly setFlavor: (flavor: FlavorPreference) => void
  readonly resolve: () => FlavorName
}
declare global {
  interface Window {
    staticBloom?: FlavorController
  }
  interface DocumentEventMap {
    'static-bloom:flavor-change': CustomEvent<FlavorChangeDetail>
  }
}

export type FlavorRuntimeConfig = FlavorConfig & {
  readonly storageKey: string
  readonly changeEvent: string
  readonly palette: Readonly<Record<FlavorName, { readonly dark: boolean; readonly base: string }>>
}

export function resolveFlavor(
  stored: unknown,
  prefersLight: boolean,
  config: StaticBloomOptions = {},
): FlavorName {
  const options = normalizeOptions(config)
  const preference = isFlavorPreference(stored) ? stored : options.defaultFlavor
  return preference === 'auto'
    ? prefersLight
      ? options.flavors.light
      : options.flavors.dark
    : preference
}

// This function is stringified: all executable dependencies must remain inside it.
export function flavorRuntime(config: FlavorRuntimeConfig): void {
  const root = document.documentElement
  const media = matchMedia('(prefers-color-scheme: light)')
  const valid = (value: unknown): value is FlavorPreference =>
    value === 'auto' ||
    (typeof value === 'string' && Object.prototype.hasOwnProperty.call(config.palette, value))
  let stored: string | null = null
  try {
    stored = localStorage.getItem(config.storageKey)
  } catch (error) {
    if (!(error instanceof DOMException)) throw error
    // Disabled storage must not prevent the first paint from using the configured flavor.
  }
  let preference = valid(stored) ? stored : config.defaultFlavor
  const resolve = (): FlavorName =>
    preference === 'auto'
      ? media.matches
        ? config.flavors.light
        : config.flavors.dark
      : preference
  const apply = (): void => {
    const resolved = resolve()
    const theme = config.palette[resolved].dark ? 'dark' : 'light'
    root.setAttribute('data-flavor', resolved)
    root.setAttribute('data-theme', theme)
    root.setAttribute('data-accent', config.accent)
    root.style.colorScheme = theme
    for (const meta of document.querySelectorAll('meta[data-static-bloom-theme-color]')) {
      meta.setAttribute('content', config.palette[resolved].base)
      meta.removeAttribute('media')
    }
    document.dispatchEvent(
      new CustomEvent(config.changeEvent, { detail: { flavor: preference, resolved, theme } }),
    )
  }
  window.staticBloom = {
    getFlavor: () => preference,
    resolve,
    setFlavor(value) {
      if (!valid(value))
        throw new TypeError(
          'Static Bloom flavor must be auto, dusk, midnight, blackout, or daybreak.',
        )
      preference = value
      try {
        localStorage.setItem(config.storageKey, value)
      } catch (error) {
        if (!(error instanceof DOMException)) throw error
        // Keep the current document usable when persistence is blocked or its quota is full.
      }
      apply()
    },
  }
  media.addEventListener('change', () => {
    if (preference === 'auto') apply()
  })
  document.addEventListener('DOMContentLoaded', apply, { once: true })
  apply()
}

export function buildFlavorScript(config: StaticBloomOptions = {}): string {
  const palette = Object.fromEntries(
    flavorIds.map((id) => [id, { dark: flavors[id].dark, base: flavors[id].colors.base.hex }]),
  )
  const serialized = JSON.stringify({
    ...normalizeOptions(config),
    storageKey: FLAVOR_STORAGE_KEY,
    changeEvent: FLAVOR_CHANGE_EVENT,
    palette,
  }).replace(/</g, '\\u003c')
  return `(${flavorRuntime.toString()})(${serialized});`
}
