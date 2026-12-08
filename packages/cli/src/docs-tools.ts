import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import * as z from 'zod'
import type { DocsData } from './data.ts'
import { failure, packageTools, PACKAGE_HINT, text } from './mcp-content.ts'
import { filterSections } from './markdown.ts'
import type { DocPage } from './data.ts'
import { closest, scoreDoc } from './search.ts'

export function registerDocsTools(server: McpServer, data: DocsData): void {
  const { index } = data
  const { packages, checkPackage, label } = packageTools(data)
  /** Doc pages, with the foundations (shipped by every package) listed once. */
  const pages = (short: string | undefined): DocPage[] => {
    const firstWithFoundations = index.docs.find((page) =>
      page.path.startsWith('foundations/'),
    )?.package
    return index.docs.filter((page) =>
      short !== undefined
        ? page.package === short
        : !page.path.startsWith('foundations/') || page.package === firstWithFoundations,
    )
  }
  const describePage = (page: DocPage): string =>
    `- ${page.package}/${page.path}: ${page.title}. ${page.description}`

  server.registerTool(
    'search-docs',
    {
      title: 'Search Static Bloom docs',
      description:
        'Finds Static Bloom docs pages (setup, foundations such as flavors and color roles, Tailwind utilities, Astro and Starlight setup, component pages, and the AI tooling: the install guide, the AGENTS.md index and the MCP setup of each agent) by topic. Without a query, lists every page.',
      inputSchema: {
        query: z
          .string()
          .optional()
          .describe('Topic, such as "flavor persistence" or "tailwind setup".'),
        package: z.string().optional().describe(PACKAGE_HINT),
      },
      annotations: { readOnlyHint: true },
    },
    ({ query, package: pkg }) => {
      const short = checkPackage(pkg)
      if (typeof short === 'object') return short
      const pool = pages(short)
      if (query === undefined || query.trim() === '') {
        return text(
          `${pool.length} pages. Read one with get-docs-page:\n${pool.map(describePage).join('\n')}`,
        )
      }
      const ranked = pool
        .map((page) => ({ page, score: scoreDoc(page, query) }))
        .filter((item) => item.score > 0)
        .sort((a, b) => b.score - a.score || a.page.path.localeCompare(b.page.path))
        .slice(0, 15)
      if (ranked.length === 0) return text(`No page matches "${query}".`)
      return text(
        `Pages matching "${query}", best first. Read one with get-docs-page:\n${ranked.map((item) => describePage(item.page)).join('\n')}`,
      )
    },
  )

  server.registerTool(
    'get-docs-page',
    {
      title: 'Read a Static Bloom docs page',
      description:
        'Returns a docs page as Markdown. The path is the package then the file, as search-docs lists it: "vue/index.md", "css/components/dialog.md", "tailwind/utilities.md", "foundations/flavors.md", or "cli/install.md" for the install guide.',
      inputSchema: {
        path: z.string().describe('Package and file, such as "vue/index.md".'),
        headings: z
          .array(z.string())
          .optional()
          .describe('Only return the ## sections whose heading contains one of these.'),
      },
      annotations: { readOnlyHint: true },
    },
    ({ path: requested, headings }) => {
      let file = requested
        .trim()
        .replace(/\\/g, '/')
        .replace(/^(\.\/)?(node_modules\/)?@static-bloom\//, '')
        .replace(/^\/+/, '')
      const first = file.split('/')[0] ?? ''
      let short = packages.has(first) ? first : undefined
      if (short !== undefined) file = file.slice(first.length + 1)
      file = file.replace(/^dist\/docs\//, '')
      if (!file.endsWith('.md')) file = `${file.replace(/\/$/, '') || 'index'}.md`
      const page = index.docs.find(
        (candidate) =>
          candidate.path === file && (short === undefined || candidate.package === short),
      )
      if (page === undefined) {
        const all = index.docs.map((candidate) => `${candidate.package}/${candidate.path}`)
        return failure(
          `No docs page "${requested}". Closest matches: ${closest(requested, all).join(', ')}.`,
        )
      }
      short = page.package
      let markdown = data.read(short, page.path)
      if (headings !== undefined && headings.length > 0) {
        const filtered = filterSections(markdown, headings)
        if (filtered.missing.length > 0) {
          return failure(
            `${short}/${page.path} has no section matching ${filtered.missing.map((h) => `"${h}"`).join(', ')}. Sections: ${filtered.available.join(', ')}.`,
          )
        }
        markdown = filtered.text
      }
      return text(`Source: ${label(short)}, dist/docs/${page.path}\n\n${markdown}`)
    },
  )
}
