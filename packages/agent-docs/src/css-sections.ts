import { firstSentence, slugify, splitSections } from './markdown.ts'
import { familyFile, sectionFile } from './sections.ts'
import type { ComponentEntry, DocFile, PageReader } from './sections.ts'
import { SYNONYMS } from './plans.ts'

const CSS_PAGES = [
  'data-display',
  'feedback',
  'forms',
  'layout-typography',
  'navigation',
  'overlays',
  'surfaces',
]
/** css-components sections that describe the page, not one component. */
const CSS_PAGE_SECTIONS = new Set(['Accessibility', 'Native behaviors', 'Notes'])
/** Component sections whose first name is not the one agents look for. */
export function splitCss(
  page: PageReader,
  files: DocFile[],
  wholePage: (route: string, outPath: string) => void,
): ComponentEntry[] {
  const entries: ComponentEntry[] = []
  wholePage('css-components/buttons', 'components/button.md')
  const buttons = page('css-components/buttons')
  entries.push({
    name: 'sb-btn',
    file: 'components/button.md',
    kind: 'css',
    parts: [],
    aliases: SYNONYMS['button'] ?? [],
    summary: firstSentence(buttons.body) || buttons.description,
  })
  for (const name of CSS_PAGES) {
    const route = `css-components/${name}`
    const converted = page(route)
    const { intro, sections } = splitSections(converted.body)
    const list: string[] = []
    const rest: { heading: string; body: string }[] = []
    for (const section of sections) {
      if (CSS_PAGE_SECTIONS.has(section.heading)) {
        rest.push(section)
        continue
      }
      const classes = [...section.heading.matchAll(/\.(sb-[\w-]+)/g)].map((match) => match[1] ?? '')
      const slug =
        classes[0]?.replace(/^sb-/, '') ?? slugify(section.heading.replace(/^.*:\s*/, ''))
      const outPath = `components/${slug}.md`
      if (files.some((file) => file.path === outPath)) throw new Error(`duplicate ${outPath}`)
      const file = sectionFile(route, converted, section.heading, section.body, outPath)
      files.push(file)
      list.push(
        `- [${section.heading}](/${route}/#${slugify(section.heading)}): ${file.description}`,
      )
      entries.push({
        name: classes[0] ?? slug,
        file: outPath,
        kind: 'css',
        parts: classes.slice(1),
        aliases: SYNONYMS[slug] ?? [],
        summary: file.description,
      })
    }
    files.push(familyFile(route, converted, intro, list, rest, `families/${name}.md`))
  }
  return entries
}
