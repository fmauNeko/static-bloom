import { flavors, syntaxRoles } from '@static-bloom/palette'
import type { ColorName, DarkFlavorName } from '@static-bloom/palette'

type SyntaxRoleName = keyof typeof syntaxRoles
export type TokenRoleName = Exclude<SyntaxRoleName, 'editor-bg' | 'selection' | 'line-highlight'>

export type ExpressiveCodeTokenColor = {
  readonly name: string
  readonly scope: readonly string[]
  readonly settings: { readonly foreground?: string; readonly fontStyle?: string }
}

/** A VS Code / TextMate theme object: plain JSON, accepted by Expressive Code and Shiki. */
export type StaticBloomExpressiveCodeTheme = {
  readonly name: string
  readonly type: 'dark' | 'light'
  readonly colors: Readonly<Record<string, string>>
  readonly tokenColors: readonly ExpressiveCodeTokenColor[]
}

/** TextMate scopes per palette syntax role (contract §6.4). More specific scopes win in Shiki. */
export const TOKEN_SCOPES = {
  keyword: [
    'keyword',
    'keyword.control',
    'keyword.other',
    'keyword.operator.new',
    'keyword.operator.expression',
    'keyword.operator.wordlike',
    'keyword.operator.logical.python',
    'variable.language',
  ],
  storage: ['storage', 'storage.type'],
  modifier: ['storage.modifier', 'keyword.other.modifier'],
  string: ['string', 'string.quoted', 'string.template', 'punctuation.definition.string'],
  number: ['constant.numeric', 'keyword.other.unit'],
  constant: [
    'constant',
    'constant.other',
    'constant.character',
    'variable.other.constant',
    'variable.other.enummember',
    'support.constant',
  ],
  boolean: ['constant.language', 'constant.language.boolean'],
  null: [
    'constant.language.null',
    'constant.language.undefined',
    'constant.language.nil',
    'constant.language.none',
  ],
  function: ['entity.name.function', 'support.function', 'variable.function'],
  method: ['entity.name.function.member', 'meta.method-call entity.name.function'],
  type: [
    'entity.name.type',
    'support.type',
    'support.type.primitive',
    'entity.name.type.parameter',
  ],
  class: ['entity.name.class', 'support.class', 'entity.other.inherited-class'],
  interface: ['entity.name.type.interface'],
  enum: ['entity.name.type.enum'],
  namespace: ['entity.name.namespace', 'entity.name.type.module', 'entity.name.scope-resolution'],
  variable: ['variable', 'variable.other', 'variable.other.readwrite', 'meta.definition.variable'],
  parameter: ['variable.parameter', 'meta.parameter'],
  property: [
    'variable.other.property',
    'variable.other.object.property',
    'support.variable.property',
    'meta.object-literal.key',
    'support.type.property-name',
    'entity.name.tag.yaml',
  ],
  tag: ['entity.name.tag'],
  attribute: ['entity.other.attribute-name'],
  operator: ['keyword.operator', 'punctuation.separator.key-value'],
  punctuation: [
    'punctuation',
    'punctuation.separator',
    'punctuation.terminator',
    'punctuation.accessor',
    'punctuation.definition.tag',
    'meta.brace',
  ],
  comment: ['comment', 'punctuation.definition.comment', 'string.comment'],
  regex: ['string.regexp'],
  escape: [
    'constant.character.escape',
    'punctuation.definition.template-expression',
    'punctuation.section.embedded',
  ],
  decorator: [
    'meta.decorator',
    'entity.name.function.decorator',
    'punctuation.decorator',
    'storage.type.annotation',
  ],
  'markup-heading': ['markup.heading', 'entity.name.section.markdown'],
  'markup-link': ['markup.underline.link', 'string.other.link', 'markup.link'],
  inserted: ['markup.inserted', 'meta.diff.header.to-file', 'punctuation.definition.inserted'],
  deleted: [
    'markup.deleted',
    'meta.diff.header.from-file',
    'punctuation.definition.deleted',
    'invalid',
    'invalid.illegal',
  ],
  changed: ['markup.changed', 'meta.diff.range', 'punctuation.definition.changed'],
} as const satisfies Readonly<Record<TokenRoleName, readonly string[]>>

const FONT_STYLE_RULES: readonly ExpressiveCodeTokenColor[] = [
  { name: 'markup-bold', scope: ['markup.bold'], settings: { fontStyle: 'bold' } },
  { name: 'markup-italic', scope: ['markup.italic'], settings: { fontStyle: 'italic' } },
  {
    name: 'markup-strikethrough',
    scope: ['markup.strikethrough'],
    settings: { fontStyle: 'strikethrough' },
  },
]

function isTokenRole(role: string): role is TokenRoleName {
  return Object.hasOwn(TOKEN_SCOPES, role)
}

function withAlpha(hex: string, opacity: number): string {
  return `${hex}${Math.round(opacity * 255)
    .toString(16)
    .padStart(2, '0')}`
}

/**
 * Builds a VS Code theme from one flavor. Dark flavors share their accents, so a dark theme only
 * differs in its neutral editor colors; code-block surfaces are re-pointed to CSS variables by
 * `expressiveCodeStyleOverrides`, which keeps them in sync with the active flavor at runtime.
 */
export function createExpressiveCodeTheme(
  flavorName: DarkFlavorName | 'daybreak',
): StaticBloomExpressiveCodeTheme {
  const flavor = flavors[flavorName]
  const color = (name: ColorName): string => flavor.colors[name].hex
  const role = (name: SyntaxRoleName): string => color(syntaxRoles[name].color)
  const selection = withAlpha(role('selection'), syntaxRoles.selection.opacity)
  const ansiBlack = flavor.dark ? color('surface1') : color('subtext1')
  const ansiWhite = flavor.dark ? color('subtext1') : color('surface2')
  const tokenColors = Object.keys(syntaxRoles)
    .filter(isTokenRole)
    .map((name): ExpressiveCodeTokenColor => {
      const spec = syntaxRoles[name]
      return {
        name,
        scope: TOKEN_SCOPES[name],
        settings: {
          foreground: color(spec.color),
          ...('fontStyle' in spec ? { fontStyle: spec.fontStyle } : {}),
        },
      }
    })
  return {
    name: flavor.dark ? 'static-bloom-dark' : 'static-bloom-light',
    type: flavor.dark ? 'dark' : 'light',
    colors: {
      'editor.background': role('editor-bg'),
      'editor.foreground': color('text'),
      'editor.selectionBackground': selection,
      'editor.lineHighlightBackground': role('line-highlight'),
      'editorCursor.foreground': color('plasma'),
      'editorLineNumber.foreground': color('overlay1'),
      'editorLineNumber.activeForeground': color('subtext0'),
      'editorIndentGuide.background1': color('surface1'),
      'editorGroupHeader.tabsBackground': color('mantle'),
      'editorGroupHeader.tabsBorder': color('overlay0'),
      'tab.activeBackground': role('editor-bg'),
      'tab.activeForeground': color('text'),
      'tab.activeBorder': role('editor-bg'),
      'tab.activeBorderTop': color('plasma'),
      'tab.inactiveBackground': color('mantle'),
      'tab.inactiveForeground': color('subtext0'),
      'titleBar.activeBackground': color('mantle'),
      'titleBar.activeForeground': color('subtext1'),
      'titleBar.border': color('overlay0'),
      'terminal.background': role('editor-bg'),
      'terminal.foreground': color('text'),
      'terminal.ansiBlack': ansiBlack,
      'terminal.ansiRed': color('laser'),
      'terminal.ansiGreen': color('acid'),
      'terminal.ansiYellow': color('sodium'),
      'terminal.ansiBlue': color('ion'),
      'terminal.ansiMagenta': color('plasma'),
      'terminal.ansiCyan': color('coolant'),
      'terminal.ansiWhite': ansiWhite,
      'terminal.ansiBrightBlack': flavor.dark ? color('overlay1') : color('overlay2'),
      'terminal.ansiBrightRed': color('ember'),
      'terminal.ansiBrightGreen': color('acid'),
      'terminal.ansiBrightYellow': color('halogen'),
      'terminal.ansiBrightBlue': color('frost'),
      'terminal.ansiBrightMagenta': color('orchid'),
      'terminal.ansiBrightCyan': color('coolant'),
      'terminal.ansiBrightWhite': flavor.dark ? color('text') : color('overlay0'),
      focusBorder: color('plasma'),
      'scrollbarSlider.background': withAlpha(color('overlay1'), 0.4),
      'scrollbarSlider.hoverBackground': withAlpha(color('overlay2'), 0.6),
      'menu.selectionBackground': selection,
      'menu.selectionForeground': color('text'),
      'textLink.foreground': color('ion'),
      'widget.shadow': withAlpha(color('crust'), 0.6),
    },
    tokenColors: [...tokenColors, ...FONT_STYLE_RULES],
  }
}

/** Dark theme built from Midnight neutrals and the accents shared by every dark flavor. */
export const staticBloomDark: StaticBloomExpressiveCodeTheme = createExpressiveCodeTheme('midnight')
/** Light theme built from Daybreak. */
export const staticBloomLight: StaticBloomExpressiveCodeTheme =
  createExpressiveCodeTheme('daybreak')
