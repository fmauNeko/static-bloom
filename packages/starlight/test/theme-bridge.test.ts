import { runInNewContext } from 'node:vm'
import { expect, test } from 'vitest'
import { buildThemeProviderScript, normalizeStarlightOptions } from '../src/index.js'
import type { StaticBloomStarlightOptions } from '../src/index.js'

type Picker = { readonly localName: string; readonly select: { value: string } }
type ThemeProvider = { readonly updatePickers: (theme?: string) => void }

/** Runs the inline ThemeProvider script against a minimal document, like a page head would. */
function boot(stored: Readonly<Record<string, string>>, options: StaticBloomStarlightOptions = {}) {
  const attributes = new Map<string, string>()
  const storage = new Map(Object.entries(stored))
  const events = new EventTarget()
  const pickers: Picker[] = [
    { localName: 'starlight-theme-select', select: { value: '' } },
    { localName: 'sb-starlight-flavor-select', select: { value: '' } },
  ]
  const window: { StarlightThemeProvider?: ThemeProvider } = {}
  const document = {
    documentElement: {
      setAttribute: (name: string, value: string) => attributes.set(name, value),
      getAttribute: (name: string) => attributes.get(name) ?? null,
      style: { colorScheme: '' },
    },
    querySelectorAll: (selector: string) =>
      selector.includes('theme-select')
        ? pickers.map((picker) => ({
            localName: picker.localName,
            querySelector: (part: string) => (part === 'select' ? picker.select : null),
          }))
        : [],
    getElementById: () => null,
    addEventListener: events.addEventListener.bind(events),
    dispatchEvent: (event: Event) => events.dispatchEvent(event),
  }
  runInNewContext(buildThemeProviderScript(normalizeStarlightOptions(options)), {
    window,
    document,
    CustomEvent,
    DOMException,
    HTMLTemplateElement: class {},
    localStorage: {
      getItem: (key: string) => storage.get(key) ?? null,
      setItem: (key: string, value: string) => storage.set(key, value),
    },
    matchMedia: () => Object.assign(new EventTarget(), { matches: false }),
  })
  const provider = window.StarlightThemeProvider
  if (!provider) throw new Error('ThemeProvider script did not expose StarlightThemeProvider')
  const [starlightSelect, flavorSelect] = pickers.map((picker) => picker.select)
  return { attributes, storage, provider, starlightSelect, flavorSelect }
}

test('adopts a Starlight light preference once when no flavor is stored', () => {
  const page = boot({ 'starlight-theme': 'light' })
  expect(page.attributes.get('data-flavor')).toBe('daybreak')
  expect(page.attributes.get('data-theme')).toBe('light')
  expect(page.storage.get('static-bloom:flavor')).toBe('daybreak')
})

test.each([
  ['dark', 'daybreak', 'dusk', 'dark'],
  ['light', 'blackout', 'daybreak', 'light'],
  ['auto', 'midnight', 'auto', ''],
])(
  "maps Starlight's %s choice from %s to the %s flavor preference",
  (choice, storedFlavor, expectedPreference, expectedStarlightTheme) => {
    const page = boot({ 'static-bloom:flavor': storedFlavor }, { flavors: { dark: 'dusk' } })
    page.provider.updatePickers(choice)
    expect(page.storage.get('static-bloom:flavor')).toBe(expectedPreference)
    expect(page.storage.get('starlight-theme')).toBe(expectedStarlightTheme)
    expect(page.flavorSelect?.value).toBe(expectedPreference)
    expect(page.starlightSelect?.value).toBe(choice)
  },
)

test('syncs both picker kinds without changing a matching flavor', () => {
  const page = boot({ 'static-bloom:flavor': 'blackout', 'starlight-theme': 'dark' })
  page.provider.updatePickers('dark')
  expect(page.attributes.get('data-flavor')).toBe('blackout')
  expect(page.flavorSelect?.value).toBe('blackout')
  expect(page.starlightSelect?.value).toBe('dark')
})
