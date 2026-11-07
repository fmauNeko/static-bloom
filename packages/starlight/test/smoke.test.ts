import { expect, test } from 'vitest'
import staticBloomStarlight from '../dist/index.js'

test('built plugin exposes the Starlight configuration hook', () => {
  expect(typeof staticBloomStarlight().hooks['config:setup']).toBe('function')
})
