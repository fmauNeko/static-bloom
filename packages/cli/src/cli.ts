#!/usr/bin/env node
/* The `static-bloom` command. */
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { parseArgs } from 'node:util'
import { agentsMd } from './agents-md.ts'

const USAGE = `Usage: static-bloom <command> [options]

Commands:
  agents-md   Write the Static Bloom docs index of the installed packages into AGENTS.md
  mcp         Serve the Static Bloom docs over MCP (stdio, or Streamable HTTP with --http)

Options for agents-md:
  --cwd <dir>     Project directory (default: the current directory)
  --file <name>   File to write, relative to --cwd (default: AGENTS.md)
  --dry-run       Print the index without writing anything

Options for mcp:
  --http          Serve Streamable HTTP at /mcp instead of stdio
  --host <addr>   Address to listen on (default: 127.0.0.1; 0.0.0.0 for every interface)
  --port <n>      Port to listen on (default: 8080)

Sign-in for mcp --http, from the environment (STATIC_BLOOM_OAUTH_ISSUER turns it on):
  STATIC_BLOOM_OAUTH_ISSUER         Authorization server that signs agents in
  STATIC_BLOOM_OAUTH_RESOURCE       This server's public URL, such as https://docs.example.com/mcp
  STATIC_BLOOM_OAUTH_AUDIENCE       Value the access token's audience must include
  STATIC_BLOOM_OAUTH_SCOPES         Scopes agents request, separated by spaces (optional)
  STATIC_BLOOM_OAUTH_ROLE_CLAIM     Claim that lists the caller's roles (optional)
  STATIC_BLOOM_OAUTH_ROLE           Role the caller must hold in that claim (optional)
  STATIC_BLOOM_OAUTH_CLIENT_ID      Client the server introspects tokens as
  STATIC_BLOOM_OAUTH_CLIENT_SECRET  That client's secret

  -h, --help      Show this help
  -v, --version   Show the version`

const DEFAULT_PORT = 8080

function parsePort(value: string | undefined): number | undefined {
  if (value === undefined) return DEFAULT_PORT
  const port = /^\d{1,5}$/.test(value) ? Number(value) : Number.NaN
  return port <= 65_535 ? port : undefined
}

function version(): string {
  const file = path.join(import.meta.dirname, '..', 'package.json')
  return (JSON.parse(readFileSync(file, 'utf8')) as { version: string }).version
}

export async function main(argv: readonly string[]): Promise<number> {
  let parsed
  try {
    parsed = parseArgs({
      args: [...argv],
      allowPositionals: true,
      options: {
        cwd: { type: 'string' },
        file: { type: 'string' },
        'dry-run': { type: 'boolean' },
        http: { type: 'boolean' },
        host: { type: 'string' },
        port: { type: 'string' },
        help: { type: 'boolean', short: 'h' },
        version: { type: 'boolean', short: 'v' },
      },
    })
  } catch (error) {
    console.error(`${error instanceof Error ? error.message : String(error)}\n\n${USAGE}`)
    return 1
  }
  const { values, positionals } = parsed
  if (values.version === true) {
    console.log(version())
    return 0
  }
  const [command, ...extra] = positionals
  if (values.help === true || command === undefined) {
    console.log(USAGE)
    return values.help === true ? 0 : 1
  }
  if (extra.length > 0) {
    console.error(`Unexpected argument: ${extra.join(' ')}\n\n${USAGE}`)
    return 1
  }
  switch (command) {
    case 'agents-md':
      return agentsMd({
        cwd: path.resolve(values.cwd ?? process.cwd()),
        ...(values.file === undefined ? {} : { file: values.file }),
        dryRun: values['dry-run'] === true,
      })
    case 'mcp': {
      if (values.http !== true) {
        if (values.host !== undefined || values.port !== undefined) {
          console.error(`--host and --port need --http\n\n${USAGE}`)
          return 1
        }
        const { runMcp } = await import('./mcp.ts')
        await runMcp()
        return 0
      }
      const port = parsePort(values.port)
      if (port === undefined) {
        console.error(`Invalid --port: ${values.port}\n\n${USAGE}`)
        return 1
      }
      const { OAuthConfigError, oauthFromEnv } = await import('./oauth.ts')
      let oauth: ReturnType<typeof oauthFromEnv>
      try {
        oauth = oauthFromEnv(process.env)
      } catch (error) {
        if (!(error instanceof OAuthConfigError)) throw error
        console.error(`${error.message}\n\n${USAGE}`)
        return 1
      }
      const { runHttp } = await import('./http.ts')
      await runHttp({
        host: values.host ?? '127.0.0.1',
        port,
        ...(oauth === undefined ? {} : { oauth }),
      })
      return 0
    }
    default:
      console.error(`Unknown command: ${command}\n\n${USAGE}`)
      return 1
  }
}

const code = await main(process.argv.slice(2))
if (code !== 0) process.exitCode = code
