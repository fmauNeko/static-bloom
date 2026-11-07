import { readFile } from 'node:fs/promises'
import { expect, test } from 'vitest'

test('built tokens include the canonical palette through package exports', async () => {
  const css = await readFile(new URL('../dist/tokens.css', import.meta.url), 'utf8')
  expect(css).toMatch(/--sb-base:\s*#131625/)
})
