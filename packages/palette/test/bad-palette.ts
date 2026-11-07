import { palette } from '../src/palette.ts'
import type { Palette } from '../scripts/gate.ts'

export const badPalette = {
  ...palette,
  midnight: {
    ...palette.midnight,
    text: palette.midnight.base,
    subtext1: palette.midnight.base,
    subtext0: palette.midnight.base,
    overlay2: palette.midnight.base,
    overlay1: palette.midnight.base,
    overlay0: palette.midnight.base,
    plasma: palette.midnight.crust,
    laser: '#ff003c',
    ember: palette.midnight.sodium,
  },
} satisfies Palette
