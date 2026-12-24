import { expect, test } from 'vitest'
import { palette } from '../src/palette.ts'
import { evaluatePalette } from '../scripts/gate.ts'

test("a base on another theme's base fails the gate", () => {
  const proposed = { ...palette, nocturne: { ...palette.nocturne, base: '#111629' } }
  expect(evaluatePalette(proposed).failures).toContainEqual({
    flavor: 'nocturne',
    rule: 'identity',
    pair: 'base/Static Bloom Midnight #111629',
    actual: 0,
    minimum: 0.03,
  })
})
