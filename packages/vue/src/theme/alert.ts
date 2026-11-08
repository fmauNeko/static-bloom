import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils'
import { toneVars } from './actions-shared'

export const alert = tv({
  slots: {
    root: 'relative flex items-start gap-3 rounded-md border px-4 py-3.5 font-sans text-sm leading-normal text-fg [--sb-glow-color:var(--_i)]',
    icon: 'mt-px size-5 shrink-0 text-(color:--_i) [filter:drop-shadow(0_0_4px_color-mix(in_oklab,var(--_i)_calc(60%*var(--sb-glow-strength)),transparent))]',
    content: 'flex min-w-0 flex-1 flex-col gap-0.5',
    dismiss:
      'inline-flex size-7 shrink-0 items-center justify-center rounded-sm text-current opacity-70 transition-[opacity,background-color] duration-150 hover:bg-fg/10 hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring motion-reduce:transition-none [&>svg]:size-4 -my-1 -me-1.5',
  },
  variants: {
    variant: {
      soft: {
        root: 'border-[color:color-mix(in_oklab,var(--_i)_35%,transparent)] bg-[color:color-mix(in_oklab,var(--_i)_12%,var(--sb-panel))]',
      },
      solid: {
        root: 'border-transparent bg-(color:--_i) text-(color:--_on) glow-sm',
        icon: 'text-inherit [filter:none]',
      },
      outline: {
        root: 'border-[color:color-mix(in_oklab,var(--_i)_60%,transparent)] bg-transparent',
      },
    },
    intent: Object.fromEntries(
      Object.entries(toneVars).map(([key, value]) => [key, { root: value }]),
    ) as { [K in keyof typeof toneVars]: { root: string } },
  },
  defaultVariants: { variant: 'soft', intent: 'info' },
})

export const alertTitle = tv({
  base: 'm-0 font-display text-sm font-semibold leading-snug tracking-tight text-[color:color-mix(in_oklab,var(--_i)_78%,var(--sb-fg))] [[data-variant=solid]_&]:text-inherit',
})
export const alertDescription = tv({
  base: 'm-0 text-fg-muted [&_a]:font-medium [&_a]:text-inherit [&_a]:underline [&_a]:underline-offset-[0.15em] [[data-variant=solid]_&]:text-inherit [[data-variant=solid]_&]:opacity-85',
})

export type AlertVariants = VariantProps<typeof alert>
