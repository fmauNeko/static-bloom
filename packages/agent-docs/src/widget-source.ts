import { readFileSync } from 'node:fs'
import ts from 'typescript'

type WidgetProps = Readonly<Record<string, string>>

// These are trusted, checked-in frontmatters. Supply only their shared data dependencies;
// do not load Astro, the Vue bundle, or a browser to evaluate these pure data transforms.
export function widgetData<T>(
  file: string,
  options: {
    readonly names: string
    readonly imports: ReadonlyMap<string, unknown>
    readonly props?: WidgetProps
  },
): T {
  const { names, imports, props } = options
  const source = /^---\r?\n([\s\S]*?)\r?\n---/.exec(readFileSync(file, 'utf8'))?.[1]
  if (source === undefined) throw new Error(file + ': missing Astro frontmatter')
  return evaluateWidgetModule<T>(source + '\nexport { ' + names + ' }', imports, props)
}

export function evaluateWidgetModule<T>(
  source: string,
  imports: ReadonlyMap<string, unknown>,
  props: WidgetProps = {},
): T {
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2023 },
  })
  const output = {}
  const require = (specifier: string): unknown => {
    if (!imports.has(specifier)) throw new Error('Unsupported widget dependency: ' + specifier)
    return imports.get(specifier)
  }
  new Function('require', 'exports', 'Astro', outputText)(require, output, { props })
  return output as T
}
