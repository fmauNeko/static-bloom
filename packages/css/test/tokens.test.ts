import { readdir, readFile } from 'node:fs/promises'
import { describe, expect, test } from 'vitest'

const dist = (file: string) => new URL(`../dist/${file}`, import.meta.url)
const bundle = await readFile(dist('static-bloom.css'), 'utf8')
const tokens = await readFile(dist('tokens.css'), 'utf8')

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
const INTENTS = ['primary', 'secondary', 'info', 'success', 'warning', 'danger'] as const

/* Contract §3.2 semantic names + §3.3 non-color names. */
const SEMANTIC = [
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
  ...INTENTS.flatMap((i) => [i, `on-${i}`, `${i}-soft`]),
  'ring',
  'link',
  'selection',
  'backdrop',
  'glass',
  'soft-ink',
]
const NON_COLOR = [
  'font-display',
  'font-sans',
  'font-mono',
  ...['2xs', 'xs', 'sm', 'base', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl', '6xl', '7xl'].map(
    (s) => `text-${s}`,
  ),
  ...['tight', 'snug', 'normal', 'relaxed'].map((s) => `leading-${s}`),
  ...['tighter', 'tight', 'normal', 'wide', 'wider', 'widest'].map((s) => `tracking-${s}`),
  ...['0', 'px', '0-5', '1', '1-5', '2', '3', '4', '5', '6', '8', '10', '12', '16', '20', '24'].map(
    (s) => `space-${s}`,
  ),
  ...['xs', 'sm', 'md', 'lg', 'xl', '2xl', 'full'].map((s) => `radius-${s}`),
  ...['sm', 'md', 'lg', 'overlay'].map((s) => `shadow-${s}`),
  'glow-color',
  'glow-strength',
  'glow-sm',
  'glow-md',
  'glow-lg',
  'text-glow',
  'gradient-bloom',
  'noise',
  'scanlines',
  'blur-sm',
  'blur-md',
  'blur-lg',
  ...['instant', 'fast', 'base', 'slow', 'slower'].map((s) => `duration-${s}`),
  ...['standard', 'out', 'in', 'emphasized'].map((s) => `ease-${s}`),
  ...['dropdown', 'sticky', 'overlay', 'modal', 'popover', 'tooltip', 'toast'].map((s) => `z-${s}`),
  'ring-width',
  'ring-offset',
  'ring-offset-color',
]
const TOKEN_NAMES = [...SEMANTIC, ...NON_COLOR].map((n) => `--sb-${n}`)

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const declares = (css: string, name: string) => new RegExp(`${escape(name)}\\s*:`).test(css)

describe('dist/static-bloom.css', () => {
  test('starts with the cascade layer order statement', () => {
    expect(bundle.trimStart().startsWith('@layer theme, base, components, utilities;')).toBe(true)
    expect(bundle.match(/^@layer\s+[\w, ]+;/gm)).toHaveLength(1)
  })

  test('declares every contract token (>= 90 names)', () => {
    expect(TOKEN_NAMES.length).toBeGreaterThanOrEqual(90)
    const missing = TOKEN_NAMES.filter((name) => !declares(bundle, name))
    expect(missing).toEqual([])
  })

  test('semantic tokens are scoped to :root, [data-flavor], [data-accent]', () => {
    expect(bundle).toMatch(
      /:root,\s*\[data-flavor\],\s*\[data-accent\]\s*\{[^}]*--sb-canvas:\s*var\(--sb-base\)/,
    )
  })

  test('every accent swaps --sb-primary via data-accent, including inside nested flavor scopes', () => {
    for (const accent of ACCENTS) {
      const scope = `\\[data-accent="${accent}"\\]`
      const nested = `${scope} \\[data-flavor\\]:not\\(\\[data-accent\\]\\)`
      const nestedAccent = `\\[data-accent\\] ${nested}`
      expect(bundle).toMatch(
        new RegExp(
          `${scope},\\s*${nested},\\s*${nestedAccent}\\s*\\{\\s*--sb-primary:\\s*var\\(--sb-${accent}\\)`,
        ),
      )
    }
    expect(bundle).toMatch(/--sb-ring:\s*var\(--sb-primary\)/)
    expect(bundle).toMatch(/--sb-link:\s*var\(--sb-primary\)/)
    expect(bundle).toMatch(/--sb-glow-color:\s*var\(--sb-primary\)/)
  })

  test('glow strength and glow shadows derive from the flavor flag and glow color', () => {
    expect(bundle).toMatch(
      /--sb-glow-strength:\s*calc\([.\d]+ \+ [.\d]+ \* var\(--sb-flavor-dark\)\)/,
    )
    expect(bundle).toMatch(
      /--sb-glow-md:[^;]*color-mix\(in oklab, var\(--sb-glow-color\)[^;]*var\(--sb-glow-strength\)/,
    )
    expect(bundle).toMatch(/--sb-gradient-bloom:\s*linear-gradient\(135deg,/)
    expect(bundle).toMatch(/--sb-noise:\s*url\("data:image\/svg\+xml,[^"]*feTurbulence/)
  })

  // theme:static-bloom
  test('the bloom runs from plasma to ultraviolet and the glow dims to .35 on Daybreak', () => {
    expect(bundle).toMatch(/--sb-glow-strength:\s*calc\(\.35 \+ \.65 \* var\(--sb-flavor-dark\)\)/)
    expect(bundle).toMatch(
      /--sb-gradient-bloom:\s*linear-gradient\(135deg,\s*var\(--sb-plasma\),\s*var\(--sb-ultraviolet\)\)/,
    )
  })
  // /theme

  test('soft ink is set per flavor, including the light-preference root', () => {
    expect(bundle).toMatch(/:root,\s*\[data-flavor="midnight"\]\s*\{\s*--sb-soft-ink:\s*90%;\s*\}/)
    expect(bundle).toMatch(/\[data-flavor="blackout"\]\s*\{\s*--sb-soft-ink:\s*100%;\s*\}/)
    expect(bundle).toMatch(
      /\[data-flavor="dusk"\],\s*\[data-flavor="daybreak"\]\s*\{\s*--sb-soft-ink:\s*75%;\s*\}/,
    )
    expect(bundle).toMatch(
      /@media \(prefers-color-scheme: light\)\s*\{\s*:root:not\(\[data-flavor\]\)\s*\{\s*--sb-soft-ink:\s*75%;\s*\}/,
    )
  })

  test('glass is the flavor base at 88%, dense enough for HUD text over bright scenes', () => {
    expect(bundle).toMatch(
      /:root,\s*\[data-flavor\],\s*\[data-accent\]\s*\{[^}]*--sb-glass:\s*color-mix\(in oklab,\s*var\(--sb-base\) 88%,\s*transparent\)/,
    )
  })

  test('ships every keyframe and a prefers-reduced-motion kill-switch', () => {
    const keyframes = [
      'sb-flicker',
      'sb-scan',
      'sb-pulse-glow',
      'sb-glitch',
      'sb-spin',
      'sb-shimmer',
      'sb-fade-in',
      'sb-fade-out',
      'sb-zoom-in',
      'sb-zoom-out',
      'sb-slide-in-from-top',
      'sb-slide-in-from-bottom',
      'sb-slide-in-from-left',
      'sb-slide-in-from-right',
    ]
    for (const name of keyframes) expect(bundle).toMatch(new RegExp(`@keyframes ${name}\\s*\\{`))
    const reduced = bundle.match(
      /@media \(prefers-reduced-motion: reduce\)\s*\{[\s\S]*?animation-duration:\s*\.01ms !important/,
    )
    expect(reduced).not.toBeNull()
    expect(bundle).toMatch(
      /@media \(prefers-reduced-motion: reduce\)\s*\{\s*:root\s*\{\s*--sb-duration-instant:\s*\.01ms/,
    )
  })

  test('utility classes are present in the utilities layer', () => {
    const utilitiesLayer = bundle.slice(bundle.lastIndexOf('@layer utilities {'))
    const classes = [
      'sb-glow',
      'sb-glow-sm',
      'sb-glow-lg',
      'sb-text-glow',
      'sb-static',
      'sb-scanlines',
      'sb-brackets',
      'sb-glass',
      'sb-gradient-text',
      'sb-sr-only',
      'sb-flicker',
      'sb-pulse-glow',
      ...ACCENTS.map((a) => `sb-glow-${a}`),
      ...INTENTS.map((i) => `sb-glow-${i}`),
    ]
    for (const name of classes) expect(utilitiesLayer).toMatch(new RegExp(`\\.${name}[\\s,.:{]`))
    expect(utilitiesLayer).toMatch(/\.sb-static:after\s*\{[^}]*pointer-events:\s*none/)
  })

  test('typography classes live in the components layer and element defaults carry type specificity', () => {
    for (const name of [
      'sb-h1',
      'sb-h2',
      'sb-h3',
      'sb-h4',
      'sb-h5',
      'sb-h6',
      'sb-display-sm',
      'sb-display-md',
      'sb-display-lg',
      'sb-eyebrow',
      'sb-lead',
      'sb-mono',
      'sb-text-muted',
      'sb-text-subtle',
    ]) {
      expect(bundle).toMatch(new RegExp(`\\.${name}[\\s,{]`))
    }
    expect(bundle).toMatch(/(?<![\w(-])h1\s*\{[^}]*font-size:\s*2\.5rem/)
    expect(bundle).toMatch(/::?selection\s*\{[^}]*var\(--sb-selection\)/)
    expect(bundle).toMatch(
      /(?<![\w(-]):focus-visible\s*\{[^}]*outline:\s*var\(--sb-ring-width\) solid var\(--sb-ring\)/,
    )
  })
})

describe('dist entries', () => {
  test('no unresolved @import remains in any dist file', async () => {
    const files = (await readdir(dist(''))).filter((f) => f.endsWith('.css'))
    expect(files.length).toBeGreaterThanOrEqual(6)
    for (const file of files) {
      const css = await readFile(dist(file), 'utf8')
      expect(css, file).not.toMatch(/^\s*@import\b/m)
    }
  })

  test('tokens.css carries palette + semantic + non-color tokens in @layer theme', () => {
    expect(tokens).toMatch(/^@layer theme \{/m)
    const missing = TOKEN_NAMES.filter((name) => !declares(tokens, name))
    expect(missing).toEqual([])
    expect(tokens).toMatch(/--sb-flavor-dark:\s*[01]/)
  })

  test('fonts are bundled locally with the contract family names', async () => {
    const fonts = await readFile(dist('fonts.css'), 'utf8')
    for (const family of ['Oxanium Variable', 'Geist Variable', 'JetBrains Mono Variable']) {
      expect(fonts).toMatch(new RegExp(`font-family:\\s*"?${family}"?`))
    }
    expect(fonts).toMatch(/font-display:\s*swap/)
    expect(fonts).not.toMatch(/https?:\/\//)
    const woff2 = (await readdir(dist('fonts'))).filter((f) => f.endsWith('.woff2'))
    expect(woff2.length).toBeGreaterThanOrEqual(3)
    for (const url of fonts.matchAll(/url\(["']?\.\/fonts\/([^)"']+)["']?\)/g))
      expect(woff2).toContain(url[1])
  })
})
