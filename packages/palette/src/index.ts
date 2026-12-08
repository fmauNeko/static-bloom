import { converter } from 'culori'
import { accentNames, colorNames, palette } from './palette.ts'
import type { ColorName, FlavorName } from './palette.ts'

export { neutralNames, accentNames, colorNames, defaultFlavor } from './palette.ts'
export type { NeutralName, AccentName, ColorName, DarkFlavorName, FlavorName } from './palette.ts'
export { semanticRoles, syntaxRoles } from './roles.ts'

export type ColorFormat = {
  readonly name: ColorName
  readonly label: string
  readonly order: number
  readonly accent: boolean
  readonly hex: string
  readonly rgb: { readonly r: number; readonly g: number; readonly b: number }
  readonly hsl: { readonly h: number; readonly s: number; readonly l: number }
  readonly oklch: { readonly l: number; readonly c: number; readonly h: number }
}
export type Flavor = {
  readonly id: FlavorName
  readonly name: string
  readonly order: number
  readonly dark: boolean
  readonly colors: Readonly<Record<ColorName, ColorFormat>>
  readonly onAccent: ColorName
}
const rgb = converter('rgb')
const hsl = converter('hsl')
const oklch = converter('oklch')

function makeFlavor(id: FlavorName, order: number): Flavor {
  const entries = colorNames.map((name, colorOrder) => {
    const hex = palette[id][name]
    const r = rgb(hex)
    const h = hsl(hex)
    const o = oklch(hex)
    if (!r || !h || !o) throw new TypeError(`Invalid frozen palette hex: ${hex}`)
    return [
      name,
      {
        name,
        label: (name.charAt(0).toUpperCase() + name.slice(1)).replace(/(\d)/, ' $1'),
        order: colorOrder,
        accent: accentNames.some((accent) => accent === name),
        hex,
        rgb: { r: Math.round(r.r * 255), g: Math.round(r.g * 255), b: Math.round(r.b * 255) },
        hsl: { h: h.h ?? 0, s: h.s, l: h.l },
        oklch: { l: o.l, c: o.c, h: o.h ?? 0 },
      },
    ] as const
  })
  // Object.fromEntries cannot preserve the exhaustive tuple keys; construct the record explicitly.
  const colors = Object.fromEntries(entries)
  const get = (name: ColorName): ColorFormat => {
    const color = colors[name]
    if (!color) throw new TypeError(`Missing frozen color: ${name}`)
    return color
  }
  return {
    id,
    name: id.charAt(0).toUpperCase() + id.slice(1),
    order,
    dark: id !== 'daybreak',
    onAccent: id === 'daybreak' ? 'base' : 'crust',
    colors: {
      crust: get('crust'),
      mantle: get('mantle'),
      base: get('base'),
      surface0: get('surface0'),
      surface1: get('surface1'),
      surface2: get('surface2'),
      overlay0: get('overlay0'),
      overlay1: get('overlay1'),
      overlay2: get('overlay2'),
      subtext0: get('subtext0'),
      subtext1: get('subtext1'),
      text: get('text'),
      plasma: get('plasma'),
      laser: get('laser'),
      ember: get('ember'),
      sodium: get('sodium'),
      halogen: get('halogen'),
      acid: get('acid'),
      coolant: get('coolant'),
      frost: get('frost'),
      ion: get('ion'),
      ultraviolet: get('ultraviolet'),
      orchid: get('orchid'),
      chrome: get('chrome'),
    },
  }
}

export const flavors = {
  dusk: makeFlavor('dusk', 0),
  midnight: makeFlavor('midnight', 1),
  blackout: makeFlavor('blackout', 2),
  daybreak: makeFlavor('daybreak', 3),
} as const
export const flavorEntries = Object.values(flavors)
