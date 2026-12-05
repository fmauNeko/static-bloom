/* The docs bundled into dist/data at build time: one copy of every package's dist/docs, plus
   index.json and tokens.json. The MCP server reads nothing else, so it works outside a project. */
import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'

export interface DocPage {
  /** Short package name: 'vue', 'css', ... */
  readonly package: string
  /** Path inside the package's dist/docs. */
  readonly path: string
  readonly title: string
  readonly description: string
  readonly headings: readonly string[]
}

export interface ComponentInfo {
  readonly name: string
  readonly package: string
  readonly file: string
  readonly kind: 'vue' | 'css'
  readonly parts: readonly string[]
  readonly aliases: readonly string[]
  readonly summary: string
}

export interface PackageInfo {
  readonly name: string
  readonly short: string
  readonly version: string
}

export interface DataIndex {
  readonly cli: string
  readonly packages: readonly PackageInfo[]
  readonly components: readonly ComponentInfo[]
  readonly docs: readonly DocPage[]
}

export interface Tokens {
  readonly defaultFlavor: string
  readonly flavors: Readonly<
    Record<string, { name: string; dark: boolean; colors: Readonly<Record<string, string>> }>
  >
  readonly semanticRoles: Readonly<Record<string, string>>
}

export interface PropDoc {
  readonly name: string
  readonly type: string
  readonly default?: string
  readonly required: boolean
  readonly description: string
}

export interface ComponentApi {
  readonly file?: string
  readonly source: string
  readonly props: readonly PropDoc[]
  readonly events: readonly { name: string; type: string; description: string }[]
  readonly slots: readonly { name: string; type: string; description: string }[]
}

export const defaultDataDir = path.join(import.meta.dirname, 'data')

export class DocsData {
  readonly dir: string
  readonly index: DataIndex
  readonly #api = new Map<string, Readonly<Record<string, ComponentApi>>>()

  constructor(dir = defaultDataDir) {
    const indexFile = path.join(dir, 'index.json')
    if (!existsSync(indexFile)) {
      throw new Error(`Static Bloom docs data is missing at ${dir}: build @static-bloom/cli first.`)
    }
    this.dir = dir
    this.index = JSON.parse(readFileSync(indexFile, 'utf8')) as DataIndex
  }

  read(pkg: string, file: string): string {
    return readFileSync(path.join(this.dir, pkg, file), 'utf8')
  }

  api(pkg: string): Readonly<Record<string, ComponentApi>> {
    let api = this.#api.get(pkg)
    if (api === undefined) {
      const file = path.join(this.dir, pkg, 'api.json')
      api = existsSync(file)
        ? (JSON.parse(readFileSync(file, 'utf8')) as { components: Record<string, ComponentApi> })
            .components
        : {}
      this.#api.set(pkg, api)
    }
    return api
  }

  tokens(): Tokens {
    return JSON.parse(readFileSync(path.join(this.dir, 'tokens.json'), 'utf8')) as Tokens
  }
}

/** Accepts 'vue', '@static-bloom/vue' or 'Vue'. */
export function shortName(pkg: string): string {
  return pkg
    .trim()
    .toLowerCase()
    .replace(/^@static-bloom\//, '')
}
