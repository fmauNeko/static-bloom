import { describe, expect, it } from 'vitest'
import { OAuthConfigError, oauthFromEnv } from '../src/oauth.ts'

const complete = {
  STATIC_BLOOM_OAUTH_ISSUER: 'https://sso.example.com',
  STATIC_BLOOM_OAUTH_RESOURCE: 'https://docs.example.com/mcp',
  STATIC_BLOOM_OAUTH_AUDIENCE: '123',
  STATIC_BLOOM_OAUTH_SCOPES: ' openid  urn:zitadel:iam:org:projects:roles ',
  STATIC_BLOOM_OAUTH_ROLE_CLAIM: 'urn:zitadel:iam:org:project:123:roles',
  STATIC_BLOOM_OAUTH_ROLE: 'reader',
  STATIC_BLOOM_OAUTH_CLIENT_ID: 'introspector',
  STATIC_BLOOM_OAUTH_CLIENT_SECRET: 'secret',
}

function without(name: keyof typeof complete): Record<string, string> {
  return Object.fromEntries(Object.entries(complete).filter(([key]) => key !== name))
}

describe('oauthFromEnv', () => {
  it('leaves sign-in off without an issuer', () => {
    expect(oauthFromEnv({ HOME: '/home/user' })).toBeUndefined()
  })

  it('reads every setting', () => {
    expect(oauthFromEnv(complete)).toEqual({
      issuer: 'https://sso.example.com',
      resource: 'https://docs.example.com/mcp',
      audience: '123',
      scopes: ['openid', 'urn:zitadel:iam:org:projects:roles'],
      clientId: 'introspector',
      clientSecret: 'secret',
      role: { claim: 'urn:zitadel:iam:org:project:123:roles', name: 'reader' },
    })
    expect(oauthFromEnv(without('STATIC_BLOOM_OAUTH_SCOPES'))?.scopes).toEqual([])
  })

  it('refuses a missing, unpaired, stray or malformed setting', () => {
    for (const env of [
      without('STATIC_BLOOM_OAUTH_CLIENT_SECRET'),
      without('STATIC_BLOOM_OAUTH_ROLE'),
      { STATIC_BLOOM_OAUTH_AUDIENCE: '123' },
      { ...complete, STATIC_BLOOM_OAUTH_RESOURCE: 'docs.example.com/mcp' },
      { ...complete, STATIC_BLOOM_OAUTH_ISSUER: 'ftp://sso.example.com' },
    ])
      expect(() => oauthFromEnv(env)).toThrow(OAuthConfigError)
  })
})
