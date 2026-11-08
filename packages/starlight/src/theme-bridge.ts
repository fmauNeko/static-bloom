import type {} from '@static-bloom/astro'
import type { DarkFlavorName } from '@static-bloom/palette'

export type StarlightThemeBridgeConfig = {
  readonly dark: DarkFlavorName
  readonly light: 'daybreak'
  readonly storageKey: string
  readonly legacyKey: string
  readonly changeEvent: string
}

/**
 * Connects Starlight's theme API to the Static Bloom flavor runtime. Runs inline in `<head>` right
 * after the flavor runtime and is stringified: it must not reference anything outside its body.
 *
 * - `window.StarlightThemeProvider.updatePickers(theme?)` keeps Starlight's contract: it syncs every
 *   `<starlight-theme-select>` / `<sb-starlight-flavor-select>` (value + label icon). Called with a
 *   Starlight theme that differs from the current one (Starlight's own select changed), it maps
 *   `dark|light|auto` to the configured dark flavor, the light flavor, or auto.
 * - The Starlight `starlight-theme` storage key mirrors the flavor (`''` for auto), and a stored
 *   Starlight preference is adopted once when no flavor has been stored yet.
 */
export function starlightThemeBridge(config: StarlightThemeBridgeConfig): void {
  const controller = window.staticBloom
  if (!controller) return
  const root = document.documentElement
  const read = (key: string): string | null => {
    try {
      return localStorage.getItem(key)
    } catch (error) {
      if (!(error instanceof DOMException)) throw error
      // Storage is blocked: behave as if nothing was stored.
      return null
    }
  }
  const write = (key: string, value: string): void => {
    try {
      localStorage.setItem(key, value)
    } catch (error) {
      if (!(error instanceof DOMException)) throw error
      // Storage is blocked or full: the in-memory flavor still applies.
    }
  }
  const legacy = read(config.legacyKey)
  if (read(config.storageKey) === null && (legacy === 'dark' || legacy === 'light')) {
    controller.setFlavor(legacy === 'dark' ? config.dark : config.light)
  }
  const current = (): 'auto' | 'dark' | 'light' =>
    controller.getFlavor() === 'auto'
      ? 'auto'
      : root.getAttribute('data-theme') === 'light'
        ? 'light'
        : 'dark'
  const sync = (): void => {
    const theme = current()
    write(config.legacyKey, theme === 'auto' ? '' : theme)
    const template = document.getElementById('theme-icons')
    const icon =
      template instanceof HTMLTemplateElement ? template.content.querySelector(`.${theme}`) : null
    for (const picker of document.querySelectorAll(
      'starlight-theme-select, sb-starlight-flavor-select',
    )) {
      const select = picker.querySelector('select')
      if (select) {
        select.value =
          picker.localName === 'starlight-theme-select' ? theme : controller.getFlavor()
      }
      const label = picker.querySelector('svg.label-icon')
      if (icon && label) label.replaceChildren(...icon.cloneNode(true).childNodes)
    }
  }
  const updatePickers = (theme?: string): void => {
    if ((theme === 'auto' || theme === 'dark' || theme === 'light') && theme !== current()) {
      controller.setFlavor(
        theme === 'auto' ? 'auto' : theme === 'dark' ? config.dark : config.light,
      )
    }
    sync()
  }
  Object.assign(window, { StarlightThemeProvider: { updatePickers } })
  document.addEventListener(config.changeEvent, sync)
  sync()
}
