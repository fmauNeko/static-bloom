import { readFile } from 'node:fs/promises'
import { describe, expect, test } from 'vitest'

const GROUP_B_FILES = [
  'kbd',
  'table',
  'tabs',
  'accordion',
  'dialog',
  'popover',
  'menu',
  'tooltip',
  'breadcrumbs',
  'pagination',
  'toast',
  'link',
  'code',
  'container',
  'layout',
] as const

/* Every public group-B selector. Class selectors are matched as `.name` followed by a non-word char;
   attribute selectors are matched literally. */
const CLASSES = [
  // kbd
  'sb-kbd',
  'sb-kbd-sm',
  'sb-kbd-lg',
  'sb-kbd-primary',
  'sb-kbd-group',
  'sb-key-hint',
  'sb-key-hint-label',
  'sb-key-hint-active',
  'sb-key-hint-disabled',
  'sb-key-hint-sm',
  'sb-key-hint-lg',
  'sb-key-hints',
  'sb-key-hints-vertical',
  // table
  'sb-table',
  'sb-table-striped',
  'sb-table-hover',
  'sb-table-compact',
  'sb-table-bordered',
  'sb-table-sticky',
  'sb-table-wrap',
  'sb-table-num',
  'sb-table-center',
  'sb-table-caption-top',
  // tabs
  'sb-tabs',
  'sb-tabs-pill',
  'sb-tabs-vertical',
  'sb-tabs-sm',
  'sb-tabs-lg',
  'sb-tabs-stretch',
  'sb-tab',
  'sb-tablist',
  'sb-tabpanel',
  'sb-tab-active',
  'sb-tab-icon',
  'sb-tab-count',
  // accordion
  'sb-accordion',
  'sb-accordion-item',
  'sb-accordion-content',
  'sb-accordion-icon',
  'sb-accordion-meta',
  'sb-accordion-boxed',
  'sb-accordion-ghost',
  // dialog
  'sb-dialog',
  'sb-dialog-header',
  'sb-dialog-title',
  'sb-dialog-description',
  'sb-dialog-eyebrow',
  'sb-dialog-close',
  'sb-dialog-body',
  'sb-dialog-footer',
  'sb-dialog-footer-start',
  'sb-dialog-sm',
  'sb-dialog-md',
  'sb-dialog-lg',
  'sb-dialog-xl',
  'sb-dialog-full',
  'sb-dialog-danger',
  'sb-dialog-drawer',
  'sb-dialog-drawer-left',
  'sb-dialog-drawer-bottom',
  'sb-dialog-drawer-top',
  // popover
  'sb-popover',
  'sb-popover-header',
  'sb-popover-title',
  'sb-popover-description',
  'sb-popover-body',
  'sb-popover-footer',
  'sb-popover-close',
  'sb-popover-sm',
  'sb-popover-md',
  'sb-popover-lg',
  'sb-popover-glass',
  'sb-popover-arrow',
  // menu
  'sb-menu',
  'sb-menu-item',
  'sb-menu-icon',
  'sb-menu-item-text',
  'sb-menu-item-description',
  'sb-menu-shortcut',
  'sb-menu-item-danger',
  'sb-menu-label',
  'sb-menu-separator',
  'sb-menu-group',
  'sb-menu-sm',
  'sb-menu-lg',
  'sb-menu-glass',
  'sb-menubar',
  // tooltip
  'sb-tooltip',
  'sb-tooltip-arrow',
  'sb-tooltip-kbd',
  // breadcrumbs
  'sb-breadcrumbs',
  'sb-breadcrumbs-separator',
  'sb-breadcrumbs-chevron',
  'sb-breadcrumbs-dot',
  'sb-breadcrumbs-icon',
  'sb-breadcrumbs-ellipsis',
  'sb-breadcrumbs-eyebrow',
  'sb-breadcrumbs-sm',
  'sb-breadcrumbs-lg',
  // pagination
  'sb-pagination',
  'sb-pagination-list',
  'sb-pagination-item',
  'sb-pagination-prev',
  'sb-pagination-next',
  'sb-pagination-first',
  'sb-pagination-last',
  'sb-pagination-ellipsis',
  'sb-pagination-summary',
  'sb-pagination-center',
  'sb-pagination-end',
  'sb-pagination-between',
  'sb-pagination-sm',
  'sb-pagination-lg',
  'sb-pagination-outline',
  'sb-pagination-pill',
  'sb-pagination-solid',
  // toast
  'sb-toast-region',
  'sb-toast-region-bottom-right',
  'sb-toast-region-bottom-left',
  'sb-toast-region-bottom-center',
  'sb-toast-region-top-right',
  'sb-toast-region-top-left',
  'sb-toast-region-top-center',
  'sb-toast',
  'sb-toast-icon',
  'sb-toast-title',
  'sb-toast-description',
  'sb-toast-action',
  'sb-toast-close',
  'sb-toast-timer',
  'sb-toast-info',
  'sb-toast-success',
  'sb-toast-warning',
  'sb-toast-danger',
  'sb-toast-neutral',
  'sb-toast-solid',
  // link
  'sb-link',
  'sb-link-muted',
  'sb-link-subtle',
  'sb-link-inherit',
  'sb-link-icon',
  'sb-link-external',
  'sb-link-nav',
  'sb-link-active',
  'sb-link-disabled',
  // code
  'sb-code',
  'sb-code-wrap',
  'sb-code-primary',
  'sb-code-secondary',
  'sb-code-muted',
  'sb-pre',
  'sb-pre-header',
  'sb-pre-filename',
  'sb-pre-lang',
  'sb-pre-actions',
  'sb-pre-title',
  'sb-pre-caption',
  'sb-line',
  'sb-line-highlight',
  'sb-line-add',
  'sb-line-del',
  'sb-line-focus',
  'sb-pre-lines',
  'sb-pre-wrap',
  'sb-pre-terminal',
  'sb-prompt',
  'sb-pre-sm',
  // container
  'sb-container',
  'sb-container-sm',
  'sb-container-md',
  'sb-container-lg',
  'sb-container-xl',
  'sb-container-prose',
  'sb-container-fluid',
  'sb-container-flush',
  'sb-container-start',
  // layout
  'sb-stack',
  'sb-stack-0',
  'sb-stack-1',
  'sb-stack-2',
  'sb-stack-3',
  'sb-stack-4',
  'sb-stack-6',
  'sb-stack-8',
  'sb-stack-12',
  'sb-stack-split',
  'sb-stack-center',
  'sb-stack-start',
  'sb-stack-end',
  'sb-cluster',
  'sb-cluster-1',
  'sb-cluster-3',
  'sb-cluster-4',
  'sb-cluster-6',
  'sb-cluster-between',
  'sb-cluster-center',
  'sb-cluster-end',
  'sb-cluster-start',
  'sb-cluster-baseline',
  'sb-cluster-nowrap',
  'sb-grid',
  'sb-grid-fill',
  'sb-grid-sm',
  'sb-grid-lg',
  'sb-grid-2',
  'sb-grid-3',
  'sb-grid-4',
  'sb-grid-dense',
  'sb-grid-span-2',
  'sb-grid-span-full',
  'sb-center',
  'sb-center-text',
  'sb-center-intrinsic',
  'sb-center-xy',
  'sb-spacer',
  'sb-sidebar',
  'sb-sidebar-end',
] as const

/* State / attribute selectors the contract names explicitly. */
const ATTRIBUTE_SELECTORS = [
  '[role=tablist]',
  '[role=tab][aria-selected=true]',
  '[role=tabpanel]',
  '.sb-accordion details[open]',
  '.sb-dialog::backdrop',
  '.sb-dialog[open]',
  '.sb-popover:popover-open',
  '.sb-menu:popover-open',
  '[data-tooltip]::after',
  '[data-tooltip][data-tooltip-placement=bottom]',
  '[data-tooltip][data-tooltip-placement=left]',
  '[data-tooltip][data-tooltip-placement=right]',
  '.sb-breadcrumbs [aria-current=page]',
  '.sb-pagination-item[aria-current=page]',
  '.sb-menu-item[role=menuitemcheckbox]',
  '.sb-menu-item[role=menuitemradio]',
  '.sb-kbd[data-pressed]',
] as const

const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/* lightningcss drops attribute-value quotes and downlevels `::after`/`::before` to the single-colon
   form; compare in that normalized shape. */
const normalize = (css: string) =>
  css.replace(/=(["'])([^"']*)\1\]/g, '=$2]').replace(/(?<!:):(after|before)\b/g, '::$1')

/* Extracts the body of every `@layer components { ... }` block (brace-balanced). */
function componentsLayer(css: string): string {
  const chunks: string[] = []
  const re = /@layer\s+components\s*\{/g
  let m: RegExpExecArray | null
  while ((m = re.exec(css))) {
    let depth = 1
    let i = re.lastIndex
    while (i < css.length && depth > 0) {
      const ch = css[i]
      if (ch === '{') depth++
      else if (ch === '}') depth--
      i++
    }
    chunks.push(css.slice(re.lastIndex, i - 1))
    re.lastIndex = i
  }
  return chunks.join('\n')
}

const dist = normalize(await readFile(new URL('../dist/components.css', import.meta.url), 'utf8'))
const layer = componentsLayer(dist)

describe('group B selectors are emitted inside @layer components', () => {
  test('the bundle has a components layer', () => {
    expect(layer.length).toBeGreaterThan(1000)
  })

  test.each(CLASSES)('.%s', (cls) => {
    expect(layer).toMatch(new RegExp(`\\.${escapeRegExp(cls)}(?![\\w-])`))
  })

  test.each(ATTRIBUTE_SELECTORS)('%s', (sel) => {
    expect(layer).toContain(sel)
  })

  test('focus-visible rings use the ring token and the glow', () => {
    for (const sel of ['.sb-menu-item', '.sb-pagination-item', '.sb-link', '.sb-dialog-close']) {
      const block = new RegExp(`${escapeRegExp(sel)}:focus-visible\\s*\\{([^}]*)\\}`).exec(layer)
      expect(block, `${sel}:focus-visible`).not.toBeNull()
      expect(block?.[1]).toMatch(/var\(--sb-ring\)|var\(--sb-glow-sm\)/)
    }
  })
})

describe('group B sources contain no hardcoded colors', () => {
  const HEX = /(?<![\w&%#])#[0-9a-f]{3,8}\b/i
  const FUNCS = /\b(?:rgb|rgba|hsl|hsla|oklch|oklab|lab|lch|hwb)\(/i
  const NAMED =
    /(?<![\w-])(?:white|black|red|blue|green|yellow|magenta|cyan|gray|grey|orange|purple|pink)(?![\w-])/i

  test.each(GROUP_B_FILES)('%s.css', async (name) => {
    const src = await readFile(new URL(`../src/components/${name}.css`, import.meta.url), 'utf8')
    /* Strip comments and url() payloads before scanning (data: URIs legitimately carry '#'). */
    const code = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/url\([^)]*\)/g, 'url()')
    expect(code, 'hex literal').not.toMatch(HEX)
    expect(code, 'color function').not.toMatch(FUNCS)
    /* Declarations only: named colors may appear in selectors or custom-property names, so check
       the value side of every declaration. */
    for (const decl of code.matchAll(/:\s*([^;{}]+);/g)) {
      const value = decl[1] ?? ''
      expect(value, `named color in "${value.trim()}"`).not.toMatch(NAMED)
    }
    expect(code).toMatch(/var\(--sb-/)
  })

  test('color-mix() only mixes tokens, transparent or currentColor', () => {
    return Promise.all(
      GROUP_B_FILES.map(async (name) => {
        const src = await readFile(
          new URL(`../src/components/${name}.css`, import.meta.url),
          'utf8',
        )
        for (const m of src.matchAll(
          /color-mix\(\s*in\s+\w+\s*,([^()]*(?:\([^()]*\)[^()]*)*)\)/g,
        )) {
          const args = (m[1] ?? '')
            .replace(/var\(--[\w-]+\)/g, '')
            .replace(/calc\([^)]*\)/g, '')
            .replace(/\d+(?:\.\d+)?%/g, '')
            .replace(/\b(?:transparent|currentColor)\b/gi, '')
            .replace(/[\s,]/g, '')
          expect(args, `${name}.css: ${m[0]}`).toBe('')
        }
      }),
    )
  })
})
