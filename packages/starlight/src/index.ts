import type { StarlightPlugin } from '@astrojs/starlight/types'
import type { AccentName, DarkFlavorName } from '@static-bloom/palette'

export type StaticBloomStarlightOptions = {
  readonly flavors?: { readonly dark?: DarkFlavorName; readonly light?: 'daybreak' }
  readonly accent?: AccentName
  readonly flavorSelect?: boolean
  readonly expressiveCode?: boolean
}

export default function staticBloomStarlight(
  _options: StaticBloomStarlightOptions = {},
): StarlightPlugin {
  return { name: '@static-bloom/starlight', hooks: { 'config:setup'() {} } }
}
