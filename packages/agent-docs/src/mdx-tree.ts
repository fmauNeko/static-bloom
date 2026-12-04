import { code } from './markdown.ts'
import { evaluate, MdxConversionError } from './mdx-module.ts'
import type { Module } from './mdx-module.ts'

export type AttrValue = string | true | { readonly expr: string }
export type Attrs = Readonly<Record<string, AttrValue>>

interface TextNode {
  readonly kind: 'text'
  readonly text: string
}
interface FenceNode {
  readonly kind: 'fence'
  readonly text: string
}
export interface ElementNode {
  readonly kind: 'element'
  readonly name: string
  readonly attrs: Attrs
  readonly indent: string
  readonly open: string
  readonly selfClosing: boolean
  readonly children: Node[]
}
export type Node = TextNode | FenceNode | ElementNode

type Token =
  | TextNode
  | FenceNode
  | {
      readonly kind: 'open'
      readonly name: string
      readonly attrs: Attrs
      readonly selfClosing: boolean
      readonly open: string
      readonly indent: string
    }
  | { readonly kind: 'close'; readonly name: string }

export function tokenize(body: string, module: Module, file: string): Token[] {
  const tokens: Token[] = []
  let text = ''
  let index = 0
  const flush = (): void => {
    if (text !== '') tokens.push({ kind: 'text', text })
    text = ''
  }
  const atLineStart = (): boolean => index === 0 || body[index - 1] === '\n'
  while (index < body.length) {
    if (atLineStart()) {
      const open = /^[ \t]*(`{3,}|~{3,})[^\n]*/.exec(
        body.slice(index, body.indexOf('\n', index) >>> 0),
      )
      if (open?.[1] !== undefined) {
        const marker = open[1]
        let end = body.indexOf('\n', index)
        let closed = false
        while (end !== -1 && !closed) {
          const next = body.indexOf('\n', end + 1)
          const line = body.slice(end + 1, next === -1 ? body.length : next)
          const close = /^[ \t]*(`{3,}|~{3,})[ \t]*$/.exec(line)
          end = next === -1 ? body.length : next
          if (
            close?.[1] !== undefined &&
            close[1][0] === marker[0] &&
            close[1].length >= marker.length
          )
            closed = true
          if (next === -1) break
        }
        flush()
        const stop = end === -1 ? body.length : end
        tokens.push({ kind: 'fence', text: body.slice(index, stop) })
        index = stop
        continue
      }
    }
    const char = body[index] ?? ''
    if (char === '`') {
      const run = /^`+/.exec(body.slice(index))?.[0] ?? '`'
      const close = body.indexOf(run, index + run.length)
      const end = close === -1 ? index + run.length : close + run.length
      const inline = body.slice(index + run.length, close)
      text +=
        close !== -1 && /<\/?[A-Z]/.test(inline) ? code(inline.trim()) : body.slice(index, end)
      index = end
      continue
    }
    if (char === '{') {
      if (body.startsWith('{/*', index)) {
        const end = body.indexOf('*/}', index)
        if (end === -1) throw new MdxConversionError(`${file}: unclosed comment`)
        index = end + 3
        continue
      }
      const end = matchBrace(body, index)
      const value = evaluate(body.slice(index + 1, end), module.exports, file)
      if (typeof value !== 'string') {
        throw new MdxConversionError(
          `${file}: unsupported expression ${body.slice(index, end + 1)}`,
        )
      }
      text += value
      index = end + 1
      continue
    }
    if (char === '<' && /[A-Z]/.test(body[index + 1] ?? '')) {
      const before = text.slice(text.lastIndexOf('\n') + 1)
      const indent = /^[ \t]*$/.test(before) ? before : ''
      const parsed = parseTag(body, index, file)
      flush()
      tokens.push({ kind: 'open', ...parsed.tag, indent, open: body.slice(index, parsed.end) })
      index = parsed.end
      continue
    }
    if (char === '<' && body[index + 1] === '/' && /[A-Z]/.test(body[index + 2] ?? '')) {
      const match = /^<\/([A-Za-z][\w.]*)\s*>/.exec(body.slice(index))
      if (match === null) throw new MdxConversionError(`${file}: malformed closing tag`)
      flush()
      tokens.push({ kind: 'close', name: match[1] ?? '' })
      index += match[0].length
      continue
    }
    text += char
    index++
  }
  flush()
  return tokens
}

/** Index of the brace closing the one at `start`, skipping strings and template literals. */
function matchBrace(source: string, start: number): number {
  let depth = 0
  let quote: string | undefined
  for (let index = start; index < source.length; index++) {
    const char = source[index]
    if (quote !== undefined) {
      if (char === '\\') index++
      else if (char === quote) quote = undefined
      continue
    }
    if (char === '"' || char === "'" || char === '`') quote = char
    else if (char === '{') depth++
    else if (char === '}' && --depth === 0) return index
  }
  throw new MdxConversionError(`unbalanced braces at ${source.slice(start, start + 60)}`)
}

function parseTag(
  source: string,
  start: number,
  file: string,
): { tag: { name: string; attrs: Attrs; selfClosing: boolean }; end: number } {
  const nameMatch = /^<([A-Za-z][\w.]*)/.exec(source.slice(start))
  if (nameMatch === null) throw new MdxConversionError(`${file}: malformed tag`)
  const name = nameMatch[1] ?? ''
  const attrs: Record<string, AttrValue> = {}
  let index = start + nameMatch[0].length
  for (;;) {
    while (/\s/.test(source[index] ?? '')) index++
    if (source.startsWith('/>', index))
      return { tag: { name, attrs, selfClosing: true }, end: index + 2 }
    if (source[index] === '>') return { tag: { name, attrs, selfClosing: false }, end: index + 1 }
    const attr = /^[\w:.-]+/.exec(source.slice(index))?.[0]
    if (attr === undefined)
      throw new MdxConversionError(`${file}: malformed attributes in <${name}>`)
    index += attr.length
    if (source[index] !== '=') {
      attrs[attr] = true
      continue
    }
    index++
    const quote = source[index]
    if (quote === '"' || quote === "'") {
      const end = source.indexOf(quote, index + 1)
      if (end === -1) throw new MdxConversionError(`${file}: unclosed attribute ${attr}`)
      attrs[attr] = source.slice(index + 1, end)
      index = end + 1
    } else if (quote === '{') {
      const end = matchBrace(source, index)
      attrs[attr] = { expr: source.slice(index + 1, end) }
      index = end + 1
    } else throw new MdxConversionError(`${file}: unquoted attribute ${attr} in <${name}>`)
  }
}

export function buildTree(tokens: readonly Token[], file: string): Node[] {
  const root: Node[] = []
  const stack: { name: string; children: Node[] }[] = [{ name: '', children: root }]
  for (const token of tokens) {
    const top = stack.at(-1)
    if (top === undefined) throw new MdxConversionError(`${file}: unbalanced tags`)
    if (token.kind === 'text' || token.kind === 'fence') top.children.push(token)
    else if (token.kind === 'open') {
      const element: ElementNode = {
        kind: 'element',
        name: token.name,
        attrs: token.attrs,
        indent: token.indent,
        open: token.open,
        selfClosing: token.selfClosing,
        children: [],
      }
      top.children.push(element)
      if (!token.selfClosing) stack.push({ name: token.name, children: element.children })
    } else {
      if (top.name !== token.name) {
        throw new MdxConversionError(`${file}: </${token.name}> closes <${top.name || 'nothing'}>`)
      }
      stack.pop()
    }
  }
  if (stack.length !== 1)
    throw new MdxConversionError(`${file}: <${stack.at(-1)?.name}> is not closed`)
  return root
}
