import { accentNames } from '@static-bloom/palette'
import type { AccentName, ColorFormat, ColorName, Flavor } from '@static-bloom/palette'

export type Rgb = ColorFormat['rgb']
export type Theme = 'dark' | 'light'

/** `data-theme` value that belongs with a flavor's `data-flavor`. */
export function themeOf(flavor: Flavor): Theme {
  return flavor.dark ? 'dark' : 'light'
}

/** Numeric suffixes are hyphenated in CSS and Tailwind: surface0 -> surface-0. */
function hyphenate(name: ColorName): string {
  return name.replace(/(\d)$/, '-$1')
}

/** Palette custom property: surface0 -> --sb-surface-0. */
export function paletteVar(name: ColorName): string {
  return `--sb-${hyphenate(name)}`
}

/** Tailwind color key of a raw palette color: surface0 -> sb-surface-0. */
export function paletteKey(name: ColorName): string {
  return `sb-${hyphenate(name)}`
}

const linear = (channel: number): number => {
  const srgb = channel / 255
  return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4
}

/** WCAG 2.x relative luminance of an 8-bit sRGB color. */
export function relativeLuminance({ r, g, b }: Rgb): number {
  return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b)
}

/** WCAG 2.x contrast ratio between two colors, from 1 to 21. */
export function contrastRatio(a: Rgb, b: Rgb): number {
  const la = relativeLuminance(a)
  const lb = relativeLuminance(b)
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05)
}

/** Ratios are truncated, never rounded up, so a value shown as 4.50 always passes 4.5:1. */
export function formatRatio(ratio: number): string {
  return (Math.floor(ratio * 100) / 100).toFixed(2)
}

export type ContrastLevel = 'AAA' | 'AA' | 'AA large' | 'below 3:1'

export function contrastLevel(ratio: number): ContrastLevel {
  if (ratio >= 7) return 'AAA'
  if (ratio >= 4.5) return 'AA'
  if (ratio >= 3) return 'AA large'
  return 'below 3:1'
}

export function formatRgb({ r, g, b }: Rgb): string {
  return `${r} ${g} ${b}`
}

export function formatOklch({ l, c, h }: ColorFormat['oklch']): string {
  return `oklch(${(l * 100).toFixed(1)}% ${c.toFixed(3)} ${h.toFixed(1)})`
}

/** Euclidean OKLab distance (the palette gate's delta E_OK), from the frozen OKLCH data. */
export function deltaEOk(a: ColorFormat, b: ColorFormat): number {
  const lab = ({ oklch }: ColorFormat): readonly [number, number, number] => {
    const hue = (oklch.h * Math.PI) / 180
    return [oklch.l, oklch.c * Math.cos(hue), oklch.c * Math.sin(hue)]
  }
  const [l1, a1, b1] = lab(a)
  const [l2, a2, b2] = lab(b)
  return Math.hypot(l1 - l2, a1 - a2, b1 - b2)
}

/** What each palette color is for (palette README and design contract §2.2). */
export const colorRoles = {
  crust: 'Deepest background: app chrome, HUD backdrop, code',
  mantle: 'Secondary background: sidebars, nav, inputs',
  base: 'Main background',
  surface0: 'Raised fill: cards, menus, popovers',
  surface1: 'Hover fill',
  surface2: 'Active fill',
  overlay0: 'Decorative hairlines',
  overlay1: 'Component boundaries, input borders',
  overlay2: 'Icons, strong borders, comments',
  subtext0: 'Placeholders, tertiary text',
  subtext1: 'Secondary text',
  text: 'Primary text',
  plasma: 'Brand primary: links, focus',
  laser: 'Danger, errors, deletions',
  ember: 'Rose-coral: parameters, booleans',
  sodium: 'Warning; numbers and constants',
  halogen: 'Lamp yellow: types, highlights',
  acid: 'Success; strings',
  coolant: 'Aquamarine: operators, regex',
  frost: 'Ice blue: properties',
  ion: 'Info; functions',
  ultraviolet: 'Secondary; keywords',
  orchid: 'Lilac-pink: storage, decorators',
  chrome: 'Silver: neutral and metal badges',
} as const satisfies Record<ColorName, string>

export type AccentDistance = {
  readonly a: AccentName
  readonly b: AccentName
  readonly distance: number
}

/** Closest pair of accents inside one flavor (the gate requires at least 0.06). */
export function closestAccents(flavor: Flavor): AccentDistance {
  let closest: AccentDistance = { a: 'plasma', b: 'laser', distance: Number.POSITIVE_INFINITY }
  for (const [index, a] of accentNames.entries()) {
    for (const b of accentNames.slice(index + 1)) {
      const distance = deltaEOk(flavor.colors[a], flavor.colors[b])
      if (distance < closest.distance) closest = { a, b, distance }
    }
  }
  return closest
}
