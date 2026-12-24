import { formatHex } from 'culori'
import { expect, test } from 'vitest'
import { flavors } from '../dist/index.js'
import { palette } from '../src/palette.ts'

test('built palette preserves the canonical midnight base RGB channels', () => {
  const { r, g, b } = flavors.midnight.colors.base.rgb
  expect(formatHex({ mode: 'rgb', r: r / 255, g: g / 255, b: b / 255 })).toBe(palette.midnight.base)
})
