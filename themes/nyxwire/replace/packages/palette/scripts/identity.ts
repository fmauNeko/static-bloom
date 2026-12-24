import type { ColorName } from '../src/palette.ts'

/** Colors the theme keeps its distance from, in delta E_OK, so that it stays recognizable. */
export type IdentityRule = {
  readonly rule: string
  /** The palette colors compared with every reference. */
  readonly colors: readonly ColorName[]
  /** Hex values by the label a finding shows. */
  readonly references: Readonly<Record<string, string>>
  readonly minimum: number
  /** `fail` fails the gate, `advise` only reports. */
  readonly level: 'fail' | 'advise'
  readonly darkOnly?: boolean
}

const references = {
  'Static Bloom Midnight': '#111629',
  'Static Bloom Dusk': '#2f2235',
  'Static Bloom Blackout': '#060910',
  'Static Bloom Daybreak': '#f9f5fa',
  'Catppuccin Mocha': '#1e1e2e',
  'Catppuccin Macchiato': '#24273a',
  'Catppuccin Frappe': '#303446',
  'Catppuccin Latte': '#eff1f5',
  'Rose Pine': '#191724',
  'Rose Pine Moon': '#232136',
  'Rose Pine Dawn': '#faf4ed',
  'Tokyo Night': '#1a1b26',
  Dracula: '#282a36',
  Synthwave84: '#262335',
  'Night Owl': '#011627',
  Nord: '#2e3440',
}

export const identityRules: readonly IdentityRule[] = [
  { rule: 'identity', colors: ['base'], references, minimum: 0.03, level: 'fail' },
  { rule: 'theme-proximity', colors: ['base'], references, minimum: 0.045, level: 'advise' },
]
