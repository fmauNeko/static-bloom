import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { registerComponentTools } from './component-tools.ts'
import { DocsData } from './data.ts'
import { registerDocsTools } from './docs-tools.ts'
import { registerTokenTool } from './token-tool.ts'

const INSTRUCTIONS =
  'Static Bloom is a neon design system for websites' +
  // theme:static-bloom
  ' and OPEN//77 in-game UIs' +
  // /theme
  '. It includes CSS (sb-* classes, @static-bloom/css), a Tailwind CSS v4 theme (@static-bloom/tailwind), Vue 3 components on Reka UI (Sb*, @static-bloom/vue; wrap the application with SbProvider), an Astro integration (@static-bloom/astro), a Starlight theme (@static-bloom/starlight) and a palette (@static-bloom/palette). Before writing Static Bloom code, call search-components or search-docs, then use get-component, get-component-api, or get-docs-page to check the API and examples for this version. To add Static Bloom to a project, or to set up its AGENTS.md docs index, this MCP server and the agent skill, read cli/install.md with get-docs-page and follow it.'

export function createServer(data = new DocsData()): McpServer {
  const server = new McpServer(
    { name: 'static-bloom', title: 'Static Bloom', version: data.index.cli },
    { instructions: INSTRUCTIONS },
  )
  registerComponentTools(server, data)
  registerDocsTools(server, data)
  registerTokenTool(server, data)
  server.registerPrompt(
    'install',
    {
      title: 'Install Static Bloom',
      description:
        'Adds Static Bloom to the current project and sets up its AI tooling (the AGENTS.md docs index, this MCP server and the agent skill), following the install guide.',
    },
    () => ({
      messages: [{ role: 'user', content: { type: 'text', text: data.read('cli', 'install.md') } }],
    }),
  )
  return server
}

export async function runMcp(): Promise<void> {
  await createServer().connect(new StdioServerTransport())
}
