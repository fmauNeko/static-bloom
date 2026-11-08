/**
 * Intent -> private custom properties shared by the actions family.
 * `--_i` is the intent ink, `--_on` the readable ink on top of it. Components consume them with
 * `text-(color:--_i)`, `bg-(color:--_i)` or color-mix arbitrary values, mirroring packages/css.
 */
export const intentVars = {
  primary: '[--_i:var(--sb-primary)] [--_on:var(--sb-on-primary)]',
  secondary: '[--_i:var(--sb-secondary)] [--_on:var(--sb-on-secondary)]',
  neutral: '[--_i:var(--sb-fg)] [--_on:var(--sb-canvas)]',
  info: '[--_i:var(--sb-info)] [--_on:var(--sb-on-info)]',
  success: '[--_i:var(--sb-success)] [--_on:var(--sb-on-success)]',
  warning: '[--_i:var(--sb-warning)] [--_on:var(--sb-on-warning)]',
  danger: '[--_i:var(--sb-danger)] [--_on:var(--sb-on-danger)]',
} as const

/** Same as `intentVars` but `neutral` is the muted ink (badges, alerts, progress, spinners). */
export const toneVars = {
  ...intentVars,
  neutral: '[--_i:var(--sb-fg-muted)] [--_on:var(--sb-canvas)]',
} as const

/** The 12 palette accents as `--_i` + `--_on` pairs (badges). */
export const accentVars = {
  plasma: '[--_i:var(--sb-plasma)] [--_on:var(--sb-on-accent)]',
  laser: '[--_i:var(--sb-laser)] [--_on:var(--sb-on-accent)]',
  ember: '[--_i:var(--sb-ember)] [--_on:var(--sb-on-accent)]',
  sodium: '[--_i:var(--sb-sodium)] [--_on:var(--sb-on-accent)]',
  halogen: '[--_i:var(--sb-halogen)] [--_on:var(--sb-on-accent)]',
  acid: '[--_i:var(--sb-acid)] [--_on:var(--sb-on-accent)]',
  coolant: '[--_i:var(--sb-coolant)] [--_on:var(--sb-on-accent)]',
  frost: '[--_i:var(--sb-frost)] [--_on:var(--sb-on-accent)]',
  ion: '[--_i:var(--sb-ion)] [--_on:var(--sb-on-accent)]',
  ultraviolet: '[--_i:var(--sb-ultraviolet)] [--_on:var(--sb-on-accent)]',
  orchid: '[--_i:var(--sb-orchid)] [--_on:var(--sb-on-accent)]',
  chrome: '[--_i:var(--sb-chrome)] [--_on:var(--sb-on-accent)]',
} as const

export type IntentName = keyof typeof intentVars
export type AccentKey = keyof typeof accentVars
