export class MdxConversionError extends Error {
  override name = 'MdxConversionError'
}

export function parseFrontmatter(source: string): {
  data: Record<string, string>
  body: string
} {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(source)
  if (match === null) return { data: {}, body: source }
  const data: Record<string, string> = {}
  for (const line of (match[1] ?? '').split(/\r?\n/)) {
    const entry = /^([A-Za-z][\w-]*):[ \t]*(.*)$/.exec(line)
    if (entry === null) continue
    const value = (entry[2] ?? '').trim()
    data[entry[1] ?? ''] = /^(['"]).*\1$/.test(value) ? value.slice(1, -1) : value
  }
  return { data, body: source.slice(match[0].length) }
}

export interface Module {
  /** Local name -> import specifier. */
  readonly imports: Map<string, string>
  /** Values of `export const` declarations. */
  readonly exports: Map<string, unknown>
  readonly body: string
}

/** Removes top-level import and export statements outside fenced code, evaluating the exports. */
export function extractModule(body: string, file: string): Module {
  const imports = new Map<string, string>()
  const exports = new Map<string, unknown>()
  const kept: string[] = []
  const lines = body.split('\n')
  let marker: string | undefined
  for (let index = 0; index < lines.length; index++) {
    const line = lines[index] ?? ''
    const fenceMatch = /^[ \t]*(`{3,}|~{3,})/.exec(line)
    if (marker !== undefined) {
      if (
        fenceMatch?.[1] !== undefined &&
        fenceMatch[1][0] === marker[0] &&
        fenceMatch[1].length >= marker.length &&
        line.trim() === fenceMatch[1]
      )
        marker = undefined
      kept.push(line)
      continue
    }
    if (fenceMatch?.[1] !== undefined) {
      marker = fenceMatch[1]
      kept.push(line)
      continue
    }
    if (/^import[\s{]/.test(line)) {
      let statement = line
      while (!/from\s*['"][^'"]+['"]|^import\s*['"]/.test(statement) && index + 1 < lines.length) {
        statement += `\n${lines[++index] ?? ''}`
      }
      const spec = /['"]([^'"]+)['"][^'"]*$/.exec(statement)?.[1]
      const clause = /^import\s+(?:type\s+)?([\s\S]*?)\s+from\s/.exec(statement)?.[1]
      if (spec !== undefined && clause !== undefined && !/^import\s+type\s/.test(statement)) {
        for (const part of clause.split(/[{},]/)) {
          const name = part.trim()
          if (name === '') continue
          const local = /(?:\S+\s+as\s+)?(\w+)$/.exec(name)?.[1]
          if (local !== undefined) imports.set(local, spec)
        }
      }
      continue
    }
    if (/^export\s/.test(line)) {
      const declaration = /^export\s+const\s+(\w+)\s*=\s*/.exec(line)
      if (declaration === null) {
        throw new MdxConversionError(`${file}: unsupported export: ${line}`)
      }
      let source = line.slice(declaration[0].length)
      while (!isComplete(source) && index + 1 < lines.length) source += `\n${lines[++index] ?? ''}`
      exports.set(declaration[1] ?? '', evaluate(source, exports, file))
      continue
    }
    kept.push(line)
  }
  return { imports, exports, body: kept.join('\n') }
}

/** Whether a JavaScript expression has balanced brackets and closed strings. */
function isComplete(source: string): boolean {
  let depth = 0
  let quote: string | undefined
  for (let index = 0; index < source.length; index++) {
    const char = source[index]
    if (quote !== undefined) {
      if (char === '\\') index++
      else if (char === quote) quote = undefined
      continue
    }
    if (char === '"' || char === "'" || char === '`') quote = char
    else if (char === '{' || char === '[' || char === '(') depth++
    else if (char === '}' || char === ']' || char === ')') depth--
  }
  return quote === undefined && depth === 0
}

export function evaluate(
  expression: string,
  scope: ReadonlyMap<string, unknown>,
  file: string,
): unknown {
  try {
    const names = [...scope.keys()]
    // The docs are this repository's own source: evaluating their literals is safe.
    return new Function(...names, `return (${expression.trim().replace(/;$/, '')})`)(
      ...names.map((name) => scope.get(name)),
    )
  } catch (error) {
    throw new MdxConversionError(`${file}: cannot evaluate ${expression.slice(0, 80)}`, {
      cause: error,
    })
  }
}
