/* Vue component exports and their API (props, events, slots) read with vue-component-meta. */
import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import ts from 'typescript'
import { createChecker } from 'vue-component-meta'
import { cell, code, firstSentence, table } from './markdown.ts'

export interface PropDoc {
  readonly name: string
  readonly type: string
  readonly default?: string
  readonly required: boolean
  readonly description: string
}

export interface EventDoc {
  readonly name: string
  readonly type: string
  readonly description: string
}

export interface SlotDoc {
  readonly name: string
  readonly type: string
  readonly description: string
}

export interface ComponentApi {
  readonly name: string
  /** Source file relative to the package's src directory. */
  readonly source: string
  readonly props: readonly PropDoc[]
  readonly events: readonly EventDoc[]
  readonly slots: readonly SlotDoc[]
}

export interface ComponentSource {
  readonly file: string
  readonly exportName: string
  readonly localAlias?: string
}

/** Every component exported from `src/index.ts`, including styled TS parts and primitive aliases. */
export function collectVueExports(srcDir: string): Map<string, ComponentSource> {
  const found = new Map<string, ComponentSource>()
  const visited = new Set<string>()
  const visit = (file: string): void => {
    if (visited.has(file)) return
    visited.add(file)
    const source = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest)
    for (const statement of source.statements) {
      if (ts.isExportDeclaration(statement) && !statement.isTypeOnly) {
        const { exportClause, moduleSpecifier } = statement
        const spec =
          moduleSpecifier && ts.isStringLiteral(moduleSpecifier) ? moduleSpecifier.text : ''
        if (exportClause === undefined && spec.startsWith('.')) {
          const target = path.resolve(path.dirname(file), spec.replace(/\.(?:js|ts)$/, ''))
          visit(existsSync(`${target}.ts`) ? `${target}.ts` : path.join(target, 'index.ts'))
        } else if (exportClause !== undefined && ts.isNamedExports(exportClause)) {
          for (const item of exportClause.elements) {
            const name = item.name.text
            if (item.isTypeOnly || !/^Sb\w+$/.test(name)) continue
            const binding = item.propertyName?.text ?? name
            if (spec.endsWith('.vue')) {
              found.set(name, { file: path.resolve(path.dirname(file), spec), exportName: binding })
            } else if (spec === '') {
              found.set(name, { file, exportName: name, localAlias: binding })
            } else {
              throw new Error(`Unsupported Vue component re-export ${name} from ${file}`)
            }
          }
        }
      } else if (
        ts.isVariableStatement(statement) &&
        statement.modifiers?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword)
      ) {
        for (const { name } of statement.declarationList.declarations) {
          if (ts.isIdentifier(name) && /^Sb\w+$/.test(name.text)) {
            found.set(name.text, { file, exportName: name.text })
          }
        }
      }
    }
  }
  visit(path.join(srcDir, 'index.ts'))
  return found
}

const oneLine = (text: string): string =>
  text
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim()

/** Reads the API of every export with a single checker (its first query is the slow one). */
export function readComponentApis(
  packageDir: string,
  exports: ReadonlyMap<string, ComponentSource>,
): Map<string, ComponentApi> {
  const checker = createChecker(path.join(packageDir, 'tsconfig.build.json'), { schema: false })
  const srcDir = path.join(packageDir, 'src')
  // The checker sees alias symbols but needs a value declaration to read their metadata.
  // Materialize the declaration only in its in-memory snapshot, never in the Vue sources.
  const aliases = new Map<string, string[]>()
  for (const { file, exportName, localAlias } of exports.values()) {
    if (localAlias === undefined) continue
    aliases.set(file, [
      ...(aliases.get(file) ?? []),
      `export const __agentDocs_${exportName} = ${localAlias}`,
    ])
  }
  for (const [file, declarations] of aliases) {
    checker.updateFile(file, `${readFileSync(file, 'utf8')}\n${declarations.join('\n')}\n`)
  }
  const byFile = new Map<string, Omit<ComponentApi, 'name'>>()
  const apis = new Map<string, ComponentApi>()
  for (const [name, { file, exportName, localAlias }] of [...exports].sort(([a], [b]) =>
    a.localeCompare(b),
  )) {
    const key = `${file}:${exportName}`
    let api = byFile.get(key)
    if (api === undefined) {
      const meta = checker.getComponentMeta(
        file,
        localAlias === undefined ? exportName : `__agentDocs_${exportName}`,
      )
      api = {
        source: path.relative(srcDir, file).split(path.sep).join('/'),
        props: meta.props
          .filter((prop) => !prop.global)
          .map((prop) => ({
            name: prop.name,
            type: prop.required ? prop.type : prop.type.replace(/ \| undefined$/, ''),
            ...(prop.default === undefined ? {} : { default: prop.default }),
            required: prop.required,
            description: oneLine(prop.description),
          })),
        events: meta.events.map((event) => ({
          name: event.name,
          type: event.type,
          description: oneLine(event.description),
        })),
        slots: meta.slots.map((slot) => ({
          name: slot.name,
          type: slot.type,
          description: oneLine(slot.description),
        })),
      }
      byFile.set(key, api)
    }
    apis.set(name, { name, ...api })
  }
  return apis
}

/** The `## API` section of a component file: one subsection per component, root first. */
export function renderApi(
  names: readonly string[],
  apis: ReadonlyMap<string, ComponentApi>,
  sameAs: ReadonlyMap<string, readonly string[]>,
): string {
  const parts = names.map((name) => {
    const api = apis.get(name)
    if (api === undefined) throw new Error(`no API for ${name}`)
    const lines = [`### ${name}`]
    const twins = sameAs.get(name) ?? []
    if (twins.length > 0) {
      lines.push(`Same component as ${twins.map(code).join(', ')}.`)
    }
    if (api.props.length > 0) {
      lines.push(
        table(
          ['Prop', 'Type', 'Default', 'Description'],
          api.props.map((prop) => [
            code(prop.name),
            code(prop.type),
            prop.required ? 'required' : prop.default === undefined ? '' : code(prop.default),
            cell(firstSentence(prop.description)),
          ]),
        ),
      )
    }
    if (api.events.length > 0) {
      lines.push(
        table(
          ['Event', 'Payload', 'Description'],
          api.events.map((event) => [
            code(event.name),
            code(event.type),
            cell(firstSentence(event.description)),
          ]),
        ),
      )
    }
    if (api.slots.length > 0) {
      lines.push(
        table(
          ['Slot', 'Props'],
          api.slots.map((slot) => [code(slot.name), slot.type === '{}' ? '' : code(slot.type)]),
        ),
      )
    }
    if (api.props.length + api.events.length + api.slots.length === 0) {
      lines.push('No props, events or slots of its own.')
    }
    return lines.join('\n\n')
  })
  return `## API\n\nGenerated from the component sources. Every component also takes \`class\`, \`style\` and the other attributes Vue falls through.\n\n${parts.join('\n\n')}`
}
