import { readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'

const packages = path.resolve(import.meta.dirname, '../..')

describe('Static Bloom widgets in the shipped Markdown', () => {
  it.each([
    ['palette', 'foundations/palette.md', /\| Surface 0 \| `--sb-surface-0` \|/],
    ['palette', 'foundations/palette.md', /\| \[Midnight\]\(#midnight\) \| `#[0-9a-f]{6}`/],
    ['palette', 'foundations/color-roles.md', /\| `--sb-primary` \| `primary` \| `plasma` \|/],
    [
      'palette',
      'foundations/color-roles.md',
      /\| `plasma` \| [^|]+ \| `primary`[^|]* \| `--sb-plasma` \| `sb-plasma` \|/,
    ],
    [
      'palette',
      'foundations/color-roles.md',
      /\| `selection` \| [^|]+ \| `color-mix\([^|]+ \| fill \|/,
    ],
    [
      'palette',
      'foundations/accessibility.md',
      /\| Closest accent pair \(ΔE_OK\) \| 0\.06 \| \d\.\d{3} pass \(/,
    ],
    [
      'tailwind',
      'theme-reference.md',
      /\| Raw neutrals \| `sb-surface-0` \| `var\(--sb-surface-0\)` \|/,
    ],
    ['tailwind', 'merging.md', /\| `cn\('glow glow-ion', 'glow-lg'\)` \| `'glow-ion glow-lg'` \|/],
    [
      'tailwind',
      'merging.md',
      /\| `chip\(\{ intent: 'danger', class: 'rounded-full' \}\)` \| wanted \| `[^`]*rounded-full[^`]*` \|/,
    ],
    ['css', 'overview.md', /\| `blackout` \| dark \|/],
    [
      'css',
      'foundations/flavors.md',
      /<div data-flavor="daybreak" data-theme="light">[\s\S]*<div data-flavor="blackout" data-theme="dark" data-accent="acid">/,
    ],
    [
      'css',
      'foundations/flavors.md',
      /vue title="FlavorSelectDemo\.vue"\n<script setup lang="ts">/,
    ],
    ['css', 'foundations/icons.md', /vue title="IconSamples\.vue"\n<script setup lang="ts">/],
    ['astro', 'vue-islands.md', /vue title="CommsPanel\.vue"\n<script setup lang="ts">/],
    ['astro', 'components.md', /`{3}astro\n<FlavorSelect /],
  ] as const)('converts %s/%s to %s', (pkg, file, expected) => {
    const output = readFileSync(path.join(packages, pkg, 'dist/docs', file), 'utf8')
    expect(output).toMatch(expected)
  })
})
