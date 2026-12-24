import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils'
import { toneVars } from './actions-shared'
import { motif } from './motif'

export const hudVars = {
  ...toneVars,
  neutral: '[--_i:var(--sb-chrome)] [--_on:var(--sb-canvas)]',
} as const

export const hudPanel = tv({
  slots: {
    root: 'relative isolate flex min-w-0 flex-col text-fg [--sb-glow-color:var(--_i)]',
    header:
      'flex min-h-9 items-center gap-3 border-b border-b-[color:color-mix(in_oklab,var(--_i)_25%,var(--sb-line))] bg-[linear-gradient(90deg,color-mix(in_oklab,var(--_i)_12%,transparent),transparent_60%)] px-4 py-2',
    title:
      'm-0 inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-widest text-(color:--_i) text-glow',
    dot: 'size-1.5 shrink-0 rounded-full bg-(color:--_i) glow-sm',
    actions: 'ms-auto inline-flex items-center gap-1',
    body: 'flex-1 p-4 text-sm leading-normal',
  },
  variants: {
    intent: Object.fromEntries(
      Object.entries(hudVars).map(([key, value]) => [key, { root: value }]),
    ) as { [K in keyof typeof hudVars]: { root: string } },
    brackets: { true: { root: motif.hudFramed }, false: { root: motif.hudPlain } },
    scanlines: {
      true: {
        root: 'after:scanlines after:pointer-events-none after:absolute after:inset-0 after:z-[1] after:rounded-[inherit] after:opacity-60 after:content-[""]',
      },
      false: {},
    },
    solid: { true: { root: motif.hudSolid }, false: {} },
  },
  defaultVariants: { intent: 'primary', brackets: true, scanlines: false, solid: false },
})

export type HudPanelVariants = VariantProps<typeof hudPanel>
