/* Convert the docs site's MDX to Markdown. Unsupported components fail at their source page. */
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { dedent, fence, mapProse, tidy, trimBlankLines } from './markdown.ts'
import { evaluate, extractModule, MdxConversionError, parseFrontmatter } from './mdx-module.ts'
import type { Module } from './mdx-module.ts'
import { buildTree, tokenize } from './mdx-tree.ts'
import type { ElementNode, Node } from './mdx-tree.ts'
import { collectVueExports } from './vue-api.ts'
import { renderStarlight } from './mdx-starlight.ts'

export { MdxConversionError } from './mdx-module.ts'

let vueExports: ReturnType<typeof collectVueExports> | undefined

export interface WidgetContext {
  /** Page id of the page being converted, such as 'foundations/palette'. */
  readonly route: string
  /** Resolves an attribute to its string value. */
  readonly attr: (name: string) => string | undefined
}

/** Renders a data component (PaletteTable, TokenTable, ...) to Markdown; undefined means unrecognized. */
export type WidgetRenderer = (name: string, context: WidgetContext) => string | undefined

export interface ConvertOptions {
  /** Absolute path of the .mdx file, used to resolve `?raw` imports. */
  readonly file: string
  /** Page id, such as 'vue/overlays'. */
  readonly route: string
  readonly widgets?: WidgetRenderer
  readonly readFile?: (file: string) => string
}

export interface ConvertedPage {
  readonly title: string
  readonly description: string
  /** Markdown body without the title, headings at their source levels. */
  readonly body: string
}

/** Starlight components rendered as Markdown structure. */
const BLOCK = new Set([
  'Aside',
  'Card',
  'CardGrid',
  'Code',
  'CssDemo',
  'Demo',
  'FileTree',
  'Steps',
  'TabItem',
  'Tabs',
])

class Renderer {
  readonly #module: Module
  readonly #options: ConvertOptions

  constructor(module: Module, options: ConvertOptions) {
    this.#module = module
    this.#options = options
  }

  attr(element: ElementNode, name: string): string | undefined {
    const value = element.attrs[name]
    if (value === undefined || value === true) return undefined
    if (typeof value === 'string') return value
    const result = evaluate(value.expr, this.#module.exports, this.#options.file)
    if (typeof result !== 'string') {
      throw new MdxConversionError(`${this.#options.file}: ${name}={${value.expr}} is not a string`)
    }
    return result
  }

  rawImport(element: ElementNode): string | undefined {
    const value = element.attrs['code']
    const spec = typeof value === 'object' && this.#module.imports.get(value.expr.trim())
    return spec && spec.endsWith('?raw') ? spec : undefined
  }

  readSource(spec: string): string {
    const target = path.resolve(path.dirname(this.#options.file), spec)
    return (this.#options.readFile ?? ((file) => readFileSync(file, 'utf8')))(target)
  }

  codeAttr(element: ElementNode): string {
    const spec = this.rawImport(element)
    if (spec !== undefined) return this.readSource(spec.slice(0, -'?raw'.length))
    const code = this.attr(element, 'code')
    if (code === undefined)
      throw new MdxConversionError(this.#options.file + ': <' + element.name + '> needs code')
    return code
  }

  spec(element: ElementNode): string | undefined {
    return this.#module.imports.get(element.name)
  }

  sourceDemo(spec: string): boolean {
    return /^\.{1,2}\//.test(spec) && /\/components\/.*\.vue$/.test(spec)
  }

  sourceListing(spec: string): string {
    const source = this.readSource(spec).replace(/\r\n/g, '\n')
    return fence(source, 'vue title="' + path.posix.basename(spec) + '"')
  }

  inlineLanguage(element: ElementNode): string | undefined {
    const spec = this.spec(element)
    if (spec === '@static-bloom/vue') {
      vueExports ??= collectVueExports(path.resolve(import.meta.dirname, '../../vue/src'))
      if (vueExports.has(element.name)) return 'vue'
    }
    if (
      /^@static-bloom\/astro\/components\/(?:Layout|FlavorSelect|FlavorScript)\.astro$/.test(
        spec ?? '',
      )
    )
      return 'astro'
    return undefined
  }

  inlineSource(element: ElementNode): string {
    if (this.inlineLanguage(element) === undefined) throw this.unknown(element)
    const children = element.children.map((child) =>
      child.kind === 'element' ? this.inlineSource(child) : child.text,
    )
    return element.open + children.join('') + (element.selfClosing ? '' : '</' + element.name + '>')
  }

  unknown(element: ElementNode): MdxConversionError {
    return new MdxConversionError(
      this.#options.file + ': unsupported component <' + element.name + '>',
    )
  }

  htmlDemo(element: ElementNode): string {
    const inner = element.children
      .map((child) => {
        if (child.kind !== 'element') return child.text
        if (child.name !== 'Demo') throw this.unknown(child)
        return this.htmlDemo(child)
      })
      .join('')
    const flavor = this.attr(element, 'flavor')
    const attrs = {
      'data-flavor': flavor,
      'data-theme': flavor === undefined ? undefined : flavor === 'daybreak' ? 'light' : 'dark',
      'data-accent': this.attr(element, 'accent'),
    }
    const scope = Object.entries(attrs)
      .flatMap(([name, value]) =>
        value === undefined ? [] : [' ' + name + '=' + JSON.stringify(value)],
      )
      .join('')
    return scope === '' ? inner : '\n<div' + scope + '>\n' + trimBlankLines(inner) + '\n</div>\n'
  }

  demo(element: ElementNode, next: Node | undefined): string {
    const children = element.children.filter(
      (child) => child.kind !== 'text' || child.text.trim() !== '',
    )
    const island =
      children.length === 1 && children[0]?.kind === 'element' ? children[0] : undefined
    if (island !== undefined) {
      const spec = this.spec(island)
      if (spec !== undefined && this.sourceDemo(spec)) {
        return next?.kind === 'element' &&
          next.name === 'Code' &&
          this.rawImport(next) === spec + '?raw'
          ? ''
          : this.sourceListing(spec)
      }
    }
    const components = children.filter((child) => child.kind === 'element')
    if (components.every((child) => child.name === 'Demo')) {
      return fence(trimBlankLines(dedent(this.htmlDemo(element))), 'html')
    }
    const language = this.inlineLanguage(components[0] ?? element)
    if (language === undefined) throw this.unknown(components[0] ?? element)
    return fence(
      trimBlankLines(
        dedent(
          element.children
            .map((child) => (child.kind === 'element' ? this.inlineSource(child) : child.text))
            .join(''),
        ),
      ),
      language,
    )
  }

  renderNodes(nodes: readonly Node[]): string {
    let out = ''
    nodes.forEach((node, index) => {
      if (node.kind !== 'element') {
        out += node.text
        return
      }
      const rendered = this.renderElement(
        node,
        nodes.slice(index + 1).find((next) => next.kind !== 'text' || next.text.trim() !== ''),
      )
      const indented = rendered.replace(/\n(?=[^\n])/g, `\n${node.indent}`)
      out +=
        BLOCK.has(node.name) || isWidgetBlock(rendered) ? `\n${node.indent}${indented}\n` : indented
    })
    return out
  }

  content(element: ElementNode): string {
    return trimBlankLines(dedent(this.renderNodes(element.children)))
  }

  renderElement(element: ElementNode, next: Node | undefined): string {
    const { name } = element
    const starlight = renderStarlight(name, {
      attr: (attr) => this.attr(element, attr),
      content: () => this.content(element),
      code: () => this.codeAttr(element),
    })
    if (starlight !== undefined) return starlight
    switch (name) {
      case 'CssDemo': {
        const title = this.attr(element, 'title')
        return fence(
          this.codeAttr(element).trim(),
          `html${title === undefined ? '' : ` title="${title}"`}`,
        )
      }
      case 'Demo':
        return this.demo(element, next)
      default: {
        const spec = this.spec(element)
        if (spec === undefined) throw this.unknown(element)
        const rendered = this.#options.widgets?.(name, {
          route: this.#options.route,
          attr: (attr) => this.attr(element, attr),
        })
        if (rendered !== undefined && rendered !== '') return rendered
        if (this.sourceDemo(spec)) return this.sourceListing(spec)
        const language = this.inlineLanguage(element)
        if (language !== undefined) return fence(this.inlineSource(element), language)
        throw this.unknown(element)
      }
    }
  }
}

function isWidgetBlock(rendered: string): boolean {
  return rendered.startsWith('|') || rendered.startsWith('`') || rendered.startsWith('\n')
}

/** Converts one docs page from MDX to Markdown. */
export function convertMdx(source: string, options: ConvertOptions): ConvertedPage {
  const { data, body } = parseFrontmatter(source.replace(/\r\n/g, '\n'))
  const module = extractModule(body, options.file)
  const tree = buildTree(tokenize(module.body, module, options.file), options.file)
  const title = data['title'] ?? ''
  const renderer = new Renderer(module, options)
  // Page-local anchors become route links, so the generator can resolve them like any other.
  const markdown = mapProse(renderer.renderNodes(tree), (prose) =>
    prose.replace(
      /\]\(#([^)\s]+)\)/g,
      (_, anchor: string) => `](/${pageId(options.route)}#${anchor})`,
    ),
  )
  return { title, description: data['description'] ?? '', body: tidy(markdown) }
}

/** URL path of a page id without the leading slash: 'vue/index' -> 'vue/', 'index' -> ''. */
function pageId(route: string): string {
  return route === 'index' ? '' : `${route.replace(/\/?index$/, '')}/`
}
