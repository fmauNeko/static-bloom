import { FLAVOR_CHANGE_EVENT, FLAVOR_STORAGE_KEY, buildFlavorScript } from '@static-bloom/astro'
import { flavors } from '@static-bloom/palette'
import type { AstroIntegration } from 'astro'
import type { StaticBloomStarlightConfig } from './options.js'
import { starlightThemeBridge } from './theme-bridge.js'
import type { StarlightThemeBridgeConfig } from './theme-bridge.js'

/** Virtual module read by the ThemeProvider override. */
export const RUNTIME_MODULE_ID = 'virtual:static-bloom/starlight-runtime'
/** Starlight's own localStorage key for its dark/light/auto select. */
export const STARLIGHT_THEME_STORAGE_KEY = 'starlight-theme'

export type StarlightThemeRuntime = {
  /** Inline no-FOUC script: flavor runtime followed by the Starlight bridge. */
  readonly script: string
  /** Initial `<meta name="theme-color">` (configured dark flavor base); the runtime updates it. */
  readonly themeColor: string
}

export function buildThemeProviderScript(config: StaticBloomStarlightConfig): string {
  const bridge = {
    dark: config.flavors.dark,
    light: config.flavors.light,
    storageKey: FLAVOR_STORAGE_KEY,
    legacyKey: STARLIGHT_THEME_STORAGE_KEY,
    changeEvent: FLAVOR_CHANGE_EVENT,
  } satisfies StarlightThemeBridgeConfig
  const runtime = buildFlavorScript({ flavors: config.flavors, accent: config.accent })
  const serialized = JSON.stringify(bridge).replace(/</g, '\\u003c')
  return `${runtime}\n(${starlightThemeBridge.toString()})(${serialized});`
}

export function createThemeRuntime(config: StaticBloomStarlightConfig): StarlightThemeRuntime {
  return {
    script: buildThemeProviderScript(config),
    themeColor: flavors[config.flavors.dark].colors.base.hex,
  }
}

/** Astro integration exposing the runtime to the ThemeProvider through a Vite virtual module. */
export function createRuntimeIntegration(config: StaticBloomStarlightConfig): AstroIntegration {
  const resolvedId = `\0${RUNTIME_MODULE_ID}`
  const code = `export default ${JSON.stringify(createThemeRuntime(config))};`
  return {
    name: '@static-bloom/starlight/runtime',
    hooks: {
      'astro:config:setup': ({ updateConfig }) => {
        updateConfig({
          vite: {
            plugins: [
              {
                name: 'static-bloom-starlight-runtime',
                resolveId: (id: string) => (id === RUNTIME_MODULE_ID ? resolvedId : undefined),
                load: (id: string) => (id === resolvedId ? code : undefined),
              },
            ],
          },
        })
      },
    },
  }
}
