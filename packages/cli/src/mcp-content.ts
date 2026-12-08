import type { CallToolResult } from '@modelcontextprotocol/sdk/types.js'
import { shortName } from './data.ts'
import type { DocsData } from './data.ts'

export const PACKAGE_HINT = 'Package: palette, css, tailwind, vue, astro, starlight or cli.'

export const text = (value: string): CallToolResult => ({
  content: [{ type: 'text', text: value }],
})
export const failure = (value: string): CallToolResult => ({
  content: [{ type: 'text', text: value }],
  isError: true,
})

export function packageTools(data: DocsData) {
  const packages = new Map(data.index.packages.map((pkg) => [pkg.short, pkg]))
  const checkPackage = (pkg: string | undefined): string | CallToolResult | undefined => {
    if (pkg === undefined) return undefined
    const short = shortName(pkg)
    if (packages.has(short)) return short
    return failure(`Unknown package "${pkg}". Known packages: ${[...packages.keys()].join(', ')}.`)
  }
  const label = (short: string): string =>
    `@static-bloom/${short} ${packages.get(short)?.version ?? ''}`.trim()

  return { packages, checkPackage, label }
}
