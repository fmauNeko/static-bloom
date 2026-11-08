/// <reference types="node" />

import { createRequire } from 'node:module'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { beforeEach, expect, test } from 'vitest'

const require = createRequire(import.meta.resolve('tailwindcss'))
type Compiler = {
  readonly compile: (
    css: string,
    options: { readonly base: string; readonly onDependency: (path: string) => void },
  ) => Promise<{ readonly build: (candidates: string[]) => string }>
}
let build: (candidates: string[]) => string

beforeEach(async () => {
  const compiler: Compiler = await import(pathToFileURL(require.resolve('@tailwindcss/node')).href)
  const result = await compiler.compile(
    '@import "tailwindcss" source(none); @import "./theme.css";',
    { base: fileURLToPath(new URL('..', import.meta.url)), onDependency: () => undefined },
  )
  build = result.build
})

test('text-base remains font size instead of a raw palette color', () => {
  const css = build(['text-base'])
  expect(css).toMatch(/\.text-base\s*\{[^}]*font-size:/)
  expect(css).not.toMatch(/\.text-base\s*\{[^}]*\bcolor:/)
})

test.each([
  ['bg-primary/20', 'background-color: color-mix(in oklab, var(--sb-primary) 20%, transparent)'],
  ['bg-sb-base', 'background-color: var(--sb-base)'],
  ['text-fg-muted', 'color: var(--sb-fg-muted)'],
  ['border-line-strong', 'border-color: var(--sb-line-strong)'],
  ['bg-panel-hover', 'background-color: var(--sb-panel-hover)'],
  ['ring-ring', '--tw-ring-color: var(--sb-ring)'],
  ['font-display', 'font-family: var(--sb-font-display)'],
  ['glow-sb-ion', '--sb-glow-color: var(--sb-ion)'],
  ['glow-ion', '--sb-glow-color: var(--sb-ion)'],
  ['glow-primary', '--sb-glow-color: var(--sb-primary)'],
  ['text-glow-fg', '--sb-glow-color: var(--sb-fg)'],
  ['text-glow-sb-plasma', '--sb-glow-color: var(--sb-plasma)'],
])('%s resolves its runtime token', (candidate, declaration) => {
  expect(build([candidate])).toContain(declaration)
})

test.each([
  ['dark', 'data-theme=dark'],
  ['light', 'data-theme=light'],
  ['dusk', 'data-flavor=dusk'],
  ['midnight', 'data-flavor=midnight'],
  ['blackout', 'data-flavor=blackout'],
  ['daybreak', 'data-flavor=daybreak'],
])('%s variant matches its scope and descendants', (variant, attribute) => {
  const css = build([`${variant}:bg-sb-crust`])
  expect(css).toContain(`.${variant}\\:bg-sb-crust:where([${attribute}], [${attribute}] *)`)
})

test.each([
  ['glow', 'box-shadow: var(--sb-glow-md)'],
  ['glow-sm', 'box-shadow: var(--sb-glow-sm)'],
  ['glow-lg', 'box-shadow: var(--sb-glow-lg)'],
  ['text-glow', 'text-shadow: var(--sb-text-glow)'],
  ['static', 'background-image: var(--sb-noise)'],
  ['scanlines', 'background-image:'],
  ['brackets', 'linear-gradient('],
  ['glass', 'background-color: var(--sb-glass)'],
  ['bg-bloom', 'background-image: var(--sb-gradient-bloom)'],
  ['text-bloom', 'background-clip: text'],
  ['shadow-overlay', 'var(--sb-shadow-overlay)'],
  ['rounded-2xl', 'border-radius: var(--sb-radius-2xl)'],
  ['ease-emphasized', 'var(--sb-ease-emphasized)'],
])('%s emits its effect', (candidate, declaration) => {
  expect(build([candidate])).toContain(declaration)
})

test.each([
  'flicker',
  'scan',
  'pulse-glow',
  'glitch',
  'shimmer',
  'fade-in',
  'fade-out',
  'zoom-in',
  'zoom-out',
  'slide-in-from-top',
  'slide-in-from-bottom',
  'slide-in-from-left',
  'slide-in-from-right',
  'slide-out-to-top',
  'slide-out-to-bottom',
  'slide-out-to-left',
  'slide-out-to-right',
  'collapsible-down',
  'collapsible-up',
  'accordion-down',
  'accordion-up',
])('animate-%s emits animation and keyframes', (name) => {
  const css = build([`animate-${name}`])
  expect(css).toMatch(new RegExp(`animation: sb-${name}\\b`))
  expect(css).toContain(`@keyframes sb-${name}`)
  expect(css).toContain('prefers-reduced-motion: reduce')
})

test.each(['collapsible', 'accordion'])('%s animations use the Reka measured height', (name) => {
  expect(build([`animate-${name}-down`])).toContain(`var(--reka-${name}-content-height)`)
})

test('default Tailwind colors remain available', () => {
  expect(build(['bg-red-500'])).toMatch(/\.bg-red-500\s*\{[^}]*background-color:/)
})

test.each([
  'crust',
  'mantle',
  'base',
  'surface-0',
  'surface-1',
  'surface-2',
  'overlay-0',
  'overlay-1',
  'overlay-2',
  'subtext-0',
  'subtext-1',
  'text',
  'plasma',
  'laser',
  'ember',
  'sodium',
  'halogen',
  'acid',
  'coolant',
  'frost',
  'ion',
  'ultraviolet',
  'orchid',
  'chrome',
])('raw %s is available only through sb-prefixed color utilities', (name) => {
  const css = build([`bg-sb-${name}`, `bg-${name}`])
  expect(css).toContain(`background-color: var(--sb-${name})`)
  expect(css).not.toMatch(new RegExp(`\\.bg-${name}\\s*\\{[^}]*var\\(--sb-${name}\\)`))
})

test.each([
  'canvas',
  'canvas-subtle',
  'canvas-sunken',
  'panel',
  'panel-hover',
  'panel-active',
  'fg',
  'fg-muted',
  'fg-subtle',
  'fg-faint',
  'fg-disabled',
  'line',
  'line-strong',
  'line-bright',
  'primary',
  'on-primary',
  'secondary',
  'on-secondary',
  'info',
  'on-info',
  'success',
  'on-success',
  'warning',
  'on-warning',
  'danger',
  'on-danger',
  'ring',
  'link',
  'backdrop',
  'glass',
])('glow-%s resolves every semantic color', (name) => {
  expect(build([`glow-${name}`])).toContain(`--sb-glow-color: var(--sb-${name})`)
})

test('variant animations retain a scoped reduced-motion override', () => {
  const css = build(['hover:animate-pulse-glow'])
  expect(css).toContain('.hover\\:animate-pulse-glow')
  expect(css).toMatch(
    /@media \(prefers-reduced-motion: reduce\)\s*\{\s*\.hover\\:animate-pulse-glow:hover\s*\{\s*animation: none !important;/,
  )
})
