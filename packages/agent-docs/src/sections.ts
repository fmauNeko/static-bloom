import { firstSentence, shiftHeadings } from './markdown.ts'
import type { ConvertedPage } from './mdx.ts'

export interface DocFile {
  /** Path inside dist/docs, with forward slashes. */
  readonly path: string
  readonly title: string
  readonly description: string
  content: string
  /** Docs page this file comes from, for link resolution. */
  readonly route?: string
  /** Whether the file holds the page itself (its intro), not just one of its sections. */
  readonly whole: boolean
}

export interface ComponentEntry {
  readonly name: string
  readonly file: string
  readonly kind: 'vue' | 'css'
  readonly parts: readonly string[]
  readonly aliases: readonly string[]
  readonly summary: string
}

export interface Manifest {
  readonly name: string
  readonly version: string
  readonly files: readonly { path: string; title: string; description: string }[]
  readonly components?: readonly ComponentEntry[]
}

export type PageReader = (route: string) => ConvertedPage

/** A hand-written Markdown file, titled by its `# ` heading and described by its first `> ` line. */
export function markdownFile(outPath: string, source: string): DocFile {
  const content = source.replace(/\r\n/g, '\n')
  const title = /^# (.+)$/m.exec(content)?.[1]
  const description = /^> (.+)$/m.exec(content)?.[1]
  if (title === undefined || description === undefined) {
    throw new Error(`agent-docs: ${outPath} needs a "# " title and a "> " description`)
  }
  return { path: outPath, title, description, content, route: outPath, whole: true }
}

export function familyFile(
  route: string,
  converted: ConvertedPage,
  intro: string,
  list: readonly string[],
  rest: readonly { heading: string; body: string }[],
  outPath: string,
): DocFile {
  const sections = rest.map((section) => `## ${section.heading}\n\n${section.body}`)
  return {
    path: outPath,
    title: converted.title,
    description: converted.description,
    content: [
      `# ${converted.title}`,
      `> ${converted.description}`,
      intro,
      `## Components\n\n${list.join('\n')}`,
      ...sections,
    ].join('\n\n'),
    route,
    whole: true,
  }
}

export function sectionFile(
  route: string,
  converted: ConvertedPage,
  heading: string,
  body: string,
  outPath: string,
): DocFile {
  return {
    path: outPath,
    title: heading,
    description: firstSentence(body) || `${heading}, from the ${converted.title} page.`,
    content: `# ${heading}\n\nPart of [${converted.title}](/${route.replace(/\/?index$/, '')}/).\n\n${shiftHeadings(body, -1)}`,
    route,
    whole: false,
  }
}
