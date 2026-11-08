import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { render } from 'vitest-browser-vue'
import { defineComponent, h, nextTick } from 'vue'
import {
  useFlavor,
  type UseFlavorOptions,
  type UseFlavorReturn,
} from '../../src/foundations/useFlavor'

const STORAGE_KEY = 'static-bloom:flavor'

class FakeMediaQuery {
  matches: boolean
  private readonly listeners = new Set<(event: { matches: boolean }) => void>()
  constructor(matches: boolean) {
    this.matches = matches
  }
  addEventListener(_type: 'change', listener: (event: { matches: boolean }) => void): void {
    this.listeners.add(listener)
  }
  removeEventListener(_type: 'change', listener: (event: { matches: boolean }) => void): void {
    this.listeners.delete(listener)
  }
  set(matches: boolean): void {
    this.matches = matches
    for (const listener of this.listeners) listener({ matches })
  }
}

async function mountFlavor(options: UseFlavorOptions = {}) {
  let api: UseFlavorReturn | undefined
  const Harness = defineComponent({
    setup() {
      api = useFlavor(options)
      return () => h('span', api?.resolvedFlavor.value)
    },
  })
  const screen = await render(Harness)
  if (!api) throw new Error('useFlavor did not run')
  return { api, screen }
}

function makeTarget(): HTMLElement {
  const target = document.createElement('div')
  document.body.append(target)
  return target
}

beforeEach(() => {
  localStorage.removeItem(STORAGE_KEY)
})

afterEach(() => {
  vi.unstubAllGlobals()
  localStorage.removeItem(STORAGE_KEY)
  document.querySelectorAll('div[data-flavor]').forEach((node) => node.remove())
})

test('applies data-flavor, data-theme and color-scheme to the target on mount', async () => {
  const target = makeTarget()
  const { api } = await mountFlavor({ target, matchMedia: () => new FakeMediaQuery(false) })
  expect(api.flavor.value).toBe('auto')
  expect(api.resolvedFlavor.value).toBe('midnight')
  expect(api.isDark.value).toBe(true)
  expect(target.dataset['flavor']).toBe('midnight')
  expect(target.dataset['theme']).toBe('dark')
  expect(target.style.colorScheme).toBe('dark')
})

test('setFlavor updates attributes and persists under static-bloom:flavor', async () => {
  const target = makeTarget()
  const { api } = await mountFlavor({ target, matchMedia: () => new FakeMediaQuery(false) })
  api.setFlavor('daybreak')
  await nextTick()
  expect(api.resolvedFlavor.value).toBe('daybreak')
  expect(api.isDark.value).toBe(false)
  expect(target.dataset['flavor']).toBe('daybreak')
  expect(target.dataset['theme']).toBe('light')
  expect(target.style.colorScheme).toBe('light')
  expect(localStorage.getItem(STORAGE_KEY)).toBe('daybreak')
})

test('restores the persisted flavor on mount and ignores garbage values', async () => {
  localStorage.setItem(STORAGE_KEY, 'blackout')
  const first = await mountFlavor({
    target: makeTarget(),
    matchMedia: () => new FakeMediaQuery(false),
  })
  expect(first.api.flavor.value).toBe('blackout')
  await first.screen.unmount()

  localStorage.setItem(STORAGE_KEY, 'not-a-flavor')
  const second = await mountFlavor({
    target: makeTarget(),
    matchMedia: () => new FakeMediaQuery(false),
  })
  expect(second.api.flavor.value).toBe('auto')
})

test('auto follows the injected media query live, using the configured defaults', async () => {
  const target = makeTarget()
  const media = new FakeMediaQuery(true)
  const { api } = await mountFlavor({
    target,
    matchMedia: () => media,
    defaults: { dark: 'dusk', light: 'daybreak' },
  })
  expect(api.resolvedFlavor.value).toBe('daybreak')
  expect(target.dataset['theme']).toBe('light')

  media.set(false)
  await nextTick()
  expect(api.resolvedFlavor.value).toBe('dusk')
  expect(target.dataset['flavor']).toBe('dusk')
  expect(target.dataset['theme']).toBe('dark')
})

test("setFlavor('auto') goes back to the system preference and persists 'auto'", async () => {
  const target = makeTarget()
  const media = new FakeMediaQuery(true)
  const { api } = await mountFlavor({ target, matchMedia: () => media })
  api.setFlavor('blackout')
  await nextTick()
  expect(target.dataset['flavor']).toBe('blackout')

  api.setFlavor('auto')
  await nextTick()
  expect(api.flavor.value).toBe('auto')
  expect(api.resolvedFlavor.value).toBe('daybreak')
  expect(target.dataset['flavor']).toBe('daybreak')
  expect(localStorage.getItem(STORAGE_KEY)).toBe('auto')
})

test('state is shared between calls inside the same app', async () => {
  const target = makeTarget()
  const seen: UseFlavorReturn[] = []
  const Child = defineComponent({
    setup() {
      seen.push(useFlavor())
      return () => h('i')
    },
  })
  const Root = defineComponent({
    setup() {
      seen.push(useFlavor({ target, matchMedia: () => new FakeMediaQuery(false) }))
      return () => h('div', [h(Child), h(Child)])
    },
  })
  await render(Root)
  expect(seen).toHaveLength(3)
  seen[2]?.setFlavor('dusk')
  await nextTick()
  expect(seen[0]?.flavor.value).toBe('dusk')
  expect(target.dataset['flavor']).toBe('dusk')
})

test('exposes flavor metadata and readonly refs', async () => {
  const { api } = await mountFlavor({
    target: makeTarget(),
    matchMedia: () => new FakeMediaQuery(false),
  })
  expect(api.flavors.map((meta) => meta.id)).toEqual(['dusk', 'midnight', 'blackout', 'daybreak'])
  expect(api.flavors.filter((meta) => meta.dark).map((meta) => meta.id)).toEqual([
    'dusk',
    'midnight',
    'blackout',
  ])
  const mutable: { value: string } = api.flavor
  expect(() => {
    mutable.value = 'daybreak'
  }).not.toThrow()
  expect(api.flavor.value).toBe('auto')
})

test('mirrors document flavor events from the page selector', async () => {
  const { api } = await mountFlavor({ target: makeTarget(), storage: null })
  document.dispatchEvent(
    new CustomEvent('static-bloom:flavor-change', {
      detail: { flavor: 'auto', resolved: 'dusk', theme: 'dark' },
    }),
  )
  await nextTick()
  expect(api.flavor.value).toBe('auto')
  expect(api.resolvedFlavor.value).toBe('dusk')
  expect(api.isDark.value).toBe(true)
})

test('delegates website changes to window.staticBloom and mirrors its resolved default', async () => {
  let preference = 'auto'
  let resolved = 'dusk'
  vi.stubGlobal('staticBloom', {
    getFlavor: () => preference,
    resolve: () => resolved,
    setFlavor(value: string) {
      preference = value
      resolved = value
      document.dispatchEvent(
        new CustomEvent('static-bloom:flavor-change', {
          detail: { flavor: value, resolved: value, theme: 'light' },
        }),
      )
    },
  })
  const target = makeTarget()
  const { api } = await mountFlavor({ target })
  expect(api.resolvedFlavor.value).toBe('dusk')
  api.setFlavor('daybreak')
  await nextTick()
  expect(preference).toBe('daybreak')
  expect(api.resolvedFlavor.value).toBe('daybreak')
  expect(api.isDark.value).toBe(false)
  expect(target.hasAttribute('data-flavor')).toBe(false)
  expect(localStorage.getItem(STORAGE_KEY)).toBeNull()
})
