import { readFile } from 'node:fs/promises'
import { describe, expect, test } from 'vitest'

const url = (path: string) => new URL(`../${path}`, import.meta.url)
const components = await readFile(url('dist/components.css'), 'utf8')
const bundle = await readFile(url('dist/static-bloom.css'), 'utf8')

const GROUP_A_FILES = [
  'prose',
  'btn',
  'forms',
  'field',
  'card',
  'hud-panel',
  'badge',
  'alert',
  'avatar',
  'progress',
  'meter',
  'spinner',
  'skeleton',
  'divider',
] as const

const INTENTS = ['primary', 'secondary', 'neutral', 'info', 'success', 'warning', 'danger'] as const
const ACCENTS = [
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
] as const

const CLASSES = [
  'sb-prose',
  'sb-prose-sm',
  'sb-prose-lg',
  'sb-prose-wide',
  'sb-btn',
  ...['solid', 'soft', 'outline', 'ghost', 'link'].map((v) => `sb-btn-${v}`),
  ...INTENTS.map((i) => `sb-btn-${i}`),
  ...['xs', 'sm', 'md', 'lg'].map((s) => `sb-btn-${s}`),
  'sb-btn-icon',
  'sb-btn-block',
  'sb-btn-group',
  'sb-label',
  'sb-label-required',
  'sb-input',
  'sb-textarea',
  'sb-select',
  'sb-checkbox',
  'sb-radio',
  'sb-switch',
  'sb-range',
  'sb-choice',
  'sb-input-group',
  'sb-input-addon',
  'sb-input-sm',
  'sb-input-md',
  'sb-input-lg',
  'sb-input-group-sm',
  'sb-input-group-lg',
  'sb-checkbox-sm',
  'sb-checkbox-lg',
  'sb-radio-sm',
  'sb-radio-lg',
  'sb-switch-sm',
  'sb-switch-lg',
  'sb-field',
  'sb-field-row',
  'sb-field-hint',
  'sb-field-error',
  'sb-field-invalid',
  'sb-field-group',
  'sb-card',
  'sb-card-header',
  'sb-card-title',
  'sb-card-description',
  'sb-card-body',
  'sb-card-footer',
  'sb-card-interactive',
  'sb-card-selected',
  'sb-card-media',
  'sb-card-glass',
  'sb-card-flat',
  'sb-card-sm',
  'sb-card-lg',
  'sb-hud-panel',
  'sb-hud-panel-header',
  'sb-hud-panel-title',
  'sb-hud-panel-actions',
  'sb-hud-panel-body',
  'sb-hud-panel-footer',
  'sb-hud-panel-compact',
  'sb-hud-panel-solid',
  'sb-hud-panel-no-brackets',
  'sb-hud-panel-alarm',
  ...['secondary', 'info', 'success', 'warning', 'danger', 'neutral'].map(
    (i) => `sb-hud-panel-${i}`,
  ),
  'sb-badge',
  'sb-badge-solid',
  'sb-badge-soft',
  'sb-badge-outline',
  'sb-badge-dot',
  'sb-badge-glow',
  'sb-badge-sm',
  'sb-badge-md',
  'sb-badge-lg',
  ...INTENTS.map((i) => `sb-badge-${i}`),
  ...ACCENTS.map((a) => `sb-badge-${a}`),
  'sb-alert',
  'sb-alert-icon',
  'sb-alert-content',
  'sb-alert-title',
  'sb-alert-description',
  'sb-alert-actions',
  'sb-alert-solid',
  'sb-alert-outline',
  ...INTENTS.map((i) => `sb-alert-${i}`),
  'sb-avatar',
  'sb-avatar-img',
  'sb-avatar-fallback',
  'sb-avatar-status',
  'sb-avatar-square',
  'sb-avatar-group',
  'sb-avatar-group-count',
  'sb-avatar-ring',
  ...['xs', 'sm', 'md', 'lg', 'xl', '2xl'].map((s) => `sb-avatar-${s}`),
  ...['online', 'away', 'busy', 'offline'].map((s) => `sb-avatar-status-${s}`),
  'sb-progress',
  'sb-progress-row',
  'sb-progress-glow',
  'sb-progress-square',
  'sb-progress-striped',
  ...['xs', 'sm', 'md', 'lg'].map((s) => `sb-progress-${s}`),
  ...INTENTS.map((i) => `sb-progress-${i}`),
  'sb-meter',
  'sb-meter-fill',
  'sb-meter-continuous',
  'sb-meter-reverse',
  'sb-meter-critical',
  'sb-stat',
  'sb-stat-label',
  'sb-stat-value',
  'sb-stat-stacked',
  'sb-stat-glow',
  'sb-stat-critical',
  ...['sm', 'md', 'lg'].map((s) => `sb-stat-${s}`),
  ...INTENTS.map((i) => `sb-stat-${i}`),
  'sb-spinner',
  'sb-spinner-dots',
  'sb-spinner-overlay',
  ...['xs', 'sm', 'md', 'lg', 'xl'].map((s) => `sb-spinner-${s}`),
  ...INTENTS.map((i) => `sb-spinner-${i}`),
  'sb-skeleton',
  'sb-skeleton-text',
  'sb-skeleton-circle',
  'sb-skeleton-rect',
  'sb-skeleton-inline',
  'sb-skeleton-static',
  'sb-skeleton-neon',
  'sb-divider',
  'sb-divider-vertical',
  'sb-divider-neon',
  'sb-divider-strong',
  'sb-divider-dashed',
  'sb-divider-start',
  'sb-divider-end',
  'sb-divider-tight',
  'sb-divider-loose',
]

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const hasClass = (css: string, name: string) => new RegExp(`\\.${escape(name)}(?![\\w-])`).test(css)

const componentsLayer = (() => {
  const start = components.indexOf('@layer components {')
  expect(start).toBeGreaterThanOrEqual(0)
  return components.slice(start)
})()

describe('group A component classes', () => {
  test('every class selector exists in dist/components.css inside @layer components', () => {
    expect(CLASSES.length).toBeGreaterThan(180)
    const missing = CLASSES.filter((name) => !hasClass(componentsLayer, name))
    expect(missing).toEqual([])
  })

  test('the same classes are present in the full bundle', () => {
    const missing = CLASSES.filter((name) => !hasClass(bundle, name))
    expect(missing).toEqual([])
  })

  test('state selectors from the contract are emitted', () => {
    expect(components).toMatch(/\.sb-btn\[aria-busy="true"\]:after\s*\{/)
    expect(components).toMatch(/\.sb-btn:disabled,\s*\.sb-btn\[aria-disabled="true"\]\s*\{/)
    expect(components).toMatch(/\.sb-btn:focus-visible\s*\{/)
    expect(components).toMatch(/\.sb-input\[aria-invalid="true"\]/)
    expect(components).toMatch(/\.sb-field:has\(\[aria-invalid="true"\]\)\s*>\s*\.sb-field-error/)
    expect(components).toMatch(/\.sb-progress:indeterminate\s*\{/)
    expect(components).toMatch(/\.sb-checkbox:indeterminate/)
    expect(components).toMatch(/\.sb-switch:checked\s*\{/)
    expect(components).toMatch(/\.sb-card-interactive:hover\s*\{/)
  })

  test('button heights follow the shared visual spec', () => {
    expect(components).toMatch(/\.sb-btn-xs\s*\{\s*--_h:\s*1\.75rem/)
    expect(components).toMatch(/\.sb-btn-sm\s*\{\s*--_h:\s*2rem/)
    expect(components).toMatch(/\.sb-btn-md\s*\{\s*--_h:\s*2\.5rem/)
    expect(components).toMatch(/\.sb-btn-lg\s*\{\s*--_h:\s*3rem/)
    expect(components).toMatch(/\.sb-input-sm\s*\{\s*--_h:\s*2rem/)
    expect(components).toMatch(/\.sb-input-lg\s*\{\s*--_h:\s*3rem/)
  })

  test('the neutral soft button uses the same 16% tint as the Vue button', () => {
    expect(components).toMatch(
      /\.sb-btn-neutral\s*\{[^}]*--_soft:\s*color-mix\(in oklab,\s*var\(--sb-fg\) 16%,\s*transparent\)/,
    )
  })

  test('each source file ships a prefers-reduced-motion block when it animates', async () => {
    for (const name of GROUP_A_FILES) {
      const css = await readFile(url(`src/components/${name}.css`), 'utf8')
      const animates = /\b(animation|transition)\s*:/.test(css)
      if (animates) expect(css, name).toMatch(/@media \(prefers-reduced-motion: reduce\)/)
    }
  })
})

describe('group A sources use tokens only', () => {
  const LITERAL = /#[0-9a-f]{3,8}\b|\brgba?\(|\bhsla?\(|\boklch\(|\boklab\(/i

  test.each(GROUP_A_FILES)('%s.css has no hardcoded color literal', async (name) => {
    const css = await readFile(url(`src/components/${name}.css`), 'utf8')
    const offenders = css
      .split('\n')
      .map((line, i) => [i + 1, line] as const)
      .filter(([, line]) => LITERAL.test(line))
    expect(offenders).toEqual([])
  })

  test.each(GROUP_A_FILES)('%s.css wraps its rules in @layer components', async (name) => {
    const css = await readFile(url(`src/components/${name}.css`), 'utf8')
    expect(css).toMatch(/^@layer components \{/m)
  })
})
