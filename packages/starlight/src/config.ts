import type { StarlightUserConfig } from '@astrojs/starlight/types'
import { createExpressiveCodeOptions } from './expressive-code.js'
import type { StaticBloomStarlightConfig } from './options.js'

export const PACKAGE_NAME = '@static-bloom/starlight'
export const STYLES_ENTRY = `${PACKAGE_NAME}/styles.css`
export const THEME_PROVIDER_COMPONENT = `${PACKAGE_NAME}/components/ThemeProvider.astro`
export const THEME_SELECT_COMPONENT = `${PACKAGE_NAME}/components/ThemeSelect.astro`

type ComponentOverrides = NonNullable<StarlightUserConfig['components']>
export type StarlightConfigUpdate = Pick<
  StarlightUserConfig,
  'customCss' | 'components' | 'expressiveCode'
>

const OVERRIDES = {
  ThemeProvider: THEME_PROVIDER_COMPONENT,
  ThemeSelect: THEME_SELECT_COMPONENT,
} as const

function override(
  name: keyof typeof OVERRIDES,
  current: string | undefined,
  warn: (message: string) => void,
): string {
  const ours = OVERRIDES[name]
  if (current === undefined || current === ours) return ours
  warn(
    `Keeping your ${name} override (${current}). Static Bloom's ${name} (${ours}) is skipped, so ` +
      'the flavor runtime and selector only work if your component provides them.',
  )
  return current
}

/** The Starlight config update applied by the plugin's `config:setup` hook. */
export function createConfigUpdate(
  user: StarlightUserConfig,
  config: StaticBloomStarlightConfig,
  warn: (message: string) => void,
): StarlightConfigUpdate {
  const components: ComponentOverrides = {
    ...user.components,
    ThemeProvider: override('ThemeProvider', user.components?.ThemeProvider, warn),
  }
  if (config.flavorSelect) {
    components.ThemeSelect = override('ThemeSelect', user.components?.ThemeSelect, warn)
  }
  const customCss = [STYLES_ENTRY, ...(user.customCss ?? []).filter((id) => id !== STYLES_ENTRY)]
  const expressiveCode = createExpressiveCodeOptions(user.expressiveCode, config)
  return expressiveCode === undefined
    ? { customCss, components }
    : { customCss, components, expressiveCode }
}
