import { execFileSync } from 'node:child_process'
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { agentsMd, applyIndex, compressFiles, END_MARKER, START_MARKER } from '../src/agents-md.ts'
import type { DataIndex } from '../src/data.ts'

const dataDir = path.resolve(import.meta.dirname, '../dist/data')

let project: string
let out: string[]
beforeEach(() => {
  project = mkdtempSync(path.join(tmpdir(), 'static-bloom-agents-md-'))
  out = []
})
afterEach(() => rmSync(project, { recursive: true, force: true }))

/** Installs a fake package with the given doc files. */
function install(short: string, files: readonly string[], version = '0.1.0'): void {
  const root = path.join(project, 'node_modules/@static-bloom', short)
  mkdirSync(path.join(root, 'dist/docs'), { recursive: true })
  writeFileSync(
    path.join(root, 'package.json'),
    JSON.stringify({ name: `@static-bloom/${short}`, version }),
  )
  for (const file of files) {
    mkdirSync(path.dirname(path.join(root, 'dist/docs', file)), { recursive: true })
    writeFileSync(path.join(root, 'dist/docs', file), `# ${file}\n`)
  }
}

const run = (options: { file?: string; dryRun?: boolean } = {}): number =>
  agentsMd({
    cwd: project,
    ...options,
    log: (line) => out.push(line),
    error: (line) => out.push(line),
  })
const agents = (): string => readFileSync(path.join(project, 'AGENTS.md'), 'utf8')

describe('static-bloom agents-md', () => {
  it('creates AGENTS.md with the index of the installed packages', () => {
    install('css', [
      'index.md',
      'components/button.md',
      'components/dialog.md',
      'foundations/flavors.md',
    ])
    install('vue', ['index.md', 'composables.md', 'components/dialog.md', 'foundations/flavors.md'])
    expect(run()).toBe(0)
    expect(
      agents()
        .split('\n')
        .filter((line) => !line.startsWith('|IMPORTANT:')),
    ).toEqual([
      START_MARKER,
      '[Static Bloom 0.1.0 docs index]|root: ./node_modules/@static-bloom',
      '|foundations (same in every package):css/dist/docs/foundations/{flavors}.md',
      '|css/dist/docs:{index.md,components/{button,dialog}.md}',
      '|vue/dist/docs:{composables.md,index.md,components/{dialog}.md}',
      END_MARKER,
      '',
    ])
    expect(out.at(-1)).toMatch(
      /^AGENTS\.md created: Static Bloom docs index for @static-bloom\/css@0\.1\.0, @static-bloom\/vue@0\.1\.0/,
    )
  })

  it('replaces an existing block, keeps the text around it byte for byte, and is idempotent', () => {
    install('css', ['index.md'])
    const before = '# Project\r\n\r\nRules first.\r\n\r\n'
    const after = '\r\n\r\n## Later\r\nTrailing text without a newline'
    writeFileSync(
      path.join(project, 'AGENTS.md'),
      `${before}${START_MARKER}\nold index\n${END_MARKER}${after}`,
    )
    expect(run()).toBe(0)
    const first = agents()
    expect(first.startsWith(`${before}${START_MARKER}\n[Static Bloom 0.1.0 docs index]`)).toBe(true)
    expect(first.endsWith(`${END_MARKER}${after}`)).toBe(true)
    expect(first).not.toContain('old index')
    expect(run()).toBe(0)
    expect(agents()).toBe(first)
    expect(out.at(-1)).toMatch(/is already up to date/)
  })

  it('appends the block to a file that has none', () => {
    install('css', ['index.md'])
    writeFileSync(path.join(project, 'AGENTS.md'), '# Project')
    run()
    expect(agents().startsWith(`# Project\n\n${START_MARKER}\n`)).toBe(true)
  })

  it('writes nothing on a dry run', () => {
    install('css', ['index.md'])
    expect(run({ dryRun: true })).toBe(0)
    expect(existsSync(path.join(project, 'AGENTS.md'))).toBe(false)
    expect(out[0]).toContain(START_MARKER)
    expect(out.at(-1)).toMatch(/would be created/)
  })

  it('writes another file with --file and shows versions per package when they differ', () => {
    install('css', ['index.md'], '0.1.0')
    install('vue', ['index.md'], '0.2.0')
    expect(run({ file: 'docs/AI.md' })).toBe(0)
    const written = readFileSync(path.join(project, 'docs/AI.md'), 'utf8')
    expect(written).toContain('[Static Bloom docs index]')
    expect(written).toContain('|vue/dist/docs (0.2.0):{index.md}')
  })

  it('exits 1 with a clear message when no package is installed', () => {
    mkdirSync(path.join(project, 'node_modules/@static-bloom/cli'), { recursive: true })
    expect(run()).toBe(1)
    expect(out.join('\n')).toMatch(/No Static Bloom package with docs found/)
    expect(existsSync(path.join(project, 'AGENTS.md'))).toBe(false)
  })

  it('uses the passed project and relative file when invoked through the CLI', () => {
    install('css', ['index.md'])
    const cli = path.resolve(import.meta.dirname, '../dist/cli.js')
    const args = [cli, 'agents-md', '--cwd', project, '--file', 'docs/AI.md']
    const target = path.join(project, 'docs/AI.md')
    expect(execFileSync(process.execPath, [...args, '--dry-run'], { encoding: 'utf8' })).toContain(
      START_MARKER,
    )
    expect(existsSync(target)).toBe(false)
    execFileSync(process.execPath, args)
    expect(readFileSync(target, 'utf8')).toContain('|css/dist/docs:{index.md}')
  })

  it('hints at CLAUDE.md without editing it', () => {
    install('css', ['index.md'])
    writeFileSync(path.join(project, 'CLAUDE.md'), '# Claude\n')
    run()
    expect(out.at(-1)).toMatch(/Add a line `@AGENTS\.md`/)
    expect(readFileSync(path.join(project, 'CLAUDE.md'), 'utf8')).toBe('# Claude\n')
    out = []
    writeFileSync(path.join(project, 'CLAUDE.md'), '@AGENTS.md\n')
    run()
    expect(out.join('\n')).not.toMatch(/Hint/)
  })

  it('stays under 4 KB with every package installed, from the real docs', () => {
    const index = JSON.parse(readFileSync(path.join(dataDir, 'index.json'), 'utf8')) as DataIndex
    for (const pkg of index.packages) {
      const root = path.join(project, 'node_modules/@static-bloom', pkg.short)
      cpSync(path.join(dataDir, pkg.short), path.join(root, 'dist/docs'), { recursive: true })
      writeFileSync(
        path.join(root, 'package.json'),
        JSON.stringify({ name: pkg.name, version: pkg.version }),
      )
    }
    // The CLI itself ships no dist/docs and is skipped.
    mkdirSync(path.join(project, 'node_modules/@static-bloom/cli'), { recursive: true })
    writeFileSync(
      path.join(project, 'node_modules/@static-bloom/cli/package.json'),
      '{"version":"0.1.0"}',
    )
    expect(run()).toBe(0)
    const block = agents()
    expect(Buffer.byteLength(block)).toBeLessThan(4096)
    expect(block).toContain('|vue/dist/docs:{composables.md,index.md,components/{accordion,')
    expect(block.match(/foundations\//g)).toHaveLength(1)
  })
})

describe('helpers', () => {
  it('compresses nested file lists', () => {
    expect(compressFiles(['index.md', 'a/b/c.md', 'a/d.md', 'e/f.md'])).toBe(
      'index.md,a/{d.md,b/{c}.md},e/{f}.md',
    )
  })

  it('creates a file when there is none', () => {
    expect(applyIndex(undefined, 'BLOCK')).toBe('BLOCK\n')
    expect(applyIndex('text\n', 'BLOCK')).toBe('text\n\nBLOCK\n')
  })
})
