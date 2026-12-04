import { readdir, readFile } from 'node:fs/promises'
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

test('the bundled fonts ship with their SIL Open Font License texts', async () => {
  const fonts = new URL('../dist/fonts/', import.meta.url)
  const licenses = (await readdir(fonts)).filter((file) => !file.endsWith('.woff2')).sort()
  expect(licenses).toEqual(['geist-OFL.txt', 'jetbrains-mono-OFL.txt', 'oxanium-OFL.txt'])
  for (const license of licenses) {
    expect(await readFile(new URL(license, fonts), 'utf8')).toContain(
      'SIL OPEN FONT LICENSE Version 1.1',
    )
  }
})
