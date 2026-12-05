/* Small, dependency-free ranking for component and docs search. */
import type { ComponentInfo, DocPage } from './data.ts'

/** 'SbDialog', '.sb-dialog', 'sb-dialog' and 'dialog' all normalize to 'dialog'. */
export function normalize(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .replace(/^\./, '')
    .replace(/^sb-?/, '')
    .replace(/[^a-z0-9]/g, '')
}

const words = (text: string): string[] =>
  text
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((word) => word.length > 0)

/** Splits camel case so 'SbDropdownMenu' matches 'dropdown menu'. */
const nameWords = (name: string): string[] =>
  words(name.replace(/([a-z0-9])([A-Z])/g, '$1 $2').replace(/^sb\b/i, ''))

export function scoreComponent(component: ComponentInfo, query: string): number {
  const q = query.trim().toLowerCase()
  const tokens = words(q)
  if (tokens.length === 0) return 0
  const name = normalize(component.name)
  const joined = normalize(q)
  let score = 0
  if (name === joined) score += 100
  else if (name.includes(joined) && joined.length > 2) score += 40
  for (const alias of component.aliases) {
    if (alias === q) score += 60
    else if (alias.includes(q)) score += 20
  }
  if (component.parts.some((part) => normalize(part) === joined)) score += 50
  const summary = new Set(words(component.summary))
  const nameSet = new Set(nameWords(component.name))
  const aliasSet = new Set(component.aliases.flatMap(words))
  for (const token of tokens) {
    if (nameSet.has(token)) score += 15
    if (aliasSet.has(token)) score += 10
    if (summary.has(token)) score += 5
    if (component.parts.some((part) => nameWords(part).includes(token))) score += 2
  }
  return score
}

export function scoreDoc(page: DocPage, query: string): number {
  const tokens = words(query)
  if (tokens.length === 0) return 0
  const title = new Set(words(page.title))
  const description = new Set(words(page.description))
  const headings = new Set(page.headings.flatMap(words))
  const file = new Set(words(page.path))
  let score = 0
  if (page.title.toLowerCase() === query.trim().toLowerCase()) score += 50
  for (const token of tokens) {
    if (title.has(token)) score += 12
    if (file.has(token)) score += 8
    if (headings.has(token)) score += 4
    if (description.has(token)) score += 3
  }
  return score
}

function distance(a: string, b: string): number {
  const row = Array.from({ length: b.length + 1 }, (_, index) => index)
  for (let i = 1; i <= a.length; i++) {
    let previous = row[0] ?? 0
    row[0] = i
    for (let j = 1; j <= b.length; j++) {
      const current = row[j] ?? 0
      row[j] = Math.min(
        current + 1,
        (row[j - 1] ?? 0) + 1,
        previous + (a[i - 1] === b[j - 1] ? 0 : 1),
      )
      previous = current
    }
  }
  return row[b.length] ?? 0
}

/** The candidates closest to an unknown name: containment first, then edit distance. */
export function closest(name: string, candidates: readonly string[], limit = 5): string[] {
  const target = normalize(name)
  return [...new Set(candidates)]
    .map((candidate) => {
      const normal = normalize(candidate)
      const contains = target.length > 1 && (normal.includes(target) || target.includes(normal))
      // Ties go to the spelling closest to the query, so SbDialogg suggests SbDialog first.
      const raw = distance(name.toLowerCase(), candidate.toLowerCase())
      return { candidate, rank: (contains ? 0 : 100) + distance(target, normal), raw }
    })
    .sort((a, b) => a.rank - b.rank || a.raw - b.raw || a.candidate.localeCompare(b.candidate))
    .slice(0, limit)
    .map((entry) => entry.candidate)
}
