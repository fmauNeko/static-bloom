import type { ColorName } from './palette.ts'

export const semanticRoles = {
  canvas: 'base',
  'canvas-subtle': 'mantle',
  'canvas-sunken': 'crust',
  panel: 'surface0',
  'panel-hover': 'surface1',
  'panel-active': 'surface2',
  fg: 'text',
  'fg-muted': 'subtext1',
  'fg-subtle': 'subtext0',
  'fg-faint': 'overlay2',
  'fg-disabled': 'overlay1',
  line: 'overlay0',
  'line-strong': 'overlay1',
  'line-bright': 'overlay2',
  primary: 'plasma',
  secondary: 'ultraviolet',
  info: 'ion',
  success: 'acid',
  warning: 'sodium',
  danger: 'laser',
  ring: 'plasma',
  link: 'plasma',
} as const satisfies Readonly<Record<string, ColorName>>

type SyntaxRole = {
  readonly color: ColorName
  readonly fontStyle?: 'italic'
  readonly opacity?: number
}

export const syntaxRoles = {
  keyword: { color: 'ultraviolet' },
  storage: { color: 'orchid' },
  modifier: { color: 'orchid' },
  string: { color: 'acid' },
  number: { color: 'sodium' },
  constant: { color: 'sodium' },
  boolean: { color: 'ember' },
  null: { color: 'ember' },
  function: { color: 'ion' },
  method: { color: 'ion' },
  type: { color: 'halogen' },
  class: { color: 'halogen' },
  interface: { color: 'halogen' },
  enum: { color: 'halogen' },
  namespace: { color: 'halogen' },
  variable: { color: 'text' },
  parameter: { color: 'ember' },
  property: { color: 'frost' },
  tag: { color: 'plasma' },
  attribute: { color: 'coolant' },
  operator: { color: 'coolant' },
  punctuation: { color: 'overlay2' },
  comment: { color: 'overlay2', fontStyle: 'italic' },
  regex: { color: 'coolant' },
  escape: { color: 'plasma' },
  decorator: { color: 'orchid' },
  'markup-heading': { color: 'plasma' },
  'markup-link': { color: 'ion' },
  inserted: { color: 'acid' },
  deleted: { color: 'laser' },
  changed: { color: 'sodium' },
  'editor-bg': { color: 'crust' },
  selection: { color: 'ultraviolet', opacity: 0.3 },
  'line-highlight': { color: 'surface0' },
} as const satisfies Readonly<Record<string, SyntaxRole>>
