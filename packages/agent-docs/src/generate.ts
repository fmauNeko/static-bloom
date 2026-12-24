/* Build the version-matched Markdown and manifests published in each package's dist/docs. */
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { headingsOf, mapProse, routeUrl, slugify, splitSections, tidy } from './markdown.ts'
import { convertMdx } from './mdx.ts'
import type { ConvertedPage, WidgetRenderer } from './mdx.ts'
import { collectVueExports, readComponentApis } from './vue-api.ts'
import type { ComponentApi, ComponentSource } from './vue-api.ts'
import { createWidgets, repoRoot } from './widgets.ts'
import { splitCss } from './css-sections.ts'
import { splitVue } from './vue-sections.ts'
import { FOUNDATIONS, PLANS } from './plans.ts'
import type { PackagePlan } from './plans.ts'
import { markdownFile } from './sections.ts'
import type { ComponentEntry, DocFile, Manifest, PageReader } from './sections.ts'

export type { ComponentEntry, DocFile, Manifest } from './sections.ts'

export interface GenerateOptions {
  /** Root of the docs content collection. */
  readonly docsDir?: string
  /** Output directory; defaults to `<packageDir>/dist/docs`. */
  readonly outDir?: string
  readonly widgets?: WidgetRenderer
  /** Reads the Vue API; defaults to vue-component-meta on the package sources. */
  readonly readApis?: (exports: ReadonlyMap<string, ComponentSource>) => Map<string, ComponentApi>
}

export interface GenerateResult {
  readonly manifest: Manifest
  readonly files: readonly DocFile[]
  readonly outDir: string
  readonly bytes: number
}

export async function generate(
  packageDir: string,
  options: GenerateOptions = {},
): Promise<GenerateResult> {
  const pkg = JSON.parse(readFileSync(path.join(packageDir, 'package.json'), 'utf8')) as {
    name: string
    version: string
    description: string
  }
  const short = pkg.name.replace(/^@static-bloom\//, '')
  const plan = PLANS[short]
  if (plan === undefined) throw new Error(`agent-docs: no plan for ${pkg.name}`)
  const docsDir = options.docsDir ?? path.join(repoRoot, 'apps/docs/src/content/docs')
  const outDir = options.outDir ?? path.join(packageDir, 'dist/docs')
  const widgets = options.widgets ?? (await createWidgets(short))

  const pages = new Map<string, ConvertedPage>()
  const page = (route: string): ConvertedPage => {
    let converted = pages.get(route)
    if (converted === undefined) {
      const file = path.join(docsDir, `${route}.mdx`)
      converted = convertMdx(readFileSync(file, 'utf8'), { file, route, widgets })
      pages.set(route, converted)
    }
    return converted
  }
  const files: DocFile[] = []
  const wholePage = (route: string, outPath: string): void => {
    const { title, description, body } = page(route)
    files.push({
      path: outPath,
      title,
      description,
      content: `# ${title}\n\n> ${description}\n\n${body}`,
      route,
      whole: true,
    })
  }

  if (plan.shared !== false) {
    wholePage('getting-started/introduction', 'getting-started/introduction.md')
    wholePage('getting-started/installation', 'getting-started/installation.md')
    for (const slug of FOUNDATIONS) wholePage(`foundations/${slug}`, `foundations/${slug}.md`)
  }
  for (const [route, outPath] of Object.entries(plan.pages ?? {})) wholePage(route, outPath)
  for (const [route, outPath] of Object.entries(plan.optionalPages ?? {})) {
    if (existsSync(path.join(docsDir, `${route}.mdx`))) wholePage(route, outPath)
  }
  for (const [outPath, source] of Object.entries(plan.markdown ?? {})) {
    files.push(markdownFile(outPath, readFileSync(path.join(packageDir, source), 'utf8')))
  }

  let components: ComponentEntry[] | undefined
  let api: Record<string, unknown> | undefined
  if (plan.split === 'css') components = splitCss(page, files, wholePage)
  if (plan.split === 'vue') {
    const exports = collectVueExports(path.join(packageDir, 'src'))
    const apis = (options.readApis ?? ((found) => readComponentApis(packageDir, found)))(exports)
    const result = splitVue(page, files, exports, apis)
    components = result.components
    api = result.api
    wholePage('vue/composables', 'composables.md')
  }

  files.push(indexFile(pkg, plan, page, files))
  resolveLinks(files)
  for (const file of files) file.content = tidy(file.content)
  files.sort((a, b) => a.path.localeCompare(b.path))

  const manifest: Manifest = {
    name: pkg.name,
    version: pkg.version,
    files: files.map(({ path: filePath, title, description }) => ({
      path: filePath,
      title,
      description,
    })),
    ...(components === undefined
      ? {}
      : { components: [...components].sort((a, b) => a.name.localeCompare(b.name)) }),
  }

  rmSync(outDir, { recursive: true, force: true })
  let bytes = 0
  const write = (relative: string, content: string): void => {
    const target = path.join(outDir, relative)
    mkdirSync(path.dirname(target), { recursive: true })
    writeFileSync(target, content)
    bytes += Buffer.byteLength(content)
  }
  for (const file of files) write(file.path, file.content)
  write('manifest.json', `${JSON.stringify(manifest, null, 2)}\n`)
  if (api !== undefined) {
    // One component per line: a fraction of the pretty-printed size, still diffable.
    const lines = Object.entries(api).map(
      ([name, entry]) => `${JSON.stringify(name)}:${JSON.stringify(entry)}`,
    )
    const head = `"name":${JSON.stringify(pkg.name)},"version":${JSON.stringify(pkg.version)}`
    write('api.json', `{${head},"components":{\n${lines.join(',\n')}\n}}\n`)
  }
  return { manifest, files, outDir, bytes }
}

function indexFile(
  pkg: { name: string; version: string; description: string },
  plan: PackagePlan,
  page: PageReader,
  files: readonly DocFile[],
): DocFile {
  const blocks = [`# ${pkg.name} ${pkg.version}`, pkg.description]
  let overviewSections: { heading: string; body: string }[] = []
  if (plan.overview !== undefined) {
    const split = splitSections(page(plan.overview.route).body)
    const keep = plan.overview.sections
    overviewSections = split.sections.filter((section) =>
      keep === undefined ? !section.heading.startsWith('Sb') : keep.includes(section.heading),
    )
    if (keep === undefined && split.intro !== '') blocks.push(split.intro)
  }
  const hasInstall = overviewSections.some((section) => section.heading === 'Install')
  if (plan.installTab !== undefined && !hasInstall) {
    const tabs = splitSections(page('getting-started/installation').body, 4).sections
    const tab = tabs.find((section) => section.heading === plan.installTab)
    if (tab === undefined) throw new Error(`no installation tab ${plan.installTab}`)
    blocks.push(`## Install\n\n${tab.body}`)
  }
  if (plan.install !== undefined) blocks.push(`## Install\n\n${plan.install}`)
  if (plan.conventions !== undefined) blocks.push(`## Conventions\n\n${plan.conventions}`)
  for (const section of overviewSections) blocks.push(`## ${section.heading}\n\n${section.body}`)
  const list = [...files]
    .sort((a, b) => a.path.localeCompare(b.path))
    .map((file) => `- [${file.path}](${file.path}): ${file.description}`)
  blocks.push(
    `## Files\n\nEvery file below documents ${pkg.name} ${pkg.version}. Read the ones you need before writing code.\n\n${list.join('\n')}`,
  )
  const overviewRoute = plan.overview?.sections === undefined ? plan.overview?.route : undefined
  return {
    path: 'index.md',
    title: `${pkg.name} ${pkg.version}`,
    description: 'Setup, conventions and the list of every doc file.',
    content: blocks.join('\n\n'),
    ...(overviewRoute === undefined ? {} : { route: overviewRoute }),
    whole: overviewRoute !== undefined,
  }
}

/** Rewrites site links: relative when the target is in this package's docs, absolute otherwise. */
export function resolveLinks(files: readonly DocFile[]): void {
  const anchors = new Map(
    files.map((file) => [file, new Set(headingsOf(file.content).map((h) => h.slug))]),
  )
  const titleSlug = new Map(
    files.map((file) => [file, slugify(file.content.match(/^# (.+)$/m)?.[1] ?? '')]),
  )
  const routes = new Set(files.flatMap((file) => (file.route === undefined ? [] : [file.route])))
  const resolve = (href: string, from: DocFile): string => {
    const [pathname = '', anchor = ''] = href.split('#')
    let route = pathname.replace(/^\/+|\/+$/g, '') || 'index'
    if (routes.has(`${route}/index`)) route = `${route}/index`
    const candidates = files.filter((file) => file.route === route)
    const relative = (to: DocFile, hash: string): string => {
      const target = to === from ? '' : path.posix.relative(path.posix.dirname(from.path), to.path)
      const keep = hash !== '' && hash !== titleSlug.get(to)
      return `${target}${keep ? `#${hash}` : ''}` || to.path.split('/').at(-1) || to.path
    }
    if (anchor !== '') {
      const owner =
        candidates.find((file) => !file.whole && anchors.get(file)?.has(anchor)) ??
        candidates.find((file) => anchors.get(file)?.has(anchor))
      if (owner !== undefined) return relative(owner, anchor)
    }
    const whole = candidates.find((file) => file.whole)
    if (whole !== undefined) return relative(whole, anchors.get(whole)?.has(anchor) ? anchor : '')
    return routeUrl(route, anchor)
  }
  for (const file of files) {
    file.content = mapProse(file.content, (prose) =>
      prose.replace(/\]\((\/[^)\s]*)\)/g, (_, href: string) => `](${resolve(href, file)})`),
    )
  }
}
