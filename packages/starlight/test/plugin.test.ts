import { flavors } from '@static-bloom/palette'
import type { AstroIntegration } from 'astro'
import { describe, expect, test } from 'vitest'
import staticBloomStarlight, {
  MIN_SYNTAX_CONTRAST,
  RUNTIME_MODULE_ID,
  STYLES_ENTRY,
  THEME_PROVIDER_COMPONENT,
  THEME_SELECT_COMPONENT,
  expressiveCodeStyleOverrides,
} from '../src/index.js'
import type {
  StarlightConfigUpdate,
  StarlightThemeRuntime,
  StaticBloomStarlightOptions,
} from '../src/index.js'

type Setup = {
  readonly update: StarlightConfigUpdate
  readonly integrations: readonly AstroIntegration[]
  readonly warnings: readonly string[]
}

/** Runs the plugin's `config:setup` hook the way Starlight's plugin runner calls it. */
function setup(
  user: Readonly<Record<string, unknown>>,
  options: StaticBloomStarlightOptions = {},
): Setup {
  const hook = staticBloomStarlight(options).hooks['config:setup']
  if (!hook) throw new Error('Missing config:setup hook')
  const updates: StarlightConfigUpdate[] = []
  const integrations: AstroIntegration[] = []
  const warnings: string[] = []
  Reflect.apply(hook, null, [
    {
      config: { title: 'Docs', ...user },
      updateConfig: (update: StarlightConfigUpdate) => updates.push(update),
      addIntegration: (integration: AstroIntegration) => integrations.push(integration),
      logger: { warn: (message: string) => warnings.push(message) },
    },
  ])
  const [update] = updates
  if (update === undefined || updates.length !== 1) throw new Error('Expected one config update')
  return { update, integrations, warnings }
}

function expressiveCode(update: StarlightConfigUpdate) {
  if (typeof update.expressiveCode !== 'object') throw new Error('Expected Expressive Code options')
  return update.expressiveCode
}

describe('customCss', () => {
  test('puts the theme first and keeps user stylesheets in order', () => {
    const { update } = setup({ customCss: ['./src/a.css', STYLES_ENTRY, './src/b.css'] })
    expect(update.customCss).toEqual([STYLES_ENTRY, './src/a.css', './src/b.css'])
  })

  test('adds the theme when the user has no custom CSS', () => {
    expect(setup({}).update.customCss).toEqual([STYLES_ENTRY])
  })
})

describe('component overrides', () => {
  test('registers ThemeProvider and ThemeSelect and keeps other user overrides', () => {
    const { update, warnings } = setup({ components: { Footer: './src/Footer.astro' } })
    expect(update.components).toEqual({
      Footer: './src/Footer.astro',
      ThemeProvider: THEME_PROVIDER_COMPONENT,
      ThemeSelect: THEME_SELECT_COMPONENT,
    })
    expect(warnings).toEqual([])
  })

  test('keeps user-defined ThemeProvider and ThemeSelect and warns once for each', () => {
    const components = {
      Head: './src/Head.astro',
      ThemeProvider: './src/ThemeProvider.astro',
      ThemeSelect: './src/ThemeSelect.astro',
    }
    const { update, warnings } = setup({ components })
    expect(update.components).toEqual(components)
    expect(warnings).toHaveLength(2)
  })

  test('leaves Starlight ThemeSelect in place when flavorSelect is false', () => {
    const { update } = setup({}, { flavorSelect: false })
    expect(update.components).toEqual({ ThemeProvider: THEME_PROVIDER_COMPONENT })
  })
})

describe('Expressive Code', () => {
  test.each([
    ['the user disabled Expressive Code', { expressiveCode: false }, {}],
    [
      'the plugin option is false',
      { expressiveCode: { styleOverrides: { borderRadius: '0px' } } },
      { expressiveCode: false },
    ],
  ] satisfies readonly (readonly [
    string,
    Readonly<Record<string, unknown>>,
    StaticBloomStarlightOptions,
  ])[])('is left untouched when %s', (_reason, user, options) => {
    expect('expressiveCode' in setup(user, options).update).toBe(false)
  })

  test('generates palette themes for the configured dark flavor and AA contrast by default', () => {
    const ec = expressiveCode(setup({}, { flavors: { dark: 'blackout' } }).update)
    const [dark, light] = ec.themes ?? []
    expect(dark).toMatchObject({
      type: 'dark',
      colors: { 'editor.background': flavors.blackout.colors.crust.hex },
    })
    expect(light).toMatchObject({
      type: 'light',
      colors: { 'editor.background': flavors.daybreak.colors.crust.hex },
    })
    expect(ec.styleOverrides).toEqual(expressiveCodeStyleOverrides)
    expect(ec.minSyntaxHighlightingColorContrast).toBe(MIN_SYNTAX_CONTRAST)
  })

  test('lets user themes, options and style overrides win while merging style groups', () => {
    const ec = expressiveCode(
      setup({
        expressiveCode: {
          themes: ['github-dark', 'github-light'],
          minSyntaxHighlightingColorContrast: 7,
          styleOverrides: {
            borderRadius: '0px',
            frames: { editorBackground: 'var(--my-code-bg)' },
            textMarkers: { markBackground: 'var(--my-mark)' },
          },
        },
      }).update,
    )
    expect(ec.themes).toEqual(['github-dark', 'github-light'])
    expect(ec.minSyntaxHighlightingColorContrast).toBe(7)
    expect(ec.styleOverrides).toMatchObject({
      borderRadius: '0px',
      codeBackground: expressiveCodeStyleOverrides.codeBackground,
      frames: {
        editorBackground: 'var(--my-code-bg)',
        editorTabBarBackground: expressiveCodeStyleOverrides.frames.editorTabBarBackground,
      },
      textMarkers: {
        markBackground: 'var(--my-mark)',
        insBackground: expressiveCodeStyleOverrides.textMarkers.insBackground,
      },
    })
  })
})

test('produces a config update that survives Starlight user-config serialization', () => {
  const { update } = setup({ customCss: ['./src/a.css'], expressiveCode: true })
  expect(JSON.parse(JSON.stringify(update))).toEqual(update)
})

test('serves the ThemeProvider runtime through a Vite virtual module', () => {
  const { integrations } = setup({}, { flavors: { dark: 'dusk' }, accent: 'ion' })
  const hook = integrations[0]?.hooks['astro:config:setup']
  if (!hook) throw new Error('Missing runtime integration')
  const plugins: { resolveId: (id: string) => unknown; load: (id: string) => unknown }[] = []
  Reflect.apply(hook, null, [
    {
      updateConfig: (config: { vite: { plugins: typeof plugins } }) =>
        plugins.push(...config.vite.plugins),
    },
  ])
  const [plugin] = plugins
  if (!plugin) throw new Error('Missing Vite plugin')
  const resolved = plugin.resolveId(RUNTIME_MODULE_ID)
  expect(plugin.resolveId('virtual:something-else')).toBeUndefined()
  const code = plugin.load(String(resolved))
  if (typeof code !== 'string') throw new Error('Virtual module did not load')
  const runtime: StarlightThemeRuntime = JSON.parse(
    code.replace(/^export default /, '').replace(/;$/, ''),
  )
  expect(runtime.themeColor).toBe(flavors.dusk.colors.base.hex)
  expect(() => new Function(runtime.script)).not.toThrow()
  expect(runtime.script).toContain('"flavors":{"dark":"dusk","light":"daybreak"}')
  expect(runtime.script).toContain('"accent":"ion"')
})
