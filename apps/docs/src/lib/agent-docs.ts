import { readFileSync } from 'node:fs'
import { join } from 'node:path'

// The packages whose builds write Markdown docs for coding agents into dist/docs; the site serves
// the same files to language models at /llms.txt, /llms-full.txt and /llms/<package>/.
export const docPackages = [
  'palette',
  'css',
  'tailwind',
  'vue',
  'astro',
  'starlight',
  'cli',
] as const
export type DocPackage = (typeof docPackages)[number]

export interface DocFile {
  path: string
  title: string
  description: string
}

export interface PackageDocs {
  id: DocPackage
  name: string
  version: string
  description: string
  files: DocFile[]
}

export const summary =
  'Static Bloom is a neon design system' +
  // theme:static-bloom
  ' for OPEN//77 servers, for websites and in-game WebUI pages' +
  // /theme
  ': @static-bloom/palette (colors), @static-bloom/css (plain-CSS sb-* components), @static-bloom/tailwind (a Tailwind CSS 4 theme), @static-bloom/vue (Vue 3 Sb* components built on Reka UI), @static-bloom/astro (an Astro integration) and @static-bloom/starlight (a Starlight theme), plus @static-bloom/cli, which gives coding agents these docs.'

export const details = [
  'To add Static Bloom to a project and set up its AI tooling, a coding agent follows the install guide, `cli/install.md`: the MCP server returns it as its `install` prompt and through `get-docs-page`, and https://static-bloom.dissidence.ovh/install.md serves it as Markdown.',
  'Every @static-bloom package ships these docs for its exact version in `node_modules/@static-bloom/<package>/dist/docs/`. In a project, `npx @static-bloom/cli agents-md` indexes them in AGENTS.md and `npx @static-bloom/cli mcp` serves them over MCP; https://static-bloom.dissidence.ovh/mcp hosts the same MCP server.',
  'Flavors are `dusk`, `midnight` (the default) and `blackout`, which are dark, and `daybreak`, which is light; select them with the `data-flavor` and `data-theme` attributes.',
].join('\n\n')

// The site depends on every package, so pnpm links each one into its node_modules, and Astro
// builds with the app as the working directory. The packages' exports leave dist/docs out, so the
// files are read from disk rather than resolved.
const packageDir = (id: DocPackage) => join(process.cwd(), 'node_modules', '@static-bloom', id)

const readJson = (path: string) => JSON.parse(readFileSync(path, 'utf8'))

export const readPackageDocs = (id: DocPackage): PackageDocs => {
  const manifest = readJson(join(packageDir(id), 'dist/docs/manifest.json'))
  const { description } = readJson(join(packageDir(id), 'package.json'))
  const files: DocFile[] = manifest.files
  return {
    id,
    name: manifest.name,
    version: manifest.version,
    description,
    files: [
      ...files.filter((file) => file.path === 'index.md'),
      ...files.filter((file) => file.path !== 'index.md'),
    ],
  }
}

export const readDocFile = (id: DocPackage, path: string): string =>
  readFileSync(join(packageDir(id), 'dist/docs', path), 'utf8')

// Every package carries the foundations pages, so an agent finds them whatever the project
// installed; the site lists them once.
export const isFoundation = (file: DocFile) => file.path.startsWith('foundations/')
