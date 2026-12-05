interface Heading {
  readonly level: number
  readonly text: string
  readonly line: number
}

export function headingsOf(lines: readonly string[]): Heading[] {
  const headings: Heading[] = []
  let fence: string | undefined
  for (const [line, value] of lines.entries()) {
    const marker = /^[ \t]*(`{3,}|~{3,})/.exec(value)?.[1]
    if (fence !== undefined) {
      if (
        marker !== undefined &&
        marker[0] === fence[0] &&
        marker.length >= fence.length &&
        value.trim() === marker
      )
        fence = undefined
      continue
    }
    if (marker !== undefined) {
      fence = marker
      continue
    }
    const [, prefix, text] = /^(#{1,3})[ \t]+(.+?)\s*$/.exec(value) ?? []
    if (prefix !== undefined && text !== undefined)
      headings.push({ level: prefix.length, text, line })
  }
  return headings
}

/** Keeps the title and the matching level-two sections, ignoring headings in examples. */
export function filterSections(markdown: string, wanted: readonly string[]) {
  const lines = markdown.split('\n')
  const headings = headingsOf(lines)
  const sections = headings.filter((heading) => heading.level === 2)
  const title = headings.find((heading) => heading.level === 1)?.text
  const available = sections.map((section) => section.text)
  const matches = (heading: string, query: string): boolean =>
    heading.toLowerCase().includes(query.trim().toLowerCase())
  const kept = sections.flatMap((section, index) =>
    wanted.some((query) => matches(section.text, query))
      ? lines.slice(section.line, sections[index + 1]?.line)
      : [],
  )
  const missing = wanted.filter((query) => !available.some((heading) => matches(heading, query)))
  return {
    text: [...(title === undefined ? [] : ['# ' + title, '']), ...kept].join('\n').trimEnd(),
    missing,
    available,
  }
}
