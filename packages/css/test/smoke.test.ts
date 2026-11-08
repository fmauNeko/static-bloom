import { readFile } from 'node:fs/promises'
import { expect, test } from 'vitest'

test('built tokens include the canonical palette through package exports', async () => {
  const css = await readFile(new URL('../dist/tokens.css', import.meta.url), 'utf8')
  expect(css).toMatch(/:root,\s*\[data-flavor="midnight"\]\s*\{[^}]*--sb-base:\s*#[0-9a-f]{6}/i)
  for (const flavor of ['dusk', 'blackout', 'daybreak']) {
    expect(css).toMatch(
      new RegExp(`\\[data-flavor="${flavor}"\\]\\s*\\{[^}]*--sb-plasma:\\s*#[0-9a-f]{6}`, 'i'),
    )
  }
})
