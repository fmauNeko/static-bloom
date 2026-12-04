import { firstSentence, slugify, splitSections } from './markdown.ts'
import type { ConvertedPage } from './mdx.ts'
import { familyFile, sectionFile } from './sections.ts'
import type { ComponentEntry, DocFile, PageReader } from './sections.ts'
import { SYNONYMS } from './plans.ts'
import { renderApi } from './vue-api.ts'
import type { ComponentApi, ComponentSource } from './vue-api.ts'

const VUE_PAGES = ['actions', 'color', 'datetime', 'forms', 'navigation', 'overlays', 'selection']
const FILE_ROOT: Readonly<Record<string, string>> = { 'SbLabel + SbInput': 'SbInput' }
/** Exports documented outside any component section, and the root whose file they join. */
const EXPORT_HOME: Readonly<Record<string, string>> = {
  // vue/index, "Flavors in Vue": the picker is the provider's companion.
  SbFlavorSelect: 'SbProvider',
}

const kebab = (name: string): string => name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()

interface VueSection {
  readonly route: string
  readonly converted: ConvertedPage
  readonly heading: string
  readonly body: string
  readonly roots: readonly string[]
  readonly main: string
  readonly path: string
}

export function splitVue(
  page: PageReader,
  files: DocFile[],
  exports: ReadonlyMap<string, ComponentSource>,
  apis: ReadonlyMap<string, ComponentApi>,
): { components: ComponentEntry[]; api: Record<string, unknown> } {
  const sections: VueSection[] = []
  const families: {
    route: string
    converted: ConvertedPage
    intro: string
    rest: { heading: string; body: string }[]
    name: string
  }[] = []
  for (const route of ['vue/index', ...VUE_PAGES.map((name) => `vue/${name}`)]) {
    const converted = page(route)
    const split = splitSections(converted.body)
    const rest: { heading: string; body: string }[] = []
    for (const section of split.sections) {
      const roots = section.heading.startsWith('Sb')
        ? [...section.heading.matchAll(/\bSb\w+/g)].map((match) => match[0])
        : []
      if (roots.length === 0) {
        rest.push(section)
        continue
      }
      const main = FILE_ROOT[section.heading] ?? roots[0] ?? ''
      sections.push({
        route,
        converted,
        heading: section.heading,
        body: section.body,
        roots,
        main,
        path: `components/${kebab(main.slice(2))}.md`,
      })
    }
    if (route !== 'vue/index') {
      families.push({ route, converted, intro: split.intro, rest, name: route.slice(4) })
    }
  }

  // Every export lands in exactly one file: its own section, the section of the longest root
  // it extends (SbDialogTitle -> SbDialog), the section that mentions it most, or other.md.
  const assigned = new Map<string, string[]>()
  const fileOf = new Map<string, string>()
  const roots = sections.flatMap((section) => section.roots.map((root) => ({ root, section })))
  for (const name of [...exports.keys()].sort()) {
    const home = EXPORT_HOME[name]
    const exact = roots.find((entry) => entry.root === (home ?? name))
    const prefix = roots
      .filter((entry) => name.startsWith(entry.root))
      .sort((a, b) => b.root.length - a.root.length)[0]
    let target = (exact ?? prefix)?.section.path
    if (target === undefined) {
      const pattern = new RegExp(`\\b${name}\\b`, 'g')
      const best = sections
        .map((section) => ({ section, count: section.body.match(pattern)?.length ?? 0 }))
        .filter((entry) => entry.count > 0)
        .sort((a, b) => b.count - a.count)[0]
      target = best?.section.path ?? 'components/other.md'
    }
    fileOf.set(name, target)
    assigned.set(target, [...(assigned.get(target) ?? []), name])
  }

  // Exports that are the same .vue file under another name (SbSheet is SbDialog).
  const sameAs = new Map<string, string[]>()
  for (const [name, source] of exports) {
    sameAs.set(
      name,
      [...exports]
        .filter(
          ([other, target]) =>
            other !== name &&
            target.file === source.file &&
            target.exportName === source.exportName,
        )
        .map(([other]) => other)
        .sort(),
    )
  }

  const components: ComponentEntry[] = []
  const seen = new Set<string>()
  for (const section of sections) {
    if (seen.has(section.path)) throw new Error(`duplicate ${section.path}`)
    seen.add(section.path)
    const names = assigned.get(section.path) ?? []
    const ordered = [
      ...section.roots.filter((root) => names.includes(root)),
      ...names.filter((name) => !section.roots.includes(name)),
    ]
    const file = sectionFile(
      section.route,
      section.converted,
      section.heading,
      section.body,
      section.path,
    )
    file.content += `\n\n${renderApi(ordered, apis, sameAs)}`
    files.push(file)
    const slug = section.path.slice('components/'.length, -'.md'.length)
    components.push({
      name: section.main,
      file: section.path,
      kind: 'vue',
      parts: ordered.filter((name) => name !== section.main),
      aliases: SYNONYMS[slug] ?? [],
      summary: file.description,
    })
  }
  const others = assigned.get('components/other.md') ?? []
  if (others.length > 0) {
    files.push({
      path: 'components/other.md',
      title: 'Other components',
      description: 'Exported components the guides do not cover yet, with their generated API.',
      content: `# Other components\n\nExported components the guides do not cover yet.\n\n${renderApi(others, apis, sameAs)}`,
      whole: false,
    })
    for (const name of others) {
      components.push({
        name,
        file: 'components/other.md',
        kind: 'vue',
        parts: [],
        aliases: [],
        summary: '',
      })
    }
  }

  for (const family of families) {
    const list = sections
      .filter((section) => section.route === family.route)
      .map(
        (section) =>
          `- [${section.heading}](/${family.route}/#${slugify(section.heading)}): ${firstSentence(section.body)}`,
      )
    files.push(
      familyFile(
        family.route,
        family.converted,
        family.intro,
        list,
        family.rest,
        `families/${family.name}.md`,
      ),
    )
  }

  const api: Record<string, unknown> = {}
  for (const name of [...exports.keys()].sort()) {
    const entry = apis.get(name)
    if (entry === undefined) throw new Error(`no API for ${name}`)
    api[name] = { file: fileOf.get(name), ...entry }
  }
  return { components, api }
}
