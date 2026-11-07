import type { StarlightPlugin } from '@astrojs/starlight/types'
import { PACKAGE_NAME, createConfigUpdate } from './config.js'
import { normalizeStarlightOptions } from './options.js'
import type { StaticBloomStarlightOptions } from './options.js'
import { createRuntimeIntegration } from './runtime.js'

export * from './config.js'
export * from './ec-themes.js'
export * from './expressive-code.js'
export * from './options.js'
export * from './runtime.js'
export type { StarlightThemeBridgeConfig } from './theme-bridge.js'
export type { AccentName, DarkFlavorName, FlavorName } from '@static-bloom/palette'

/**
 * Starlight plugin: Static Bloom theme (CSS), flavor runtime + selector (component overrides)
 * and palette-generated Expressive Code themes. Options are validated eagerly.
 */
export function staticBloomStarlight(options: StaticBloomStarlightOptions = {}): StarlightPlugin {
  const config = normalizeStarlightOptions(options)
  return {
    name: PACKAGE_NAME,
    hooks: {
      'config:setup'({ config: userConfig, updateConfig, addIntegration, logger }) {
        updateConfig(createConfigUpdate(userConfig, config, (message) => logger.warn(message)))
        addIntegration(createRuntimeIntegration(config))
      },
    },
  }
}

export default staticBloomStarlight
