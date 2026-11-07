import { expect, test } from 'vitest'
import { flavors } from '../dist/index.js'

test('built palette preserves the canonical midnight base RGB channels', () => {
  expect(flavors.midnight.colors.base.rgb).toEqual({ r: 17, g: 22, b: 41 })
})
