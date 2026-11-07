import { differenceEuclidean, wcagContrast } from 'culori'
import { calcAPCA } from 'apca-w3'
import { accentNames, colorNames } from '../src/palette.ts'
import type { ColorName, FlavorName } from '../src/palette.ts'

export type Palette = Readonly<Record<FlavorName, Readonly<Record<ColorName, string>>>>
export type Finding = {
  readonly flavor: FlavorName
  readonly rule: string
  readonly pair: string
  readonly actual: number
  readonly minimum: number
}
export type Row = {
  readonly flavor: FlavorName
  readonly name: ColorName
  readonly hex: string
  readonly ratio: number
  readonly lc: number
}
export const flavorNames = ['dusk', 'midnight', 'blackout', 'daybreak'] as const
const gameReferences = [
  '#ff003c',
  '#f75049',
  '#fcee0a',
  '#f3e600',
  '#5ef6ff',
  '#00f0ff',
  '#02d7f2',
] as const
const brandReferences = ['#22d8e2', '#00f7fc', '#ff5964'] as const
const themeReferences = {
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
} as const
const distance = differenceEuclidean('oklab')
const backgrounds = ['crust', 'mantle', 'base', 'surface0'] as const

/** Contract 2.4. No output, mutation of inputs, or rounded comparisons. */
export function evaluatePalette(palette: Palette) {
  const failures: Finding[] = []
  const advisories: Finding[] = []
  const rows: Row[] = []
  for (const flavor of flavorNames) {
    const colors = palette[flavor]
    const contrast = (foreground: ColorName, background: ColorName, minimum: number) => {
      const actual = wcagContrast(colors[foreground], colors[background])
      if (actual < minimum)
        failures.push({
          flavor,
          rule: `${accentNames.some((name) => name === foreground) ? 'accent' : foreground}-contrast`,
          pair: `${foreground}/${background}`,
          actual,
          minimum,
        })
    }
    for (const bg of backgrounds) {
      contrast('text', bg, 7)
      contrast('subtext1', bg, 4.5)
      for (const accent of accentNames) contrast(accent, bg, 4.5)
    }
    for (const bg of ['surface1', 'surface2'] as const) contrast('text', bg, 4.5)
    for (const bg of ['crust', 'mantle', 'base'] as const) contrast('subtext0', bg, 4.5)
    contrast('overlay2', 'base', 3)
    contrast('overlay1', 'base', 3)
    contrast('overlay1', 'mantle', 3)
    contrast('overlay0', 'base', 1.4)
    for (const [index, accent] of accentNames.entries()) {
      const actual = wcagContrast(colors[flavor === 'daybreak' ? 'base' : 'crust'], colors[accent])
      if (actual < 4.5)
        failures.push({
          flavor,
          rule: 'onAccent-contrast',
          pair: `onAccent/${accent}`,
          actual,
          minimum: 4.5,
        })
      for (const other of accentNames.slice(index + 1)) {
        const actual = distance(colors[accent], colors[other])
        if (actual < 0.06)
          failures.push({
            flavor,
            rule: 'accent-distance',
            pair: `${accent}/${other}`,
            actual,
            minimum: 0.06,
          })
      }
      if (flavor !== 'daybreak')
        for (const reference of gameReferences) {
          const actual = distance(colors[accent], reference)
          if (actual < 0.07)
            failures.push({
              flavor,
              rule: 'game-identity',
              pair: `${accent}/${reference}`,
              actual,
              minimum: 0.07,
            })
        }
      for (const reference of brandReferences) {
        const actual = distance(colors[accent], reference)
        if (actual < 0.03)
          advisories.push({
            flavor,
            rule: 'brand-proximity',
            pair: `${accent}/${reference}`,
            actual,
            minimum: 0.03,
          })
      }
    }
    for (const [name, reference] of Object.entries(themeReferences)) {
      const actual = distance(colors.base, reference)
      if (actual < 0.03)
        advisories.push({
          flavor,
          rule: 'theme-proximity',
          pair: `base/${name} ${reference}`,
          actual,
          minimum: 0.03,
        })
    }
    for (const name of colorNames)
      rows.push({
        flavor,
        name,
        hex: colors[name],
        ratio: wcagContrast(colors[name], colors.base),
        lc: calcAPCA(colors[name], colors.base),
      })
  }
  return { failures, advisories, rows }
}
