import type { AstroIntegration } from 'astro'
import type { AccentName, DarkFlavorName, FlavorName } from '@static-bloom/palette'

export type StaticBloomOptions = {
  readonly flavors?: { readonly dark?: DarkFlavorName; readonly light?: 'daybreak' }
  readonly defaultFlavor?: 'auto' | FlavorName
  readonly accent?: AccentName
  readonly styles?: 'full' | 'tokens' | false
}

export default function staticBloom(_options: StaticBloomOptions = {}): AstroIntegration {
  return { name: '@static-bloom/astro', hooks: {} }
}
