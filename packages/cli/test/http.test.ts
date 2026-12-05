import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { createInterface } from 'node:readline'
import { createServer, request } from 'node:http'
import type { IncomingHttpHeaders, Server } from 'node:http'
import path from 'node:path'
import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js'
import { LATEST_PROTOCOL_VERSION } from '@modelcontextprotocol/sdk/types.js'
import type { CallToolResult } from '@modelcontextprotocol/sdk/types.js'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { DocsData } from '../src/data.ts'
import { listen } from '../src/http.ts'

const data = new DocsData(path.resolve(import.meta.dirname, '../dist/data'))

interface Reply {
  readonly status: number
  readonly headers: IncomingHttpHeaders
  readonly body: string
}

/** A raw request, so a test can send any Host or Origin header. */
function send(
  url: string,
  method: string,
  {
    headers,
    body,
  }: { readonly headers?: Readonly<Record<string, string>>; readonly body?: string } = {},
): Promise<Reply> {
  return new Promise((resolve, reject) => {
    const req = request(url, { method, headers }, (res) => {
      let text = ''
      res.setEncoding('utf8')
      res.on('data', (chunk: string) => {
        text += chunk
      })
      res.on('end', () =>
        resolve({ status: res.statusCode ?? 0, headers: res.headers, body: text }),
      )
    })
    req.on('error', reject)
    req.end(body)
  })
}

function urlOf(server: Server, pathname: string): string {
  const address = server.address()
  if (address === null || typeof address === 'string')
    throw new TypeError('Expected a TCP listener.')
  return `http://127.0.0.1:${address.port}${pathname}`
}

const post = { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' }
const initialize = JSON.stringify({
  jsonrpc: '2.0',
  id: 1,
  method: 'initialize',
  params: {
    protocolVersion: LATEST_PROTOCOL_VERSION,
    capabilities: {},
    clientInfo: { name: 'test', version: '1.0.0' },
  },
})

let local: Server

beforeAll(async () => {
  local = await listen({ host: '127.0.0.1', port: 0, data })
})
afterAll(async () => {
  local.close()
  await once(local, 'close')
})

describe('static-bloom mcp --http', () => {
  it('serves the tools to a Streamable HTTP client', async () => {
    const client = new Client({ name: 'test', version: '1.0.0' })
    await client.connect(new StreamableHTTPClientTransport(new URL(urlOf(local, '/mcp'))))
    try {
      const { tools } = await client.listTools()
      expect(tools.map((tool) => tool.name).sort()).toEqual([
        'get-component',
        'get-component-api',
        'get-docs-page',
        'get-tokens',
        'search-components',
        'search-docs',
      ])
      expect(client.getInstructions()).toMatch(/call search-components or search-docs/)
      const result = (await client.callTool({
        name: 'get-component',
        arguments: { name: 'SbDialogTitle' },
      })) as CallToolResult
      const first = result.content[0]
      expect(first?.type === 'text' ? first.text : '').toMatch(
        /^Source: @static-bloom\/vue \S+, dist\/docs\/components\/dialog\.md/,
      )
    } finally {
      await client.close()
    }
  })

  it('rejects GET and DELETE on /mcp, serves /healthz, and returns 404 elsewhere', async () => {
    const stream = await send(urlOf(local, '/mcp'), 'GET', {
      headers: { Accept: 'text/event-stream' },
    })
    expect(stream.status).toBe(405)
    expect(stream.headers.allow).toBe('POST, OPTIONS')
    expect((await send(urlOf(local, '/mcp'), 'DELETE')).status).toBe(405)
    const health = await send(urlOf(local, '/healthz'), 'GET')
    expect([health.status, health.body]).toEqual([200, 'ok\n'])
    expect((await send(urlOf(local, '/'), 'GET')).status).toBe(404)
  })

  it('on loopback, refuses other hosts and origins and allows local origins', async () => {
    const url = urlOf(local, '/mcp')
    expect(
      (
        await send(url, 'POST', {
          headers: { ...post, Host: '127.evil.example' },
          body: initialize,
        })
      ).status,
    ).toBe(403)
    const foreign = await send(url, 'POST', {
      headers: { ...post, Origin: 'https://evil.example' },
      body: initialize,
    })
    expect(foreign.status).toBe(403)
    const preflight = await send(url, 'OPTIONS', {
      headers: {
        Origin: 'http://localhost:5173',
        'Access-Control-Request-Method': 'POST',
      },
    })
    expect(preflight.status).toBe(204)
    expect(preflight.headers['access-control-allow-origin']).toBe('http://localhost:5173')
  })

  it('on a public address, answers any host and origin', async () => {
    const server = await listen({ host: '0.0.0.0', port: 0, data })
    try {
      const answer = await send(urlOf(server, '/mcp'), 'POST', {
        headers: { ...post, Host: 'static-bloom.dissidence.ovh', Origin: 'https://example.com' },
        body: initialize,
      })
      expect(answer.status).toBe(200)
      expect(answer.headers['access-control-allow-origin']).toBe('*')
      expect(answer.headers['mcp-session-id']).toBeUndefined()
      const preflight = await send(urlOf(server, '/mcp'), 'OPTIONS', {
        headers: { Origin: 'https://example.com', 'Access-Control-Request-Method': 'POST' },
      })
      expect(preflight.status).toBe(204)
      expect(preflight.headers['access-control-allow-origin']).toBe('*')
      expect(preflight.headers['access-control-allow-methods']).toBe('POST')
      expect(preflight.headers['access-control-allow-headers']).toMatch(/Content-Type/)
      const parsed = JSON.parse(answer.body) as { result: { serverInfo: { name: string } } }
      expect(parsed.result.serverInfo.name).toBe('static-bloom')
    } finally {
      server.close()
      await once(server, 'close')
    }
  })

  it('closes the live CLI listener and exits cleanly on SIGTERM', async () => {
    const cli = path.resolve(import.meta.dirname, '../dist/cli.js')
    // Windows force-terminates a process sent SIGTERM externally. Emit Node's signal event
    // inside the child on Windows to exercise the same production handler without killing it.
    const windows = process.platform === 'win32'
    const preload =
      "process.stdin.once('end', () => process.emit('SIGTERM')); process.stdin.resume()"
    const args = windows ? ['--import', 'data:text/javascript,' + encodeURIComponent(preload)] : []
    const child = spawn(process.execPath, [...args, cli, 'mcp', '--http', '--port', '0'], {
      stdio: ['pipe', 'pipe', 'inherit'],
    })
    const stdout = createInterface({ input: child.stdout })
    const signal = AbortSignal.timeout(6000)
    const exit = once(child, 'close')
    try {
      const [line] = await Promise.race([
        once(stdout, 'line', { signal }),
        exit.then(([code]) => {
          throw new Error(`HTTP CLI exited before listening: ${code}`)
        }),
      ])
      const url = /http:\/\/127\.0\.0\.1:\d+/.exec(String(line))?.[0]
      if (url === undefined) throw new Error(`No loopback listener in: ${line}`)
      expect((await send(url + '/healthz', 'GET')).status).toBe(200)
      if (windows) child.stdin.end()
      else child.kill('SIGTERM')
      expect(
        await Promise.race([
          exit,
          once(signal, 'abort').then(() => {
            throw new Error('HTTP CLI did not exit after SIGTERM')
          }),
        ]),
      ).toEqual([0, null])
      await expect(send(url + '/healthz', 'GET')).rejects.toMatchObject({ code: 'ECONNREFUSED' })
    } finally {
      stdout.close()
      if (child.exitCode === null && child.signalCode === null) child.kill('SIGKILL')
      await exit
    }
  }, 8000)
})

describe('static-bloom mcp --http with sign-in', () => {
  const project = '348725647281'
  const rolesClaim = `urn:zitadel:iam:org:project:${project}:roles`
  const resource = 'https://docs.example.com/mcp'
  const scopes = ['openid', `urn:zitadel:iam:org:project:id:${project}:aud`]
  // The introspection client, form-encoded in the Basic header as RFC 6749 section 2.3.1 asks.
  const basic = `Basic ${Buffer.from('introspector%40static-bloom:s3cret%2B%2F').toString('base64')}`
  const introspected: string[] = []
  let issuer: Server
  let issuerUrl: string
  let guarded: Server

  function claims(token: string): Record<string, unknown> {
    const exp = Math.floor(Date.now() / 1000) + 3600
    switch (token) {
      case 'member':
        return {
          active: true,
          iss: issuerUrl,
          aud: ['agents-app', project],
          exp,
          [rolesClaim]: { reader: { '1': 'example.com' } },
        }
      case 'outsider':
        return { active: true, iss: issuerUrl, aud: [project], exp, [rolesClaim]: {} }
      case 'stranger':
        return { active: true, iss: issuerUrl, aud: ['another-project'], exp }
      default:
        return { active: false }
    }
  }

  function call(token?: string, headers: Readonly<Record<string, string>> = {}): Promise<Reply> {
    return send(urlOf(guarded, '/mcp'), 'POST', {
      headers: {
        ...post,
        ...headers,
        ...(token === undefined ? {} : { Authorization: `Bearer ${token}` }),
      },
      body: initialize,
    })
  }

  beforeAll(async () => {
    issuer = createServer((req, res) => {
      const json = (status: number, body: unknown): void => {
        res.writeHead(status, { 'Content-Type': 'application/json' }).end(JSON.stringify(body))
      }
      if (req.url === '/.well-known/openid-configuration') {
        json(200, { issuer: issuerUrl, introspection_endpoint: `${issuerUrl}/oauth/v2/introspect` })
        return
      }
      if (req.url !== '/oauth/v2/introspect' || req.method !== 'POST') {
        json(404, {})
        return
      }
      if (req.headers.authorization !== basic) {
        json(401, { error: 'invalid_client' })
        return
      }
      let body = ''
      req.setEncoding('utf8')
      req.on('data', (chunk: string) => {
        body += chunk
      })
      req.on('end', () => {
        const token = new URLSearchParams(body).get('token') ?? ''
        introspected.push(token)
        if (token === 'unreachable') json(500, {})
        else json(200, claims(token))
      })
    })
    issuer.listen(0, '127.0.0.1')
    await once(issuer, 'listening')
    issuerUrl = urlOf(issuer, '')
    guarded = await listen({
      host: '127.0.0.1',
      port: 0,
      data,
      oauth: {
        issuer: issuerUrl,
        resource,
        audience: project,
        scopes,
        clientId: 'introspector@static-bloom',
        clientSecret: 's3cret+/',
        role: { claim: rolesClaim, name: 'reader' },
      },
    })
  })
  afterAll(async () => {
    guarded.close()
    issuer.close()
    await Promise.all([once(guarded, 'close'), once(issuer, 'close')])
  })

  it('publishes its resource metadata at the RFC 9728 path and the bare one', async () => {
    for (const pathname of [
      '/.well-known/oauth-protected-resource/mcp',
      '/.well-known/oauth-protected-resource',
    ]) {
      const metadata = await send(urlOf(guarded, pathname), 'GET')
      expect(metadata.status).toBe(200)
      expect(JSON.parse(metadata.body)).toEqual({
        resource,
        authorization_servers: [issuerUrl],
        scopes_supported: scopes,
        bearer_methods_supported: ['header'],
      })
    }
  })

  it('challenges a request without an access token', async () => {
    const challenge = await call(undefined, { Origin: 'http://localhost:5173' })
    expect(challenge.status).toBe(401)
    expect(challenge.headers['www-authenticate']).toBe(
      `Bearer resource_metadata="https://docs.example.com/.well-known/oauth-protected-resource/mcp", scope="${scopes.join(' ')}"`,
    )
    expect(challenge.headers['access-control-expose-headers']).toBe('WWW-Authenticate')
  })

  it('refuses inactive tokens, tokens for another audience and accounts without the role', async () => {
    for (const token of ['revoked', 'stranger']) {
      const refused = await call(token)
      expect(refused.status).toBe(401)
      expect(refused.headers['www-authenticate']).toMatch(/ error="invalid_token",/)
    }
    const outsider = await call('outsider')
    expect(outsider.status).toBe(403)
    expect(outsider.headers['www-authenticate']).toMatch(/ error="insufficient_scope",/)
    expect((await call('unreachable')).status).toBe(503)
  })

  it('serves a signed-in agent and introspects its token once', async () => {
    const client = new Client({ name: 'test', version: '1.0.0' })
    await client.connect(
      new StreamableHTTPClientTransport(new URL(urlOf(guarded, '/mcp')), {
        requestInit: { headers: { Authorization: 'Bearer member' } },
      }),
    )
    try {
      expect((await client.listTools()).tools).toHaveLength(6)
      expect((await client.listTools()).tools).toHaveLength(6)
    } finally {
      await client.close()
    }
    expect(introspected.filter((token) => token === 'member')).toEqual(['member'])
  })
})
