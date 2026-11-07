import { expect, test, vi } from 'vitest'
import staticBloom from '../src/index.js'
import type { StaticBloomOptions } from '../src/index.js'

test.each([
  [{}, 'import "@static-bloom/css";'],
  [{ styles: 'full' }, 'import "@static-bloom/css";'],
  [
    { styles: 'tokens' },
    'import "@static-bloom/css/tokens.css";\nimport "@static-bloom/css/fonts.css";',
  ],
  [{ styles: false }, null],
] satisfies readonly (readonly [StaticBloomOptions, string | null])[])(
  'injects the inline runtime and CSS for %j',
  async (options, expectedCss) => {
    const integration = staticBloom(options)
    const hook = integration.hooks['astro:config:setup']
    const injectScript = vi.fn()
    const context = new Proxy(
      { injectScript },
      {
        get(target, key) {
          if (key === 'injectScript') return target.injectScript
          throw new Error(`Unexpected setup dependency: ${String(key)}`)
        },
      },
    )
    if (!hook) throw new Error('Missing astro:config:setup hook')
    await Reflect.apply(hook, null, [context])
    const inline = injectScript.mock.calls.find(([stage]) => stage === 'head-inline')?.[1]
    expect(typeof inline).toBe('string')
    expect(() => new Function(String(inline))).not.toThrow()
    const css = injectScript.mock.calls.filter(([stage]) => stage === 'page-ssr')
    expect(css).toEqual(expectedCss === null ? [] : [['page-ssr', expectedCss]])
  },
)

test.each([
  [null, /options.*object/i],
  [{ flavors: null }, /flavors.*object/i],
  [{ flavors: { dark: 'daybreak' } }, /flavors.dark.*dusk.*midnight.*blackout/i],
  [{ flavors: { light: 'dusk' } }, /flavors.light.*daybreak/i],
  [{ defaultFlavor: 'dark' }, /defaultFlavor.*auto/i],
  [{ accent: 'cyan' }, /accent.*plasma/i],
  [{ styles: true }, /styles.*full.*tokens.*false/i],
  [{ unknown: true }, /unknown/i],
])('rejects invalid options %j with a descriptive error', (options, message) => {
  expect(() => Reflect.apply(staticBloom, null, [options])).toThrow(message)
})
