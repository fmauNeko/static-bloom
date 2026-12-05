/* Sign-in for `static-bloom mcp --http`. With STATIC_BLOOM_OAUTH_ISSUER set, the server is an OAuth
   protected resource: it publishes its metadata (RFC 9728), answers a request that lacks a valid
   access token with a Bearer challenge pointing at that metadata (RFC 6750), and checks each token
   with the authorization server's introspection endpoint (RFC 7662). */
import { Buffer } from 'node:buffer'
import { createHash } from 'node:crypto'

/** A sign-in setting is missing or malformed. */
export class OAuthConfigError extends Error {}

/** The authorization server could not answer, so the request gets a 503 rather than a challenge. */
export class AuthorizationServerError extends Error {}

export interface OAuthOptions {
  /** The authorization server's issuer identifier, such as https://sso.example.com. */
  readonly issuer: string
  /** This server's public URL, such as https://docs.example.com/mcp. */
  readonly resource: string
  /** A value the access token's audience must include. */
  readonly audience: string
  /** The scopes the challenge asks agents to request. */
  readonly scopes: readonly string[]
  /** The client this server introspects tokens as. */
  readonly clientId: string
  readonly clientSecret: string
  /**
   * A role the caller must hold. `claim` lists the roles as an array, a space-separated string or
   * the keys of an object, as Zitadel's urn:zitadel:iam:org:project:<id>:roles does.
   */
  readonly role?: { readonly claim: string; readonly name: string }
}

/** Why the server turns a token down: the status and the RFC 6750 error of its answer. */
export interface Refusal {
  readonly status: 401 | 403
  readonly error: 'invalid_token' | 'insufficient_scope'
  readonly description: string
}

export interface Guard {
  /** The paths of the resource metadata: the RFC 9728 one for the resource's path, and the bare one. */
  readonly metadataPaths: ReadonlySet<string>
  readonly metadata: string
  /** The WWW-Authenticate value for a request without a token, or for a refused one. */
  challenge(refusal?: Refusal): string
  /** Undefined when the server accepts `token`; throws AuthorizationServerError when it cannot tell. */
  check(token: string): Promise<Refusal | undefined>
}

const ENV = {
  issuer: 'STATIC_BLOOM_OAUTH_ISSUER',
  resource: 'STATIC_BLOOM_OAUTH_RESOURCE',
  audience: 'STATIC_BLOOM_OAUTH_AUDIENCE',
  scopes: 'STATIC_BLOOM_OAUTH_SCOPES',
  roleClaim: 'STATIC_BLOOM_OAUTH_ROLE_CLAIM',
  role: 'STATIC_BLOOM_OAUTH_ROLE',
  clientId: 'STATIC_BLOOM_OAUTH_CLIENT_ID',
  clientSecret: 'STATIC_BLOOM_OAUTH_CLIENT_SECRET',
} as const

const WELL_KNOWN = '/.well-known/oauth-protected-resource'
// A verdict on a token is reused for a minute at most, and never past the token's expiry.
const CACHE_MS = 60_000
const CACHE_ENTRIES = 1000
const TIMEOUT_MS = 10_000

/** The sign-in settings in `env`, or undefined when STATIC_BLOOM_OAUTH_ISSUER is unset. */
export function oauthFromEnv(
  env: Readonly<Record<string, string | undefined>>,
): OAuthOptions | undefined {
  const read = (name: string): string | undefined => {
    const value = env[name]?.trim()
    return value === '' ? undefined : value
  }
  const issuer = read(ENV.issuer)
  if (issuer === undefined) {
    const stray = Object.values(ENV).filter((name) => read(name) !== undefined)
    if (stray.length > 0) throw new OAuthConfigError(`${stray.join(', ')} need ${ENV.issuer}.`)
    return undefined
  }
  const need = (name: string): string => {
    const value = read(name)
    if (value === undefined) throw new OAuthConfigError(`${ENV.issuer} needs ${name}.`)
    return value
  }
  const roleClaim = read(ENV.roleClaim)
  const role = read(ENV.role)
  if ((roleClaim === undefined) !== (role === undefined))
    throw new OAuthConfigError(`Set both ${ENV.roleClaim} and ${ENV.role}, or neither.`)
  return {
    issuer: httpUrl(ENV.issuer, issuer),
    resource: httpUrl(ENV.resource, need(ENV.resource)),
    audience: need(ENV.audience),
    scopes: read(ENV.scopes)?.split(/\s+/) ?? [],
    clientId: need(ENV.clientId),
    clientSecret: need(ENV.clientSecret),
    ...(roleClaim === undefined || role === undefined
      ? {}
      : { role: { claim: roleClaim, name: role } }),
  }
}

function httpUrl(name: string, value: string): string {
  let url: URL
  try {
    url = new URL(value)
  } catch (error) {
    if (error instanceof TypeError) throw new OAuthConfigError(`${name} is not a URL: ${value}`)
    throw error
  }
  if (url.protocol !== 'https:' && url.protocol !== 'http:')
    throw new OAuthConfigError(`${name} is not an HTTP URL: ${value}`)
  return value
}

export function createGuard(options: OAuthOptions): Guard {
  const { pathname } = new URL(options.resource)
  const metadataPath = pathname === '/' ? WELL_KNOWN : WELL_KNOWN + pathname
  const metadataUrl = new URL(metadataPath, options.resource).href
  const scope = options.scopes.join(' ')
  // RFC 6749 section 2.3.1: the client ID and secret are form-encoded before Basic encoding.
  const credentials = Buffer.from(
    `${encodeURIComponent(options.clientId)}:${encodeURIComponent(options.clientSecret)}`,
  ).toString('base64')
  const cache = new Map<string, { readonly refusal: Refusal | undefined; readonly until: number }>()
  const pending = new Map<string, Promise<Refusal | undefined>>()
  let endpoint: Promise<string> | undefined

  const remember = (key: string, refusal: Refusal | undefined, until: number): void => {
    const now = Date.now()
    for (const [stale, entry] of cache) if (entry.until <= now) cache.delete(stale)
    if (cache.size >= CACHE_ENTRIES) {
      const oldest = cache.keys().next()
      if (oldest.done !== true) cache.delete(oldest.value)
    }
    cache.set(key, { refusal, until })
  }

  const introspect = async (token: string): Promise<Verdict> => {
    endpoint ??= introspectionEndpoint(options.issuer).catch((error: unknown) => {
      endpoint = undefined
      throw error
    })
    const url = await endpoint
    const claims = await fetchObject(url, {
      method: 'POST',
      headers: {
        Authorization: `Basic ${credentials}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({ token, token_type_hint: 'access_token' }),
    })
    if (claims === undefined) throw new AuthorizationServerError(`${url} answered 404.`)
    return judge(options, claims)
  }

  return {
    metadataPaths: new Set([metadataPath, WELL_KNOWN]),
    metadata: JSON.stringify({
      resource: options.resource,
      authorization_servers: [options.issuer],
      ...(options.scopes.length > 0 ? { scopes_supported: options.scopes } : {}),
      bearer_methods_supported: ['header'],
    }),
    challenge(refusal) {
      const parts = [`resource_metadata="${metadataUrl}"`]
      if (scope !== '') parts.push(`scope="${scope}"`)
      if (refusal !== undefined)
        parts.push(`error="${refusal.error}"`, `error_description="${refusal.description}"`)
      return `Bearer ${parts.join(', ')}`
    },
    check(token) {
      const key = createHash('sha256').update(token).digest('base64url')
      const cached = cache.get(key)
      if (cached !== undefined && cached.until > Date.now()) return Promise.resolve(cached.refusal)
      let running = pending.get(key)
      if (running === undefined) {
        running = introspect(token)
          .then(({ refusal, until }) => {
            remember(key, refusal, until)
            return refusal
          })
          .finally(() => pending.delete(key))
        pending.set(key, running)
      }
      return running
    },
  }
}

interface Verdict {
  readonly refusal: Refusal | undefined
  readonly until: number
}

function judge(options: OAuthOptions, claims: Readonly<Record<string, unknown>>): Verdict {
  const { active, iss, aud, exp } = claims
  const now = Date.now()
  const later = now + CACHE_MS
  const invalid = (description: string): Verdict => ({
    refusal: { status: 401, error: 'invalid_token', description },
    until: later,
  })
  if (active !== true) return invalid('The access token is not active.')
  if (iss !== undefined && iss !== options.issuer)
    return invalid('The access token comes from another issuer.')
  const audience = typeof aud === 'string' ? [aud] : Array.isArray(aud) ? aud : []
  if (!audience.includes(options.audience))
    return invalid('The access token is not meant for this server.')
  const expiry = typeof exp === 'number' ? exp * 1000 : later
  if (expiry <= now) return invalid('The access token has expired.')
  const until = Math.min(later, expiry)
  if (options.role !== undefined && !holds(claims[options.role.claim], options.role.name)) {
    const description = `The account does not hold the ${options.role.name} role.`
    return { refusal: { status: 403, error: 'insufficient_scope', description }, until }
  }
  return { refusal: undefined, until }
}

function holds(roles: unknown, role: string): boolean {
  if (typeof roles === 'string') return roles.split(' ').includes(role)
  if (Array.isArray(roles)) return roles.includes(role)
  return typeof roles === 'object' && roles !== null && Object.hasOwn(roles, role)
}

async function introspectionEndpoint(issuer: string): Promise<string> {
  const { pathname } = new URL(issuer)
  const path = pathname === '/' ? '' : pathname.replace(/\/$/, '')
  for (const candidate of [
    `/.well-known/oauth-authorization-server${path}`,
    `${path}/.well-known/openid-configuration`,
  ]) {
    const url = new URL(candidate, issuer).href
    const metadata = await fetchObject(url)
    if (metadata === undefined) continue
    const { issuer: named, introspection_endpoint: endpoint } = metadata
    if (named !== issuer)
      throw new AuthorizationServerError(`${url} names another issuer than ${issuer}.`)
    if (typeof endpoint !== 'string')
      throw new AuthorizationServerError(`${url} names no introspection_endpoint.`)
    return endpoint
  }
  throw new AuthorizationServerError(`${issuer} publishes no authorization server metadata.`)
}

/** A JSON object from `url`, or undefined on a 404. Any other failure is an AuthorizationServerError. */
async function fetchObject(
  url: string,
  init: {
    readonly method?: string
    readonly headers?: Readonly<Record<string, string>>
    readonly body?: URLSearchParams
  } = {},
): Promise<Readonly<Record<string, unknown>> | undefined> {
  let response: Response
  try {
    response = await fetch(url, {
      ...init,
      headers: { Accept: 'application/json', ...init.headers },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
  } catch (error) {
    throw new AuthorizationServerError(`${url} did not answer.`, { cause: error })
  }
  if (response.status === 404) return undefined
  if (!response.ok) throw new AuthorizationServerError(`${url} answered ${response.status}.`)
  let body: unknown
  try {
    body = await response.json()
  } catch (error) {
    throw new AuthorizationServerError(`${url} sent no readable JSON.`, { cause: error })
  }
  if (typeof body !== 'object' || body === null || Array.isArray(body))
    throw new AuthorizationServerError(`${url} sent no JSON object.`)
  return body as Readonly<Record<string, unknown>>
}
