/* Generates another theme of the design system from this one.

   The source is written once, as Static Bloom. `pnpm theme nyxwire` writes a complete copy of the
   repository to .themes/nyxwire, a pnpm workspace of its own where every command of this one works:

   1. It renames the brand, the component and CSS prefixes, the flavors and the accents, in paths and
      in text, as themes/nyxwire/theme.json maps them. What `keep` lists stays as it is. The hex value
      of a palette color becomes that of the same color in the theme's palette.
   2. It drops the blocks between a `theme:static-bloom` and a `/theme` comment line.
   3. It copies themes/nyxwire/replace over the files it has a version of, and themes/nyxwire/add next
      to them. A replacement without an original, or an addition with one, is an error, so neither can
      go stale unnoticed.

   Only files that changed are written, so a second run keeps the builds and the installed packages. */
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import path from 'node:path'

interface Theme {
  names: Record<string, string>
  prefix: Record<string, string>
  flavors: Record<string, string>
  accents: Record<string, string>
  /** Texts the renames leave alone. */
  keep: string[]
  /** Files and folders (with a trailing slash) the theme does not have. */
  exclude: string[]
}

const root = path.resolve(import.meta.dirname, '..')
const name = process.argv[2]
const available = readdirSync(path.join(root, 'themes'))
if (name === undefined || !available.includes(name)) {
  console.error(`Usage: pnpm theme <theme>\n\nThemes: ${available.join(', ')}`)
  process.exit(1)
}
const themeRoot = path.join(root, 'themes', name)
const out = path.join(root, '.themes', name)
const theme = JSON.parse(readFileSync(path.join(themeRoot, 'theme.json'), 'utf8')) as Theme

const escape = (text: string): string => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const alternatives = (words: string[]): string =>
  words
    .toSorted((a, b) => b.length - a.length)
    .map(escape)
    .join('|')

const colors = { ...theme.flavors, ...theme.accents }

type Palette = Record<string, Record<string, string>>
const paletteOf = async (folder: string): Promise<Palette> =>
  ((await import(path.join(folder, 'packages/palette/src/palette.ts'))) as { palette: Palette })
    .palette
const themePalette = await paletteOf(path.join(themeRoot, 'replace'))
/** Hex values of this palette, and what the theme has in the same place. */
const hexes = new Map<string, string>()
for (const [flavor, values] of Object.entries(await paletteOf(root))) {
  for (const [color, hex] of Object.entries(values)) {
    const renamed = themePalette[theme.flavors[flavor] ?? flavor]?.[theme.accents[color] ?? color]
    if (renamed === undefined) throw new Error(`The theme's palette has no ${flavor} ${color}`)
    if ((hexes.get(hex) ?? renamed) !== renamed)
      throw new Error(`${hex} has two values in the theme`)
    hexes.set(hex, renamed)
  }
}
/* One pass over all renames, so that no result is renamed again. A prefix only counts as a word of
   its own (sb-btn, --sb-fg, SbButton, useSbField, 'Sb', SB_VITE_CACHE_DIR) or in the anchor of a
   component's heading (#sbbutton); a color name also inside
   kebab-case, but not inside a longer word (ion in version). */
const RENAMES = new RegExp(
  [
    `(?<keep>${alternatives(theme.keep)})`,
    `(?<name>${alternatives(Object.keys(theme.names))})`,
    `(?<hex>${alternatives([...hexes.keys()])})(?=(?:[0-9a-fA-F]{2})?(?![0-9a-fA-F]))`,
    String.raw`(?<![A-Za-z0-9])(?<lower>sb)(?=$|[^A-Za-z0-9])`,
    String.raw`(?<=#)(?<anchor>sb)(?=[a-z])`,
    String.raw`(?<=^|[^A-Za-z0-9]|use|\\b)(?<pascal>Sb)(?=$|[^a-z])`,
    String.raw`(?<![A-Za-z0-9])(?<upper>SB)(?=_)`,
    `(?<![A-Za-z])(?<color>${alternatives(Object.keys(colors))})(?![a-z])`,
    `(?<![A-Za-z])(?<Color>${alternatives(Object.keys(colors).map(capitalize))})(?![a-z])`,
  ].join('|'),
  'g',
)

function capitalize(word: string): string {
  return word.charAt(0).toUpperCase() + word.slice(1)
}

function rename(text: string): string {
  return text.replace(RENAMES, (match, ...rest) => {
    const groups = rest.at(-1) as Record<string, string | undefined>
    if (groups['keep'] !== undefined) return match
    const renamed =
      theme.names[match] ??
      hexes.get(match) ??
      theme.prefix[match] ??
      colors[match] ??
      capitalize(colors[match.toLowerCase()] ?? '')
    if (renamed === '') throw new Error(`No name for ${match}`)
    return renamed
  })
}

/** The lockfile only names the workspace packages; its checksums can hold any other word. */
const renameLockfile = (text: string): string =>
  Object.entries(theme.names).reduce(
    (renamed, [from, to]) => renamed.replaceAll(`'@${from}/`, `'@${to}/`),
    text,
  )

const BLOCK_START = /^[^\w]*theme:([\w-]+)[^\w]*$/
const BLOCK_END = /^[^\w]*\/theme[^\w]*$/

/** Drops the blocks of the source theme. The markers themselves are comments, whatever the syntax. */
function dropBlocks(text: string, file: string): string {
  if (!text.includes('theme:static-bloom')) return text
  const kept: string[] = []
  let open = false
  for (const line of text.split('\n')) {
    if (BLOCK_START.test(line)) {
      if (open) throw new Error(`${file}: a theme block starts inside another one`)
      open = true
    } else if (BLOCK_END.test(line)) {
      if (!open) throw new Error(`${file}: a theme block ends without a start`)
      open = false
    } else if (!open) kept.push(line)
  }
  if (open) throw new Error(`${file}: a theme block does not end`)
  return kept.join('\n')
}

const listFiles = (folder: string): string[] =>
  existsSync(folder)
    ? readdirSync(folder, { recursive: true, withFileTypes: true })
        .filter((entry) => entry.isFile() && entry.name !== '.DS_Store')
        .map((entry) => path.relative(folder, path.join(entry.parentPath, entry.name)))
    : []

const files = new Map<string, Buffer>()
const tracked = execFileSync('git', ['ls-files', '-z', '-co', '--exclude-standard'], {
  cwd: root,
  encoding: 'utf8',
  maxBuffer: 64 * 1024 * 1024,
})
for (const file of tracked.split('\0')) {
  if (file === '' || !existsSync(path.join(root, file))) continue
  if (
    theme.exclude.some((entry) => file === entry || (entry.endsWith('/') && file.startsWith(entry)))
  )
    continue
  const content = readFileSync(path.join(root, file))
  // A NUL byte is Git's own test for a binary file.
  if (content.includes(0)) files.set(rename(file), content)
  else if (file === 'pnpm-lock.yaml')
    files.set(file, Buffer.from(renameLockfile(content.toString())))
  else files.set(rename(file), Buffer.from(rename(dropBlocks(content.toString(), file))))
}

const problems: string[] = []
for (const file of listFiles(path.join(themeRoot, 'replace'))) {
  if (!files.has(file)) problems.push(`replace/${file} replaces nothing`)
  files.set(file, readFileSync(path.join(themeRoot, 'replace', file)))
}
for (const file of listFiles(path.join(themeRoot, 'add'))) {
  if (files.has(file)) problems.push(`add/${file} already exists: move it to replace`)
  files.set(file, readFileSync(path.join(themeRoot, 'add', file)))
}
if (problems.length > 0) {
  console.error(problems.map((problem) => `themes/${name}/${problem}`).join('\n'))
  process.exit(1)
}

const manifest = path.join(out, '.theme-files.json')
const previous = existsSync(manifest)
  ? (JSON.parse(readFileSync(manifest, 'utf8')) as string[])
  : []
const stale = previous.filter((file) => !files.has(file))
for (const file of stale) rmSync(path.join(out, file), { force: true })
let written = 0
for (const [file, content] of files) {
  const target = path.join(out, file)
  if (existsSync(target) && readFileSync(target).equals(content)) continue
  mkdirSync(path.dirname(target), { recursive: true })
  writeFileSync(target, content)
  written += 1
}
writeFileSync(manifest, JSON.stringify([...files.keys()]))
console.log(`.themes/${name}: ${files.size} files, ${written} written, ${stale.length} removed`)
