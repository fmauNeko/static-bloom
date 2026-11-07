import { readFileSync } from 'node:fs'
import { formatHex } from 'culori'
import { expect, test } from 'vitest'
import * as source from '../src/index.ts'
import * as built from '../dist/index.js'
import { palette } from '../src/palette.ts'

const css = readFileSync(new URL('../dist/css/palette.css', import.meta.url), 'utf8')
const blocks = [...css.matchAll(/([^{}]+)\{([^{}]+)\}/g)].map((match) => ({
  selector: match[1]?.trim(),
  declarations: Object.fromEntries(
    (match[2] ?? '')
      .split(';')
      .filter((line) => line.includes(':'))
      .map((line) => {
        const [name, ...value] = line.split(':')
        return [name?.trim(), value.join(':').trim()]
      }),
  ),
}))

test('generated JSON and JavaScript equal the complete TypeScript export', () => {
  const json: unknown = JSON.parse(
    readFileSync(new URL('../dist/palette.json', import.meta.url), 'utf8'),
  )
  const exports = Object.fromEntries(Object.entries(source))
  expect(json).toEqual(exports)
  expect(Object.fromEntries(Object.entries(built))).toEqual(exports)
})

test('public palette contains four ordered flavors with 24 canonical colors each', () => {
  expect(
    source.flavorEntries.map(({ id, name, order, dark, onAccent }) => ({
      id,
      name,
      order,
      dark,
      onAccent,
    })),
  ).toEqual([
    { id: 'dusk', name: 'Dusk', order: 0, dark: true, onAccent: 'crust' },
    { id: 'midnight', name: 'Midnight', order: 1, dark: true, onAccent: 'crust' },
    { id: 'blackout', name: 'Blackout', order: 2, dark: true, onAccent: 'crust' },
    { id: 'daybreak', name: 'Daybreak', order: 3, dark: false, onAccent: 'base' },
  ])
  expect(source.neutralNames).toHaveLength(12)
  expect(source.accentNames).toHaveLength(12)
  for (const flavor of source.flavorEntries) {
    expect(Object.keys(flavor.colors)).toEqual(source.colorNames)
    expect(Object.keys(flavor.colors)).toHaveLength(24)
    for (const [order, name] of source.colorNames.entries()) {
      const color = flavor.colors[name]
      expect(color).toMatchObject({
        name,
        order,
        label: (name.charAt(0).toUpperCase() + name.slice(1)).replace(/(\d)/, ' $1'),
        accent: order >= 12,
        hex: palette[flavor.id][name],
      })
    }
  }
})

test.each(['rgb', 'hsl', 'oklch'] as const)(
  '%s round-trips to canonical hex for all 96 colors',
  (mode) => {
    for (const flavor of source.flavorEntries)
      for (const color of Object.values(flavor.colors)) {
        const converted =
          mode === 'rgb'
            ? formatHex({ mode, r: color.rgb.r / 255, g: color.rgb.g / 255, b: color.rgb.b / 255 })
            : mode === 'hsl'
              ? formatHex({ mode, ...color.hsl })
              : formatHex({ mode, ...color.oklch })
        expect(converted, `${flavor.id}/${color.name}/${mode}`).toBe(color.hex)
      }
  },
)

test('dark flavors share every accent hex', () => {
  for (const name of source.accentNames) {
    expect(source.flavors.dusk.colors[name].hex).toBe(source.flavors.midnight.colors[name].hex)
    expect(source.flavors.blackout.colors[name].hex).toBe(source.flavors.midnight.colors[name].hex)
  }
})

test.each(source.flavorEntries)(
  '$id neutral ramps keep their documented lightness direction',
  (flavor) => {
    const ramps = flavor.dark
      ? [source.neutralNames]
      : [
          ['crust', 'mantle', 'base'] as const,
          [
            'text',
            'subtext1',
            'subtext0',
            'overlay2',
            'overlay1',
            'overlay0',
            'surface2',
            'surface1',
            'surface0',
            'mantle',
            'base',
          ] as const,
        ]
    for (const ramp of ramps)
      for (const [index, name] of ramp.entries()) {
        const next = ramp[index + 1]
        if (next) expect(flavor.colors[name].oklch.l).toBeLessThan(flavor.colors[next].oklch.l)
      }
  },
)

test('combined CSS has four scoped flavors, midnight default, layered light fallback', () => {
  expect(css.trim().startsWith('@layer theme {')).toBe(true)
  expect([...css.matchAll(/\[data-flavor=/g)]).toHaveLength(4)
  // The :root default ties with [data-flavor] on specificity, so it must precede every explicit
  // flavor block; otherwise <html data-flavor="dusk"> would keep the midnight values.
  expect(blocks.map(({ selector }) => selector)).toEqual([
    ':root, [data-flavor="midnight"]',
    '[data-flavor="dusk"]',
    '[data-flavor="blackout"]',
    '[data-flavor="daybreak"]',
    ':root:not([data-flavor])',
  ])
  expect(css).toMatch(
    /@media\s*\(prefers-color-scheme:\s*light\)\s*\{\s*:root:not\(\[data-flavor\]\)/,
  )
  const light = blocks.find(({ selector }) => selector === '[data-flavor="daybreak"]')
  const fallback = blocks.find(({ selector }) => selector === ':root:not([data-flavor])')
  expect(fallback?.declarations).toEqual(light?.declarations)
})

test.each(source.flavorEntries)(
  '$id CSS declares canonical variables, on-accent and color-scheme',
  (flavor) => {
    const block = blocks.find(({ selector }) => selector?.includes(`[data-flavor="${flavor.id}"]`))
    const expected = {
      'color-scheme': flavor.dark ? 'dark' : 'light',
      ...Object.fromEntries(
        source.colorNames.map((name) => [
          `--sb-${name.replace(/(\d)/, '-$1')}`,
          flavor.colors[name].hex,
        ]),
      ),
      '--sb-on-accent': `var(--sb-${flavor.onAccent})`,
      '--sb-flavor-dark': flavor.dark ? '1' : '0',
    }
    expect(block?.declarations).toEqual(expected)
    const standalone = readFileSync(
      new URL(`../dist/css/${flavor.id}.css`, import.meta.url),
      'utf8',
    )
    expect(standalone.trim().startsWith('@layer theme {')).toBe(true)
    expect(standalone).not.toContain('[data-flavor')
    expect(standalone).toContain(':root {')
    for (const [name, value] of Object.entries(expected))
      expect(standalone).toContain(`${name}: ${value};`)
  },
)

test('semantic role data maps exactly the public color tokens', () => {
  expect(source.semanticRoles).toEqual({
    canvas: 'base',
    'canvas-subtle': 'mantle',
    'canvas-sunken': 'crust',
    panel: 'surface0',
    'panel-hover': 'surface1',
    'panel-active': 'surface2',
    fg: 'text',
    'fg-muted': 'subtext1',
    'fg-subtle': 'subtext0',
    'fg-faint': 'overlay2',
    'fg-disabled': 'overlay1',
    line: 'overlay0',
    'line-strong': 'overlay1',
    'line-bright': 'overlay2',
    primary: 'plasma',
    secondary: 'ultraviolet',
    info: 'ion',
    success: 'acid',
    warning: 'sodium',
    danger: 'laser',
    ring: 'plasma',
    link: 'plasma',
  })
})

test('syntax role data preserves contract colors, comment italics and editor treatments', () => {
  const groups = {
    ultraviolet: ['keyword', 'selection'],
    orchid: ['storage', 'modifier', 'decorator'],
    acid: ['string', 'inserted'],
    sodium: ['number', 'constant', 'changed'],
    ember: ['boolean', 'null', 'parameter'],
    ion: ['function', 'method', 'markup-link'],
    halogen: ['type', 'class', 'interface', 'enum', 'namespace'],
    text: ['variable'],
    frost: ['property'],
    plasma: ['tag', 'escape', 'markup-heading'],
    coolant: ['attribute', 'operator', 'regex'],
    overlay2: ['punctuation', 'comment'],
    laser: ['deleted'],
    crust: ['editor-bg'],
    surface0: ['line-highlight'],
  }
  const expected = Object.fromEntries(
    Object.entries(groups).flatMap(([color, roles]) =>
      roles.map((role) => [
        role,
        {
          color,
          ...(role === 'comment' ? { fontStyle: 'italic' } : {}),
          ...(role === 'selection' ? { opacity: 0.3 } : {}),
        },
      ]),
    ),
  )
  expect(source.syntaxRoles).toEqual(expected)
})
