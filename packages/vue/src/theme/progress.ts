import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils'
import { toneVars } from './actions-shared'

export const progress = tv({
  slots: {
    root: 'relative block w-full overflow-hidden rounded-full border border-line bg-panel-active align-middle [--sb-glow-color:var(--_i)]',
    indicator:
      'size-full rounded-[inherit] bg-(color:--_i) shadow-[0_0_10px_color-mix(in_oklab,var(--_i)_calc(75%*var(--sb-glow-strength)),transparent)] transition-transform duration-300 ease-out motion-reduce:transition-none',
  },
  variants: {
    intent: Object.fromEntries(
      Object.entries(toneVars).map(([key, value]) => [key, { root: value }]),
    ) as { [K in keyof typeof toneVars]: { root: string } },
    size: {
      xs: { root: 'h-1 border-0' },
      sm: { root: 'h-1.5' },
      md: { root: 'h-2' },
      lg: { root: 'h-3' },
    },
    glow: { true: { root: 'glow-sm' }, false: {} },
    indeterminate: {
      true: {
        indicator:
          'bg-transparent bg-[linear-gradient(90deg,transparent_0%,color-mix(in_oklab,var(--_i)_60%,transparent)_40%,var(--_i)_50%,color-mix(in_oklab,var(--_i)_60%,transparent)_60%,transparent_100%)] bg-[length:200%_100%] animate-shimmer motion-reduce:[background-color:color-mix(in_oklab,var(--_i)_60%,transparent)] motion-reduce:[background-image:none]',
      },
      false: {},
    },
  },
  defaultVariants: { intent: 'primary', size: 'md', glow: false, indeterminate: false },
})

export type ProgressVariants = VariantProps<typeof progress>
