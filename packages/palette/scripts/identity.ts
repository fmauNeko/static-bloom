import { accentNames } from '../src/palette.ts'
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

const byHex = (...hexes: string[]) => Object.fromEntries(hexes.map((hex) => [hex, hex]))

export const identityRules: readonly IdentityRule[] = [
  {
    rule: 'game-identity',
    colors: accentNames,
    // The UI colors of Cyberpunk 2077.
    references: byHex('#ff003c', '#f75049', '#fcee0a', '#f3e600', '#5ef6ff', '#00f0ff', '#02d7f2'),
    minimum: 0.07,
    level: 'fail',
    darkOnly: true,
  },
  {
    rule: 'brand-proximity',
    colors: accentNames,
    // The accents of OPEN//77.
    references: byHex('#22d8e2', '#00f7fc', '#ff5964'),
    minimum: 0.03,
    level: 'advise',
  },
  {
    rule: 'theme-proximity',
    colors: ['base'],
    references: {
      Synthwave84: '#262335',
      Dracula: '#282a36',
      'Tokyo Night': '#1a1b26',
      'Catppuccin Mocha': '#1e1e2e',
      'Catppuccin Macchiato': '#24273a',
      'Catppuccin Frappe': '#303446',
      'Rose Pine': '#191724',
      'Rose Pine Moon': '#232136',
      'One Dark': '#282c34',
      'Night Owl': '#011627',
      Nord: '#2e3440',
    },
    minimum: 0.03,
    level: 'advise',
  },
]
