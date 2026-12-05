/* `static-bloom mcp --http`: the MCP server over Streamable HTTP at /mcp. It is stateless: each POST gets
   its own server and transport, so any replica can answer any request. With the STATIC_BLOOM_OAUTH_*
   settings, it answers only agents that signed in (see oauth.ts). */
import { once } from 'node:events'
import { createServer as createHttpServer } from 'node:http'
import type { IncomingMessage, RequestListener, Server, ServerResponse } from 'node:http'
import { isIP } from 'node:net'
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js'
import { DocsData } from './data.ts'
import { createServer } from './mcp.ts'
import { AuthorizationServerError, createGuard } from './oauth.ts'
import type { Guard, OAuthOptions, Refusal } from './oauth.ts'

function isLoopback(hostname: string): boolean {
  return (
    ['localhost', '::1', '[::1]'].includes(hostname) ||
    (isIP(hostname) === 4 && hostname.startsWith('127.'))
  )
}

function hostnameOf(value: string): string | undefined {
  try {
    return new URL(value.includes('://') ? value : `http://${value}`).hostname
  } catch (error) {
    if (error instanceof TypeError) return undefined
    throw error
  }
}

function reply(
  res: ServerResponse,
  {
    status,
    message,
    headers,
  }: {
    readonly status: number
    readonly message: string
    readonly headers?: Readonly<Record<string, string>>
  },
): void {
  res.writeHead(status, { 'Content-Type': 'application/json', ...headers })
  res.end(JSON.stringify({ jsonrpc: '2.0', error: { code: -32000, message }, id: null }))
}

async function serve(data: DocsData, req: IncomingMessage, res: ServerResponse): Promise<void> {
  const server = createServer(data)
  const transport = new StreamableHTTPServerTransport({
    enableJsonResponse: true,
  })
  res.on('close', () => void server.close())
  try {
    await server.connect(transport)
    await transport.handleRequest(req, res)
  } catch (error) {
    console.error(error)
    if (!res.headersSent) reply(res, { status: 500, message: 'Internal server error.' })
    else res.destroy()
  }
}

function serveMetadata(guard: Guard, req: IncomingMessage, res: ServerResponse): void {
  if (req.method === 'OPTIONS') {
    res
      .writeHead(204, {
        'Access-Control-Allow-Methods': 'GET',
        'Access-Control-Allow-Headers': 'MCP-Protocol-Version',
        'Access-Control-Max-Age': '86400',
      })
      .end()
    return
  }
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    reply(res, {
      status: 405,
      message: 'Method not allowed.',
      headers: { Allow: 'GET, HEAD, OPTIONS' },
    })
    return
  }
  res
    .writeHead(200, { 'Content-Type': 'application/json' })
    .end(req.method === 'HEAD' ? undefined : guard.metadata)
}

/**
 * Checks the access token of a request. A request without one, or with one the guard refuses, gets
 * a challenge that tells the agent where to sign in, and the function returns false.
 */
async function authorized(
  guard: Guard,
  req: IncomingMessage,
  res: ServerResponse,
): Promise<boolean> {
  const token = /^Bearer +([\w.~+/-]+=*)$/i.exec(req.headers.authorization ?? '')?.[1]
  if (token === undefined) {
    reply(res, {
      status: 401,
      message: 'Sign in to use this server.',
      headers: { 'WWW-Authenticate': guard.challenge() },
    })
    return false
  }
  let refusal: Refusal | undefined
  try {
    refusal = await guard.check(token)
  } catch (error) {
    if (!(error instanceof AuthorizationServerError)) throw error
    console.error(error)
    reply(res, {
      status: 503,
      message: 'The authorization server is unavailable.',
      headers: { 'Retry-After': '10' },
    })
    return false
  }
  if (refusal === undefined) return true
  reply(res, {
    status: refusal.status,
    message: refusal.description,
    headers: { 'WWW-Authenticate': guard.challenge(refusal) },
  })
  return false
}

/**
 * Answers POST /mcp, its CORS preflight and GET /healthz, and with a `guard`, the resource
 * metadata. With `loopbackOnly`, for a server on 127.0.0.1, it refuses any Host or Origin that is
 * not loopback, so a web page cannot reach it through DNS rebinding. Otherwise any origin may call
 * it: the docs it serves are public, unless the guard asks for an access token.
 */
function createHttpHandler(
  data: DocsData,
  { loopbackOnly, guard }: { readonly loopbackOnly: boolean; readonly guard: Guard | undefined },
): RequestListener {
  const allowed = (value: string | undefined): boolean => {
    if (!loopbackOnly) return true
    const hostname = value === undefined ? undefined : hostnameOf(value)
    return hostname !== undefined && isLoopback(hostname)
  }
  return (req, res) => {
    const { host, origin } = req.headers
    if (!allowed(host) || (origin !== undefined && !allowed(origin))) {
      reply(res, {
        status: 403,
        message: 'Forbidden: this server only accepts loopback Host and Origin headers.',
      })
      return
    }
    if (origin !== undefined) {
      res.setHeader('Access-Control-Allow-Origin', loopbackOnly ? origin : '*')
      if (loopbackOnly) res.setHeader('Vary', 'Origin')
      if (guard !== undefined) res.setHeader('Access-Control-Expose-Headers', 'WWW-Authenticate')
    }
    const pathname = req.url?.split('?', 1)[0]
    if (pathname === '/healthz' && (req.method === 'GET' || req.method === 'HEAD')) {
      res.writeHead(200, { 'Content-Type': 'text/plain' }).end('ok\n')
      return
    }
    if (guard !== undefined && pathname !== undefined && guard.metadataPaths.has(pathname)) {
      serveMetadata(guard, req, res)
      return
    }
    if (pathname !== '/mcp') {
      res.writeHead(404, { 'Content-Type': 'text/plain' }).end('Not found\n')
      return
    }
    if (req.method === 'OPTIONS') {
      res
        .writeHead(204, {
          'Access-Control-Allow-Methods': 'POST',
          'Access-Control-Allow-Headers':
            'Accept, Authorization, Content-Type, Last-Event-ID, Mcp-Protocol-Version, Mcp-Session-Id',
          'Access-Control-Max-Age': '86400',
        })
        .end()
      return
    }
    if (req.method !== 'POST') {
      // Without sessions there is no stream to open with GET and nothing to end with DELETE.
      reply(res, {
        status: 405,
        message: 'Method not allowed.',
        headers: { Allow: 'POST, OPTIONS' },
      })
      return
    }
    if (guard === undefined) {
      void serve(data, req, res)
      return
    }
    authorized(guard, req, res)
      .then((ok) => (ok ? serve(data, req, res) : undefined))
      .catch((error: unknown) => {
        console.error(error)
        if (!res.headersSent) reply(res, { status: 500, message: 'Internal server error.' })
        else res.destroy()
      })
  }
}

export async function listen({
  host,
  port,
  data = new DocsData(),
  oauth,
}: {
  readonly host: string
  readonly port: number
  readonly data?: DocsData
  readonly oauth?: OAuthOptions
}): Promise<Server> {
  const server = createHttpServer()
  // Outlast the idle connections a reverse proxy keeps open (Traefik: 90 s), so the proxy never
  // sends a request on a connection Node is closing.
  server.keepAliveTimeout = 95_000
  server.listen(port, host)
  await once(server, 'listening')
  server.on(
    'request',
    createHttpHandler(data, {
      loopbackOnly: isLoopback(tcpAddress(server).address),
      guard: oauth === undefined ? undefined : createGuard(oauth),
    }),
  )
  return server
}

export async function runHttp(options: {
  readonly host: string
  readonly port: number
  readonly oauth?: OAuthOptions
}): Promise<void> {
  const server = await listen(options)
  const { address, port } = tcpAddress(server)
  const shown = address.includes(':') ? `[${address}]` : address
  console.log(`Static Bloom MCP server: http://${shown}:${port}/mcp`)
  if (options.oauth !== undefined) console.log(`Agents sign in through ${options.oauth.issuer}`)
  const stop = (): void => {
    server.close()
  }
  process.once('SIGINT', stop)
  process.once('SIGTERM', stop)
  try {
    await once(server, 'close')
  } finally {
    process.off('SIGINT', stop)
    process.off('SIGTERM', stop)
  }
}

function tcpAddress(server: Server) {
  const address = server.address()
  if (address === null || typeof address === 'string')
    throw new TypeError('Expected a TCP listener.')
  return address
}
