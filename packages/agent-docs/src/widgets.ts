/* Adapt the site widgets' data to Markdown without running or parsing their HTML templates. */
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { createTV } from 'tailwind-variants/config'
import { evaluateWidgetModule, widgetData } from './widget-source.ts'
import { cell, code, table } from './markdown.ts'
import type { WidgetRenderer } from './mdx.ts'
import type { ColorName, Flavor, FlavorName } from '../../palette/src/index.ts'

type Palette = typeof import('../../palette/src/index.ts')
type PaletteHelpers = typeof import('../../../apps/docs/src/lib/palette.ts')

export const repoRoot = path.resolve(import.meta.dirname, '../../..')
const components = path.join(repoRoot, 'apps/docs/src/components')

const load = async (relative: string): Promise<unknown> =>
  import(pathToFileURL(path.join(repoRoot, relative)).href)

const isFlavor = (palette: Palette, name: string | undefined): name is FlavorName =>
  name !== undefined && Object.hasOwn(palette.flavors, name)

export async function createWidgets(packageName: string): Promise<WidgetRenderer> {
  const palette = (await load('packages/palette/dist/index.js')) as Palette
  const helpers = (await load('apps/docs/src/lib/palette.ts')) as PaletteHelpers
  const imports = new Map<string, unknown>([
    ['@static-bloom/palette', palette],
    ['../lib/palette', helpers],
    ['./palette', helpers],
  ])
  const gate = evaluateWidgetModule<typeof import('../../../apps/docs/src/lib/contrast-gate.ts')>(
    readFileSync(path.join(repoRoot, 'apps/docs/src/lib/contrast-gate.ts'), 'utf8'),
    imports,
  )
  imports.set('../lib/contrast-gate', gate)
  if (packageName === 'tailwind') {
    const merge = (await load(
      'packages/tailwind/dist/merge.js',
    )) as typeof import('../../tailwind/src/merge.ts')
    const tvModule = evaluateWidgetModule<typeof import('../../vue/src/utils/tv.ts')>(
      readFileSync(path.join(repoRoot, 'packages/vue/src/utils/tv.ts'), 'utf8'),
      new Map<string, unknown>([
        ['tailwind-variants/config', { createTV }],
        ['@static-bloom/tailwind/merge', merge],
      ]),
    )
    imports.set('@static-bloom/tailwind/merge', merge)
    imports.set('@static-bloom/vue', tvModule)
  }
  const { accentNames, flavorEntries, flavors, neutralNames } = palette
  const { colorRoles, contrastLevel, formatOklch, formatRatio, formatRgb, paletteKey, paletteVar } =
    helpers
  const hex = (flavor: Flavor, name: ColorName): string => code(flavor.colors[name].hex)

  const readWidget = <T>(
    name: string,
    exports: string,
    props?: Readonly<Record<string, string>>,
  ): T =>
    widgetData<T>(path.join(components, name + '.astro'), {
      names: exports,
      imports,
      ...(props === undefined ? {} : { props }),
    })

  return (name, context) => {
    switch (name) {
      case 'PaletteTable': {
        const flavor = context.attr('flavor')
        if (!isFlavor(palette, flavor)) throw new Error('PaletteTable: unknown flavor ' + flavor)
        const { rows } = readWidget<{
          rows: readonly {
            color: Flavor['colors'][ColorName]
            cssVar: string
            role: string
            ratio?: number
          }[]
        }>(name, 'rows', { flavor })
        return table(
          ['Color', 'CSS variable', 'Role', 'Hex', 'RGB', 'OKLCH', 'Contrast vs base'],
          rows.map(({ color, cssVar, role, ratio }) => [
            color.label,
            code(cssVar),
            cell(role),
            code(color.hex),
            formatRgb(color.rgb),
            code(formatOklch(color.oklch)),
            ratio === undefined ? 'base' : formatRatio(ratio) + ' ' + contrastLevel(ratio),
          ]),
        )
      }
      case 'TokenTable': {
        const { roles } = readWidget<{ roles: [string, ColorName][] }>(name, 'roles')
        return table(
          ['CSS variable', 'Tailwind key', 'Palette', ...flavorEntries.map((f) => f.name)],
          roles.map(([role, color]) => [
            code('--sb-' + role),
            code(role),
            code(color),
            ...flavorEntries.map((f) => hex(f, color)),
          ]),
        )
      }
      case 'AccentTable': {
        const { rows, dark, light } = readWidget<{
          rows: readonly { name: ColorName; intents: string[] }[]
          dark: Flavor
          light: Flavor
        }>(name, 'rows, dark, light')
        return table(
          ['Accent', 'Meaning', 'Roles', 'CSS variable', 'Tailwind key', dark.name, light.name],
          rows.map(({ name: color, intents }) => [
            code(color),
            cell(colorRoles[color]),
            intents.map(code).join(', '),
            code(paletteVar(color)),
            code(paletteKey(color)),
            hex(dark, color),
            hex(light, color),
          ]),
        )
      }
      case 'SyntaxTable': {
        const { rows, scopes } = readWidget<{
          rows: readonly {
            role: string
            color: ColorName
            value: string
            fontStyle?: string
            fill: boolean
          }[]
          scopes: readonly { id: FlavorName; label: string }[]
        }>(name, 'rows, scopes')
        return table(
          ['Role', 'Palette', 'CSS value', 'Style', ...scopes.map((scope) => scope.label)],
          rows.map(({ role, color, value, fontStyle, fill }) => [
            code(role),
            code(color),
            code(value),
            fontStyle ?? (fill ? 'fill' : ''),
            ...scopes.map(({ id }) => hex(flavors[id], color)),
          ]),
        )
      }
      case 'ContrastGate': {
        const { rows, separation } = readWidget<{
          rows: readonly {
            rule: (typeof gate.gateRules)[number]
            results: readonly { result: ReturnType<typeof gate.evaluateRule> }[]
          }[]
          separation: readonly { closest: ReturnType<typeof helpers.closestAccents> }[]
        }>(name, 'rows, separation')
        return table(
          ['Rule', 'Minimum', ...flavorEntries.map((f) => f.name)],
          [
            ...rows.map(({ rule, results }) => {
              return [
                code(rule.foreground) + ' on ' + rule.background,
                rule.min.toFixed(1) + ':1',
                ...results.map(
                  ({ result }) =>
                    formatRatio(result.ratio) +
                    ' ' +
                    (result.pass ? 'pass' : 'fail') +
                    ' (' +
                    result.foreground +
                    ' on ' +
                    result.background +
                    ')',
                ),
              ]
            }),
            [
              'Closest accent pair (ΔE_OK)',
              '0.06',
              ...separation.map(
                ({ closest }) =>
                  closest.distance.toFixed(3) +
                  ' ' +
                  (closest.distance >= 0.06 ? 'pass' : 'fail') +
                  ' (' +
                  closest.a +
                  ' / ' +
                  closest.b +
                  ')',
              ),
            ],
          ],
        )
      }
      case 'TailwindColorKeys': {
        const { groups } = readWidget<{
          groups: readonly { group: string; keys: readonly { key: string; value: string }[] }[]
        }>(name, 'groups')
        return table(
          ['Group', 'Key', 'Value'],
          groups.flatMap(({ group, keys }) =>
            keys.map(({ key, value }) => [group, code(key), code(value)]),
          ),
        )
      }
      case 'MergeExamples': {
        const { rows } = readWidget<{ rows: readonly { call: string; result: string }[] }>(
          name,
          'rows',
        )
        return table(
          ['Call', 'Result'],
          rows.map(({ call, result }) => [code(call), code("'" + result + "'")]),
        )
      }
      case 'TvExample': {
        const { rows } = readWidget<{ rows: readonly { call: string; classes: string }[] }>(
          name,
          'rows',
        )
        return table(
          ['Call', 'Rendered label', 'Classes'],
          rows.map(({ call, classes }) => [code(call), 'wanted', code(classes)]),
        )
      }
      case 'PaletteStrip':
        return table(
          ['Flavor', 'Neutrals (crust to text)', 'Accents'],
          flavorEntries.map((f) => [
            '[' + f.name + '](#' + f.id + ')',
            neutralNames.map((n) => hex(f, n)).join(' · '),
            accentNames.map((n) => hex(f, n)).join(' · '),
          ]),
        )
      case 'FlavorStrip': {
        const { taglines } = readWidget<{ taglines: Record<FlavorName, string> }>(name, 'taglines')
        return table(
          ['Flavor', 'Theme', 'Description'],
          flavorEntries.map((f) => [code(f.id), helpers.themeOf(f), cell(taglines[f.id])]),
        )
      }
      default:
        return undefined
    }
  }
}
