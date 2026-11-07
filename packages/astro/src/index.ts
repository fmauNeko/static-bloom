import type { AstroIntegration } from 'astro'
import { buildFlavorScript } from './flavor-script.js'
import { normalizeOptions } from './options.js'
import type { StaticBloomOptions } from './options.js'

export * from './flavor-script.js'
export * from './options.js'
export type { AccentName, DarkFlavorName, FlavorName } from '@static-bloom/palette'

export default function staticBloom(options: StaticBloomOptions = {}): AstroIntegration {
  const config = normalizeOptions(options)
  return {
    name: '@static-bloom/astro',
    hooks: {
      'astro:config:setup': ({ injectScript }) => {
        injectScript('head-inline', buildFlavorScript(config))
        switch (config.styles) {
          case 'full':
            injectScript('page-ssr', 'import "@static-bloom/css";')
            break
          case 'tokens':
            injectScript(
              'page-ssr',
              'import "@static-bloom/css/tokens.css";\nimport "@static-bloom/css/fonts.css";',
            )
            break
          case false:
            break
          default: {
            const exhaustive: never = config.styles
            throw new TypeError(`Unsupported style mode: ${exhaustive}`)
          }
        }
      },
    },
  }
}
