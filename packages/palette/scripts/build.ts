import { mkdir, writeFile } from 'node:fs/promises'
import {
  colorNames,
  defaultFlavor,
  neutralNames,
  accentNames,
  flavors,
  flavorEntries,
  semanticRoles,
  syntaxRoles,
} from '../src/index.ts'
import type { Flavor } from '../src/index.ts'

await mkdir('dist/css', { recursive: true })
await writeFile(
  'dist/palette.json',
  JSON.stringify(
    {
      flavors,
      flavorEntries,
      defaultFlavor,
      colorNames,
      neutralNames,
      accentNames,
      semanticRoles,
      syntaxRoles,
    },
    null,
    2,
  ) + '\n',
)
await writeFile(
  'dist/index.js',
  [
    `export const flavors = ${JSON.stringify(flavors, null, 2)}`,
    'export const flavorEntries = Object.values(flavors)',
    ...Object.entries({
      defaultFlavor,
      colorNames,
      neutralNames,
      accentNames,
      semanticRoles,
      syntaxRoles,
    }).map(([name, value]) => `export const ${name} = ${JSON.stringify(value)}`),
  ].join('\n') + '\n',
)

function declarations(flavor: Flavor): string {
  return [
    `color-scheme: ${flavor.dark ? 'dark' : 'light'};`,
    ...colorNames.map((name) => `--sb-${name.replace(/(\d)/, '-$1')}: ${flavor.colors[name].hex};`),
    `--sb-on-accent: var(--sb-${flavor.onAccent});`,
    `--sb-flavor-dark: ${flavor.dark ? 1 : 0};`,
  ].join('\n  ')
}
// `:root` and `[data-flavor="…"]` tie on specificity, so the default block must come first:
// an explicit `data-flavor` on <html> then wins by source order.
const ordered = [
  flavors[defaultFlavor],
  ...flavorEntries.filter((flavor) => flavor.id !== defaultFlavor),
]
const blocks = ordered.map((flavor) => {
  const selector =
    flavor.id === defaultFlavor
      ? `:root, [data-flavor="${defaultFlavor}"]`
      : `[data-flavor="${flavor.id}"]`
  return `${selector} {\n  ${declarations(flavor)}\n}`
})
blocks.push(
  `@media (prefers-color-scheme: light) {\n:root:not([data-flavor]) {\n  ${declarations(flavors.daybreak)}\n}\n}`,
)
await writeFile('dist/css/palette.css', `@layer theme {\n${blocks.join('\n')}\n}\n`)
await Promise.all(
  flavorEntries.map((flavor) =>
    writeFile(
      `dist/css/${flavor.id}.css`,
      `@layer theme {\n:root {\n  ${declarations(flavor)}\n}\n}\n`,
    ),
  ),
)
