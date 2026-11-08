import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils'
import { toneVars } from './actions-shared'

export const hudVars = {
  ...toneVars,
  neutral: '[--_i:var(--sb-chrome)] [--_on:var(--sb-canvas)]',
} as const

export const hudPanel = tv({
  slots: {
    root: 'relative isolate flex min-w-0 flex-col rounded-md border border-[color:color-mix(in_oklab,var(--_i)_35%,var(--sb-line))] text-fg shadow-md [--sb-glow-color:var(--_i)] glass backdrop-saturate-[1.2]',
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
    brackets: {
      true: {
        root: 'before:brackets before:pointer-events-none before:absolute before:-inset-px before:z-[1] before:rounded-[inherit] before:text-(color:--_i) before:content-[""] before:[background-size:14px_2px,2px_14px,14px_2px,2px_14px,14px_2px,2px_14px,14px_2px,2px_14px] before:[filter:drop-shadow(0_0_4px_color-mix(in_oklab,var(--_i)_calc(70%*var(--sb-glow-strength)),transparent))]',
      },
      false: {},
    },
    scanlines: {
      true: {
        root: 'after:scanlines after:pointer-events-none after:absolute after:inset-0 after:z-[1] after:rounded-[inherit] after:opacity-60 after:content-[""]',
      },
      false: {},
    },
    solid: { true: { root: 'bg-canvas-sunken [backdrop-filter:none]' }, false: {} },
  },
  defaultVariants: { intent: 'primary', brackets: true, scanlines: false, solid: false },
})

export type HudPanelVariants = VariantProps<typeof hudPanel>
