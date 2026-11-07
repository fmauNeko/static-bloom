import { expect, test } from 'vitest'
import staticBloom from '../dist/index.js'

test('built default export creates the named Astro integration', () => {
  expect(staticBloom().name).toBe('@static-bloom/astro')
})
