/**
 * Shared types for every `@static-bloom/vue` component family.
 * Keep this file data-free: constants live next to the code that owns them.
 */
export type { ClassValue } from '@static-bloom/tailwind/merge'
export type { VariantProps } from 'tailwind-variants'

/** Semantic intent — maps to the `bg-<intent>` / `text-on-<intent>` theme utilities. */
export type Intent = 'primary' | 'secondary' | 'neutral' | 'info' | 'success' | 'warning' | 'danger'

/** Component size scale shared by buttons, inputs, badges… (§3.5 of the contract). */
export type Size = 'xs' | 'sm' | 'md' | 'lg'

/** The 12 Static Bloom accents; `data-accent="<AccentName>"` swaps `--sb-primary`. */
export type AccentName =
  | 'plasma'
  | 'laser'
  | 'ember'
  | 'sodium'
  | 'halogen'
  | 'acid'
  | 'coolant'
  | 'frost'
  | 'ion'
  | 'ultraviolet'
  | 'orchid'
  | 'chrome'

export type DarkFlavorName = 'dusk' | 'midnight' | 'blackout'
export type LightFlavorName = 'daybreak'
export type FlavorName = DarkFlavorName | LightFlavorName
/** What a user can pick: a concrete flavor or `auto` (follow `prefers-color-scheme`). */
export type FlavorPreference = 'auto' | FlavorName
/** Resolved `data-theme` value; drives the Tailwind `dark:` / `light:` variants. */
export type ThemeName = 'dark' | 'light'

export interface SbOption {
  readonly value: string
  readonly label: string
  readonly disabled?: boolean
}

export interface SbColumn<Row> {
  readonly key: string
  readonly label: string
  readonly cell: (row: Row) => string | number
  readonly sortable?: boolean
  readonly compare?: (left: Row, right: Row) => number
}

export interface SbSort {
  readonly key: string
  readonly direction: 'ascending' | 'descending'
}
