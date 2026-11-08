import { accentNames } from '@static-bloom/palette'
import type { ColorName, Flavor } from '@static-bloom/palette'
import { contrastRatio } from './palette'

type Pair = readonly [foreground: ColorName, background: ColorName]

/** One WCAG row of the palette gate (`pnpm check:contrast`, design contract §2.4). */
export type GateRule = {
  readonly foreground: string
  readonly background: string
  readonly min: number
  readonly pairs: (flavor: Flavor) => readonly Pair[]
}

export type GateResult = {
  readonly ratio: number
  readonly foreground: ColorName
  readonly background: ColorName
  readonly pass: boolean
}

const every = (foreground: readonly ColorName[], background: readonly ColorName[]): Pair[] =>
  foreground.flatMap((fg) => background.map((bg): Pair => [fg, bg]))

const grounds = ['crust', 'mantle', 'base', 'surface0'] as const

export const gateRules: readonly GateRule[] = [
  {
    foreground: 'text',
    background: 'crust, mantle, base, surface0',
    min: 7,
    pairs: () => every(['text'], grounds),
  },
  {
    foreground: 'text',
    background: 'surface1, surface2',
    min: 4.5,
    pairs: () => every(['text'], ['surface1', 'surface2']),
  },
  {
    foreground: 'subtext1',
    background: 'crust, mantle, base, surface0',
    min: 4.5,
    pairs: () => every(['subtext1'], grounds),
  },
  {
    foreground: 'subtext0',
    background: 'crust, mantle, base',
    min: 4.5,
    pairs: () => every(['subtext0'], ['crust', 'mantle', 'base']),
  },
  {
    foreground: 'overlay2',
    background: 'base',
    min: 3,
    pairs: () => every(['overlay2'], ['base']),
  },
  {
    foreground: 'overlay1',
    background: 'base, mantle',
    min: 3,
    pairs: () => every(['overlay1'], ['base', 'mantle']),
  },
  {
    foreground: 'overlay0',
    background: 'base',
    min: 1.4,
    pairs: () => every(['overlay0'], ['base']),
  },
  {
    foreground: 'each accent',
    background: 'crust, mantle, base, surface0',
    min: 4.5,
    pairs: () => every(accentNames, grounds),
  },
  {
    foreground: 'on-accent',
    background: 'each accent',
    min: 4.5,
    pairs: (flavor) => every([flavor.onAccent], accentNames),
  },
]

/** The weakest pair decides the rule. */
export function evaluateRule(rule: GateRule, flavor: Flavor): GateResult {
  let weakest: GateResult | undefined
  for (const [foreground, background] of rule.pairs(flavor)) {
    const ratio = contrastRatio(flavor.colors[foreground].rgb, flavor.colors[background].rgb)
    if (weakest === undefined || ratio < weakest.ratio) {
      weakest = { ratio, foreground, background, pass: ratio >= rule.min }
    }
  }
  if (weakest === undefined)
    throw new RangeError(`Gate rule "${rule.foreground}" has no color pairs`)
  return weakest
}
