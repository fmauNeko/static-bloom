import type {
  StarlightExpressiveCodeOptions,
  StyleOverrides,
} from '@astrojs/starlight/expressive-code'
import type { StarlightUserConfig } from '@astrojs/starlight/types'
import { createExpressiveCodeTheme } from './ec-themes.js'
import type { StaticBloomStarlightConfig } from './options.js'

/**
 * Expressive Code style settings that point every code-block surface at Static Bloom CSS
 * variables, so frames, backgrounds and markers follow the active flavor and accent at runtime.
 * Applied as global style overrides (not inside the theme objects) so user overrides still win.
 */
export const expressiveCodeStyleOverrides = {
  borderRadius: 'var(--sb-radius-lg)',
  borderWidth: '1px',
  borderColor: 'var(--sb-line)',
  codeBackground: 'var(--sb-canvas-sunken)',
  codeForeground: 'var(--sb-fg)',
  codeFontFamily: 'var(--sb-font-mono)',
  codeSelectionBackground: 'color-mix(in oklab, var(--sb-ultraviolet) 30%, transparent)',
  gutterBorderColor: 'var(--sb-line)',
  gutterForeground: 'var(--sb-fg-faint)',
  gutterHighlightForeground: 'var(--sb-fg-muted)',
  uiFontFamily: 'var(--sb-font-sans)',
  uiSelectionBackground: 'var(--sb-selection)',
  uiSelectionForeground: 'var(--sb-fg)',
  focusBorder: 'var(--sb-ring)',
  scrollbarThumbColor: 'var(--sb-line-strong)',
  scrollbarThumbHoverColor: 'var(--sb-line-bright)',
  frames: {
    frameBoxShadowCssValue: 'none',
    editorBackground: 'var(--sb-canvas-sunken)',
    terminalBackground: 'var(--sb-canvas-sunken)',
    editorTabBarBackground: 'var(--sb-panel)',
    editorTabBarBorderColor: 'var(--sb-line)',
    editorTabBarBorderBottomColor: 'var(--sb-line)',
    editorActiveTabBackground: 'var(--sb-canvas-sunken)',
    editorActiveTabForeground: 'var(--sb-fg)',
    editorActiveTabBorderColor: 'transparent',
    editorActiveTabIndicatorTopColor: 'var(--sb-primary)',
    editorActiveTabIndicatorBottomColor: 'transparent',
    terminalTitlebarBackground: 'var(--sb-panel)',
    terminalTitlebarForeground: 'var(--sb-fg-muted)',
    terminalTitlebarBorderBottomColor: 'var(--sb-line)',
    terminalTitlebarDotsForeground: 'var(--sb-fg-faint)',
    terminalTitlebarDotsOpacity: '0.55',
    inlineButtonBackground: 'var(--sb-primary)',
    inlineButtonForeground: 'var(--sb-fg-muted)',
    inlineButtonBorder: 'var(--sb-line-bright)',
    tooltipSuccessBackground: 'var(--sb-success)',
    tooltipSuccessForeground: 'var(--sb-on-success)',
  },
  textMarkers: {
    markBackground: 'color-mix(in oklab, var(--sb-primary) 14%, transparent)',
    markBorderColor: 'var(--sb-primary)',
    insBackground: 'color-mix(in oklab, var(--sb-success) 14%, transparent)',
    insBorderColor: 'var(--sb-success)',
    insDiffIndicatorColor: 'var(--sb-success)',
    delBackground: 'color-mix(in oklab, var(--sb-danger) 14%, transparent)',
    delBorderColor: 'var(--sb-danger)',
    delDiffIndicatorColor: 'var(--sb-danger)',
    lineMarkerLabelColor: 'var(--sb-on-accent)',
  },
} as const satisfies StyleOverrides

/** Shallow merge per style group; every key the user sets wins over ours. */
export function mergeStyleOverrides(
  base: StyleOverrides,
  user: StyleOverrides | undefined,
): StyleOverrides {
  if (user === undefined) return base
  const { frames, textMarkers, ...rest } = user
  return {
    ...base,
    ...rest,
    frames: { ...base.frames, ...frames },
    textMarkers: { ...base.textMarkers, ...textMarkers },
  }
}

/**
 * Expressive Code lifts token colors to 5.5:1 by default; the palette is gated at WCAG AA (4.5:1)
 * on crust, so AA keeps every accent exactly as designed while still fixing dimmer roles.
 */
export const MIN_SYNTAX_CONTRAST = 4.5

/**
 * Returns the Expressive Code options to hand back to Starlight, or `undefined` when code blocks
 * must stay untouched (plugin option off, or Expressive Code disabled by the user).
 * Every user-provided option, `themes` and style override wins; the result is JSON-serializable.
 */
export function createExpressiveCodeOptions(
  user: StarlightUserConfig['expressiveCode'],
  config: StaticBloomStarlightConfig,
): StarlightExpressiveCodeOptions | undefined {
  if (!config.expressiveCode || user === false) return undefined
  const options: StarlightExpressiveCodeOptions = typeof user === 'object' ? user : {}
  return {
    minSyntaxHighlightingColorContrast: MIN_SYNTAX_CONTRAST,
    ...options,
    themes: options.themes ?? [
      createExpressiveCodeTheme(config.flavors.dark),
      createExpressiveCodeTheme(config.flavors.light),
    ],
    styleOverrides: mergeStyleOverrides(expressiveCodeStyleOverrides, options.styleOverrides),
  }
}
