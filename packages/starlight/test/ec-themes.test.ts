import { ExpressiveCode, ExpressiveCodeTheme } from '@astrojs/starlight/expressive-code'
import { toHtml } from '@astrojs/starlight/expressive-code/hast'
import { flavors, syntaxRoles } from '@static-bloom/palette'
import { describe, expect, test } from 'vitest'
import {
  TOKEN_SCOPES,
  createExpressiveCodeOptions,
  normalizeStarlightOptions,
  staticBloomDark,
  staticBloomLight,
} from '../src/index.js'

const themes = [
  ['dark', staticBloomDark, flavors.midnight],
  ['light', staticBloomLight, flavors.daybreak],
] as const

describe.each(themes)('%s theme', (type, theme, flavor) => {
  test('survives JSON serialization and structuredClone unchanged', () => {
    expect(JSON.parse(JSON.stringify(theme))).toEqual(theme)
    expect(structuredClone(theme)).toEqual(theme)
  })

  test('colors every syntax role from the palette roles', () => {
    const roles = Object.keys(TOKEN_SCOPES)
    const actual = theme.tokenColors
      .filter((rule) => roles.includes(rule.name))
      .map(({ name, settings }) => ({ name, ...settings }))
    const expected = Object.entries(syntaxRoles)
      .filter(([role]) => roles.includes(role))
      .map(([name, spec]) => ({
        name,
        foreground: flavor.colors[spec.color].hex,
        ...('fontStyle' in spec ? { fontStyle: spec.fontStyle } : {}),
      }))
    expect(actual).toEqual(expected)
    expect(theme.type).toBe(type)
    expect(theme.colors['editor.background']).toBe(
      flavor.colors[syntaxRoles['editor-bg'].color].hex,
    )
  })
})

test('Expressive Code renders palette token colors on CSS-variable surfaces', async () => {
  const options = createExpressiveCodeOptions(undefined, normalizeStarlightOptions({}))
  if (!options?.themes) throw new Error('Expected generated themes')
  const ec = new ExpressiveCode({
    ...options,
    themes: options.themes.map((theme) => {
      if (typeof theme === 'string') throw new Error('Expected theme objects')
      return new ExpressiveCodeTheme(theme)
    }),
  })
  const { renderedGroupAst } = await ec.render({ code: "import x from 'y'", language: 'ts' })
  const html = toHtml(renderedGroupAst)
  const keyword = `--0:${flavors.midnight.colors.ultraviolet.hex};--1:${flavors.daybreak.colors.ultraviolet.hex}`
  expect(html.toLowerCase()).toContain(keyword)
  expect(await ec.getThemeStyles()).toContain('--ec-codeBg:var(--sb-canvas-sunken)')
})
