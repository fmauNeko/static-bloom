import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import * as z from 'zod'
import type { DocsData } from './data.ts'
import { failure, packageTools, PACKAGE_HINT, text } from './mcp-content.ts'
import { filterSections } from './markdown.ts'
import type { CallToolResult } from '@modelcontextprotocol/sdk/types.js'
import type { ComponentInfo } from './data.ts'
import { closest, normalize, scoreComponent } from './search.ts'

export function registerComponentTools(server: McpServer, data: DocsData): void {
  const { index } = data
  const { checkPackage, label } = packageTools(data)
  /** Components matching a name or part, Vue first; exact names before normalized ones. */
  const findComponents = (name: string): ComponentInfo[] => {
    const owns = (entry: ComponentInfo, test: (candidate: string) => boolean): boolean =>
      test(entry.name) || entry.parts.some(test)
    const bare = name.trim().replace(/^\./, '')
    const exact = index.components.filter((entry) => owns(entry, (candidate) => candidate === bare))
    if (exact.length > 0) return exact
    const target = normalize(name)
    // A class-style name (sb-dialog) prefers the CSS component, anything else the Vue one.
    const preferred = /^sb-/i.test(bare) ? 'css' : 'vue'
    return index.components
      .filter((entry) => owns(entry, (candidate) => normalize(candidate) === target))
      .sort((a, b) => (a.kind === b.kind ? 0 : a.kind === preferred ? -1 : 1))
  }
  const unknownComponent = (name: string): CallToolResult => {
    const names = index.components.flatMap((entry) => [entry.name, ...entry.parts])
    return failure(
      `No Static Bloom component named "${name}". Closest matches: ${closest(name, names).join(', ')}. Use search-components to browse.`,
    )
  }
  const describe = (entry: ComponentInfo): string =>
    `- ${entry.name} (${entry.kind}, @static-bloom/${entry.package}, ${entry.file})${entry.summary === '' ? '' : `: ${entry.summary}`}`

  server.registerTool(
    'search-components',
    {
      title: 'Search Static Bloom components',
      description:
        'Finds Static Bloom components (Vue Sb* components and sb-* CSS classes) by name, synonym or purpose, such as "modal" or "date picker". Without a query, lists every component.',
      inputSchema: {
        query: z.string().optional().describe('What the component is or does, or its name.'),
        package: z.string().optional().describe(PACKAGE_HINT),
      },
      annotations: { readOnlyHint: true },
    },
    ({ query, package: pkg }) => {
      const short = checkPackage(pkg)
      if (typeof short === 'object') return short
      const pool = index.components.filter(
        (entry) => short === undefined || entry.package === short,
      )
      if (query === undefined || query.trim() === '') {
        return text(`${pool.length} components:\n${pool.map(describe).join('\n')}`)
      }
      const ranked = pool
        .map((entry) => ({ entry, score: scoreComponent(entry, query) }))
        .filter((item) => item.score > 0)
        .sort(
          (a, b) =>
            b.score - a.score ||
            (a.entry.kind === b.entry.kind ? 0 : a.entry.kind === 'vue' ? -1 : 1) ||
            a.entry.name.localeCompare(b.entry.name),
        )
        .slice(0, 15)
      if (ranked.length === 0) {
        return text(
          `No component matches "${query}". Try search-docs, or search-components without a query to list them all.`,
        )
      }
      return text(
        `Components matching "${query}", best first. Read one with get-component:\n${ranked.map((item) => describe(item.entry)).join('\n')}`,
      )
    },
  )

  server.registerTool(
    'get-component',
    {
      title: 'Read a Static Bloom component',
      description:
        "Returns a component's documentation as Markdown: usage, examples, anatomy, props tables and, for Vue, the generated API. Accepts a Vue name (SbDialog), one of its parts (SbDialogTitle) or a CSS class (sb-dialog).",
      inputSchema: {
        name: z.string().describe('Component name, part or CSS class.'),
        sections: z
          .array(z.string())
          .optional()
          .describe(
            'Only return the ## sections whose heading contains one of these, such as "API".',
          ),
      },
      annotations: { readOnlyHint: true },
    },
    ({ name, sections }) => {
      const [entry, ...others] = findComponents(name)
      if (entry === undefined) return unknownComponent(name)
      let markdown = data.read(entry.package, entry.file)
      if (sections !== undefined && sections.length > 0) {
        const filtered = filterSections(markdown, sections)
        if (filtered.missing.length > 0) {
          return failure(
            `${entry.name} has no section matching ${filtered.missing.map((s) => `"${s}"`).join(', ')}. Sections: ${filtered.available.join(', ')}.`,
          )
        }
        markdown = filtered.text
      }
      const also =
        others.length === 0
          ? ''
          : `\nAlso matching: ${others.map((other) => `${other.name} (${other.kind})`).join(', ')}.`
      return text(`Source: ${label(entry.package)}, dist/docs/${entry.file}${also}\n\n${markdown}`)
    },
  )

  const prop = z.object({
    name: z.string(),
    type: z.string(),
    default: z.string().optional(),
    required: z.boolean(),
    description: z.string(),
  })
  const member = z.object({ name: z.string(), type: z.string(), description: z.string() })
  server.registerTool(
    'get-component-api',
    {
      title: 'Read a Vue component API',
      description:
        'Returns the props, events and slots of a Static Bloom Vue component and of every part in its family, generated from the component sources.',
      inputSchema: { name: z.string().describe('Vue component or part, such as SbSelect.') },
      outputSchema: {
        component: z.string(),
        package: z.string(),
        components: z.array(
          z.object({
            name: z.string(),
            source: z.string(),
            props: z.array(prop),
            events: z.array(member),
            slots: z.array(member),
          }),
        ),
      },
      annotations: { readOnlyHint: true },
    },
    ({ name }) => {
      const entry = findComponents(name).find((candidate) => candidate.kind === 'vue')
      if (entry === undefined) {
        const css = findComponents(name)[0]
        if (css !== undefined) {
          return failure(
            `${css.name} is a CSS component: it has classes, not props. Read it with get-component.`,
          )
        }
        return unknownComponent(name)
      }
      const api = data.api(entry.package)
      const components = [entry.name, ...entry.parts].flatMap((member) => {
        const found = api[member]
        if (found === undefined) return []
        return [
          {
            name: member,
            source: found.source,
            props: [...found.props],
            events: [...found.events],
            slots: [...found.slots],
          },
        ]
      })
      const lines = components.map((component) => {
        const props = component.props.map(
          (p) =>
            `  - ${p.name}${p.required ? '' : '?'}: ${p.type}${p.default === undefined ? '' : ` = ${p.default}`}${p.description === '' ? '' : ` (${p.description})`}`,
        )
        const events = component.events.map((e) => `  - @${e.name}: ${e.type}`)
        const slots = component.slots.map(
          (s) => `  - #${s.name}${s.type === '{}' ? '' : `: ${s.type}`}`,
        )
        return [
          `${component.name}`,
          props.length > 0 ? ` props:\n${props.join('\n')}` : ' props: none',
          events.length > 0 ? ` events:\n${events.join('\n')}` : ' events: none',
          slots.length > 0 ? ` slots:\n${slots.join('\n')}` : ' slots: none',
        ].join('\n')
      })
      const structured = {
        component: entry.name,
        package: `@static-bloom/${entry.package}`,
        components,
      }
      return {
        content: [
          {
            type: 'text',
            text: `API of ${entry.name} and its parts (${label(entry.package)}):\n\n${lines.join('\n\n')}`,
          },
        ],
        structuredContent: structured,
      }
    },
  )
}
