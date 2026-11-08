import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils'
import { toneVars } from './actions-shared'

export const spinner = tv({
  base: 'box-border inline-block shrink-0 animate-spin rounded-full border-solid border-[color:color-mix(in_oklab,var(--_i)_22%,transparent)] border-t-(color:--_i) align-middle [filter:drop-shadow(0_0_4px_color-mix(in_oklab,var(--_i)_calc(60%*var(--sb-glow-strength)),transparent))]',
  variants: {
    size: {
      xs: 'size-3 border-[1.5px]',
      sm: 'size-4 border-2',
      md: 'size-5 border-2',
      lg: 'size-8 border-[3px]',
      xl: 'size-12 border-4',
    },
    intent: { current: '[--_i:currentColor]', ...toneVars },
  },
  defaultVariants: { size: 'md', intent: 'current' },
})

export type SpinnerVariants = VariantProps<typeof spinner>
