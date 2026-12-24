import { expect, test } from 'vitest'
import { palette } from '../src/palette.ts'
import { evaluatePalette } from '../scripts/gate.ts'
import { badPalette } from './bad-palette.ts'

test('a dark accent on a Cyberpunk 2077 UI color fails the gate', () => {
  expect(evaluatePalette(badPalette).failures).toContainEqual({
    flavor: 'midnight',
    rule: 'game-identity',
    pair: 'laser/#ff003c',
    actual: 0,
    minimum: 0.07,
  })
})

test('brand and popular theme proximity are advisory only', () => {
  const proposed = {
    ...palette,
    midnight: { ...palette.midnight, base: '#262335', plasma: '#22d8e2' },
  }
  const result = evaluatePalette(proposed)
  expect(result.advisories).toContainEqual({
    flavor: 'midnight',
    rule: 'brand-proximity',
    pair: 'plasma/#22d8e2',
    actual: 0,
    minimum: 0.03,
  })
  expect(result.advisories).toContainEqual({
    flavor: 'midnight',
    rule: 'theme-proximity',
    pair: 'base/Synthwave84 #262335',
    actual: 0,
    minimum: 0.03,
  })
  expect(result.failures.some(({ rule }) => rule.endsWith('-proximity'))).toBe(false)
})
