import { expect, test } from 'vitest'
import { extendTailwindMerge } from 'tailwind-merge'
import { cn, twMergeConfig } from '../src/merge.js'

test.each([
  ['glow glow-ion glow-lg', 'glow-ion glow-lg'],
  ['glow-sm glow-primary glow-sb-ion', 'glow-sm glow-sb-ion'],
  ['text-sm text-fg', 'text-sm text-fg'],
  ['text-fg text-fg-muted', 'text-fg-muted'],
  ['bg-canvas bg-panel', 'bg-panel'],
  ['shadow-overlay shadow-sm', 'shadow-sm'],
  ['font-display font-sans', 'font-sans'],
  ['animate-flicker animate-accordion-down', 'animate-accordion-down'],
  ['text-glow text-glow-primary text-glow-sb-ion', 'text-glow text-glow-sb-ion'],
  ['static relative', 'static relative'],
  ['static static scanlines scanlines brackets brackets glass glass', 'brackets glass'],
  ['bg-bloom bg-none', 'bg-none'],
  ['text-bloom text-fg', 'text-bloom text-fg'],
  ['hover:glow hover:glow-lg glow-sm', 'hover:glow-lg glow-sm'],
])('merges %s as independent property groups', (input, expected) => {
  expect(cn(input)).toBe(expected)
})

test('accepts clsx-like nested arrays objects numbers and falsy inputs', () => {
  expect(
    cn(
      'p-2',
      false,
      null,
      undefined,
      0,
      '',
      ['text-sm', ['text-fg']],
      { 'p-4': true, hidden: false },
      7,
    ),
  ).toBe('text-sm text-fg p-4 7')
})

test('exposes configuration consumable by extendTailwindMerge', () => {
  const merge = extendTailwindMerge(twMergeConfig)
  expect(merge('glow glow-ion', 'glow-lg')).toBe('glow-ion glow-lg')
})
