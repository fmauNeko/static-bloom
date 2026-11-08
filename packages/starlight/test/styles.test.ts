import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { expect, test } from 'vitest'

const require = createRequire(import.meta.url)
const starlightStyles = dirname(require.resolve('@astrojs/starlight/style/markdown.css'))
const withoutComments = (css: string) => css.replace(/\/\*[\s\S]*?\*\//g, '')
const starlightProps = withoutComments(readFileSync(join(starlightStyles, 'props.css'), 'utf8'))
const themeCss = withoutComments(
  readFileSync(fileURLToPath(new URL('../styles.css', import.meta.url)), 'utf8'),
)

/** Declarations of top-level style rules, i.e. rules outside any `@layer` or other at-rule. */
function unlayeredDeclarations(css: string): Map<string, string> {
  const declarations = new Map<string, string>()
  let depth = 0
  let start = 0
  let prelude = ''
  for (let index = 0; index < css.length; index++) {
    const char = css[index]
    if (char === '{') {
      if (depth === 0) prelude = css.slice(start, index).trim()
      depth++
      start = index + 1
    } else if (char === '}') {
      depth--
      if (depth === 0 && !prelude.startsWith('@')) {
        for (const [, name, value] of css
          .slice(start, index)
          .matchAll(/(--[\w-]+)\s*:\s*([^;]+)/g)) {
          if (name !== undefined && value !== undefined) declarations.set(name, value.trim())
        }
      }
      start = index + 1
    } else if (char === ';' && depth === 0) {
      start = index + 1
    }
  }
  return declarations
}

const mapping = unlayeredDeclarations(themeCss)
const starlightColorsAndShadows = new Set(
  [...starlightProps.matchAll(/(--sl-(?:color|shadow)-[\w-]+)\s*:/g)].map(([, name]) => name),
)

test('maps every Starlight color and shadow variable, plus fonts, outside any cascade layer', () => {
  const required = [...starlightColorsAndShadows, '--sl-font', '--sl-font-mono']
  expect([...starlightColorsAndShadows]).toEqual(
    expect.arrayContaining(['--sl-color-gray-7', '--sl-color-backdrop-overlay', '--sl-shadow-lg']),
  )
  expect(required.filter((name) => name !== undefined && !mapping.has(name))).toEqual([])
})

test('maps Starlight variables only to Static Bloom tokens', () => {
  const offTokens = [...mapping].filter(([, value]) => !value.includes('var(--sb-'))
  expect(offTokens).toEqual([])
})

test('contains no hard-coded colors', () => {
  expect(
    themeCss.match(/#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab|lab|lch|hwb)\(/gi),
  ).toBeNull()
})
