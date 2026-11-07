import { expect, test } from 'vitest'
import { cn } from '../dist/merge.js'

test('built merge helper resolves conflicting padding utilities', () => {
  expect(cn('p-2', false, 'p-4')).toBe('p-4')
})
