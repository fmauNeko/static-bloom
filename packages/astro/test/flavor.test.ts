import { runInNewContext } from 'node:vm'
import { afterEach, expect, test, vi } from 'vitest'
import { buildFlavorScript, resolveFlavor } from '../src/index.js'
import type { FlavorController, StaticBloomOptions } from '../src/index.js'

afterEach(() => vi.unstubAllGlobals())

test.each([
  ['dusk', true, {}, 'dusk'],
  ['midnight', true, {}, 'midnight'],
  ['blackout', true, {}, 'blackout'],
  ['daybreak', false, {}, 'daybreak'],
  ['auto', true, {}, 'daybreak'],
  ['auto', false, {}, 'midnight'],
  [null, false, { flavors: { dark: 'dusk' } }, 'dusk'],
  ['invalid', false, { defaultFlavor: 'blackout' }, 'blackout'],
  ['invalid', true, { defaultFlavor: 'auto' }, 'daybreak'],
  ['auto', false, { flavors: { dark: 'blackout', light: 'daybreak' } }, 'blackout'],
] satisfies readonly (readonly [string | null, boolean, StaticBloomOptions, string])[])(
  'resolves stored %s with light=%s and config %j to %s',
  (stored, light, config, expected) => {
    expect(resolveFlavor(stored, light, config)).toBe(expected)
  },
)

function browser(stored: string | null = null, light = false, config: StaticBloomOptions = {}) {
  const attributes = new Map<string, string>()
  const storage = new Map(stored === null ? [] : [['static-bloom:flavor', stored]])
  const events: Event[] = []
  const media = new EventTarget()
  const query = Object.assign(media, { matches: light })
  const style = { colorScheme: '' }
  const window: { staticBloom?: FlavorController } = {}
  const lifecycle = new EventTarget()
  const metas: {
    setAttribute: (key: string, value: string) => void
    removeAttribute: (key: string) => void
  }[] = []
  const document = {
    documentElement: {
      setAttribute: (key: string, value: string) => attributes.set(key, value),
      style,
    },
    querySelectorAll: () => metas,
    addEventListener: lifecycle.addEventListener.bind(lifecycle),
    dispatchEvent: (event: Event) => events.push(event),
  }
  runInNewContext(buildFlavorScript(config), {
    window,
    document,
    CustomEvent,
    DOMException,
    localStorage: {
      getItem: (key: string) => storage.get(key) ?? null,
      setItem: (key: string, value: string) => storage.set(key, value),
    },
    matchMedia: () => query,
  })
  const controller = window.staticBloom
  if (!controller) throw new Error('Inline runtime did not expose window.staticBloom')
  return { attributes, style, storage, events, query, controller, lifecycle, metas }
}

test('builds standalone JavaScript embedding storage key and default configuration', () => {
  const script = buildFlavorScript()
  expect(() => new Function(script)).not.toThrow()
  expect(script).toContain('static-bloom:flavor')
  expect(script).toContain('midnight')
  expect(script).toContain('daybreak')
  expect(script).toContain('plasma')
})

test('initializes all root attributes and color scheme before hydration', () => {
  const result = browser('daybreak', false, { accent: 'ion' })
  expect(Object.fromEntries(result.attributes)).toEqual({
    'data-flavor': 'daybreak',
    'data-theme': 'light',
    'data-accent': 'ion',
  })
  expect(result.style.colorScheme).toBe('light')
  expect(result.controller.getFlavor()).toBe('daybreak')
})

test('tracks system changes while auto is selected', () => {
  const result = browser('auto', false, { flavors: { dark: 'dusk' } })
  result.query.matches = true
  result.query.dispatchEvent(new Event('change'))
  expect(result.attributes.get('data-flavor')).toBe('daybreak')
  expect(result.controller.getFlavor()).toBe('auto')
  expect(result.controller.resolve()).toBe('daybreak')
})

test('persists an explicit choice and ignores later system changes', () => {
  const result = browser('auto')
  result.controller.setFlavor('blackout')
  result.query.matches = true
  result.query.dispatchEvent(new Event('change'))
  expect(result.attributes.get('data-flavor')).toBe('blackout')
  expect(result.storage.get('static-bloom:flavor')).toBe('blackout')
  expect(result.events.at(-1)).toMatchObject({
    type: 'static-bloom:flavor-change',
    detail: { flavor: 'blackout', resolved: 'blackout', theme: 'dark' },
  })
})

test('returns to the current system scheme when auto is selected', () => {
  const result = browser('dusk', true)
  result.controller.setFlavor('auto')
  expect(result.attributes.get('data-flavor')).toBe('daybreak')
  expect(result.storage.get('static-bloom:flavor')).toBe('auto')
})

test('rejects invalid runtime choices without changing the current preference', () => {
  const result = browser('dusk')
  expect(() => Reflect.apply(result.controller.setFlavor, null, ['bad'])).toThrow(/flavor/i)
  expect(result.controller.getFlavor()).toBe('dusk')
})

test('updates theme-color metadata parsed after the head initialization script', () => {
  const result = browser('daybreak')
  const attributes = new Map([['media', '(prefers-color-scheme: dark)']])
  result.metas.push({
    setAttribute: (key, value) => {
      attributes.set(key, value)
    },
    removeAttribute: (key) => {
      attributes.delete(key)
    },
  })
  result.lifecycle.dispatchEvent(new Event('DOMContentLoaded'))
  expect(attributes.has('media')).toBe(false)
  expect(attributes.get('content')).toMatch(/^#[0-9a-f]{6}$/i)
})
