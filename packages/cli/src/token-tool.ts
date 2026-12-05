import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import * as z from 'zod'
import type { DocsData } from './data.ts'
import { failure, text } from './mcp-content.ts'
import { closest } from './search.ts'

export function registerTokenTool(server: McpServer, data: DocsData): void {
  server.registerTool(
    'get-tokens',
    {
      title: 'Read Static Bloom color tokens',
      description:
        'Returns the semantic color roles (--sb-<role>, Tailwind key <role>) with the palette color and hex they resolve to, and the 24 palette colors, for one flavor or all four.',
      inputSchema: {
        flavor: z
          .string()
          .optional()
          .describe('dusk, midnight (the default), blackout or daybreak (light).'),
      },
      annotations: { readOnlyHint: true },
    },
    ({ flavor }) => {
      const tokens = data.tokens()
      const choices = Object.entries(tokens.flavors)
      const wanted = flavor?.trim().toLowerCase()
      const selected = choices
        .filter(([id]) => wanted === undefined || id === wanted)
        .map(([, entry]) => entry)
      if (wanted !== undefined && selected.length === 0) {
        const ids = choices.map(([id]) => id)
        return failure(
          `Unknown flavor "${flavor}". Flavors: ${ids.join(', ')}. Closest: ${closest(wanted, ids, 1).join('')}.`,
        )
      }
      const header = (first: string, second: string): string =>
        `| ${first} | ${second} | ${selected.map((f) => f.name).join(' | ')} |\n| --- | --- | ${selected.map(() => '---').join(' | ')} |`
      const roles = Object.entries(tokens.semanticRoles).map(
        ([role, color]) =>
          `| \`--sb-${role}\` | \`${color}\` | ${selected.map((f) => `\`${f.colors[color] ?? ''}\``).join(' | ')} |`,
      )
      const colorNames = Object.keys(selected[0]?.colors ?? {})
      const colors = colorNames.map(
        (color) =>
          `| \`--sb-${paletteKey(color)}\` | \`sb-${paletteKey(color)}\` | ${selected.map((f) => `\`${f.colors[color] ?? ''}\``).join(' | ')} |`,
      )
      return text(
        [
          `Static Bloom color tokens. The default dark flavor is ${tokens.defaultFlavor}; Daybreak is the light flavor. Set data-flavor and its matching data-theme to switch. The tables use the default accent for each flavor.`,
          `## Semantic roles\n\nUse the CSS variable, or the role as a Tailwind key (bg-primary, text-fg-muted).\n\n${header('CSS variable', 'Palette color')}\n${roles.join('\n')}`,
          `## Palette\n\n${header('CSS variable', 'Tailwind key')}\n${colors.join('\n')}`,
        ].join('\n\n'),
      )
    },
  )
}

const paletteKey = (name: string): string => name.replace(/(\d)/, '-$1')
