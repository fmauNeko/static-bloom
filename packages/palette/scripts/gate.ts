import { differenceEuclidean, wcagContrast } from 'culori'
import { calcAPCA } from 'apca-w3'
import { accentNames, colorNames } from '../src/palette.ts'
import type { ColorName, FlavorName } from '../src/palette.ts'
import { identityRules } from './identity.ts'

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
    }
    for (const { rule, colors: compared, references, minimum, level, darkOnly } of identityRules) {
      if (darkOnly && flavor === 'daybreak') continue
      for (const name of compared) {
        for (const [label, reference] of Object.entries(references)) {
          const actual = distance(colors[name], reference)
          if (actual >= minimum) continue
          const finding = {
            flavor,
            rule,
            pair: `${name}/${label === reference ? reference : `${label} ${reference}`}`,
            actual,
            minimum,
          }
          ;(level === 'fail' ? failures : advisories).push(finding)
        }
      }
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
