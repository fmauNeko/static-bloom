import { StaticBloomOptionsError, normalizeOptions } from '@static-bloom/astro'
import type { AccentName, DarkFlavorName } from '@static-bloom/palette'

export type StaticBloomStarlightOptions = {
  readonly flavors?: { readonly dark?: DarkFlavorName; readonly light?: 'daybreak' }
  readonly accent?: AccentName
  readonly flavorSelect?: boolean
  readonly expressiveCode?: boolean
}

export type StaticBloomStarlightConfig = {
  readonly flavors: { readonly dark: DarkFlavorName; readonly light: 'daybreak' }
  readonly accent: AccentName
  readonly flavorSelect: boolean
  readonly expressiveCode: boolean
}

const OPTION_NAMES = ['flavors', 'accent', 'flavorSelect', 'expressiveCode'] as const

export class StaticBloomStarlightOptionsError extends TypeError {
  constructor(
    readonly option: string,
    readonly expected: string,
  ) {
    super(`@static-bloom/starlight: ${option} must be ${expected}.`)
    this.name = 'StaticBloomStarlightOptionsError'
  }
}

function record(value: unknown, name: string): Readonly<Record<string, unknown>> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw new StaticBloomStarlightOptionsError(name, 'an object')
  }
  return Object.fromEntries(Object.entries(value))
}

function enabled(value: unknown, name: string): boolean {
  if (value === undefined) return true
  if (typeof value !== 'boolean') throw new StaticBloomStarlightOptionsError(name, 'true or false')
  return value
}

/** Validates plugin options; flavor and accent rules are shared with `@static-bloom/astro`. */
export function normalizeStarlightOptions(options: unknown = {}): StaticBloomStarlightConfig {
  const input = record(options, 'options')
  for (const key of Object.keys(input)) {
    if (!OPTION_NAMES.some((name) => name === key)) {
      throw new StaticBloomStarlightOptionsError(
        key,
        `a recognized option (${OPTION_NAMES.join(', ')})`,
      )
    }
  }
  const flavorSelect = enabled(input['flavorSelect'], 'flavorSelect')
  const expressiveCode = enabled(input['expressiveCode'], 'expressiveCode')
  try {
    const { flavors, accent } = normalizeOptions({
      ...(input['flavors'] === undefined ? {} : { flavors: input['flavors'] }),
      ...(input['accent'] === undefined ? {} : { accent: input['accent'] }),
    })
    return { flavors, accent, flavorSelect, expressiveCode }
  } catch (error) {
    if (error instanceof StaticBloomOptionsError) {
      throw new StaticBloomStarlightOptionsError(error.option, error.expected)
    }
    throw error
  }
}
