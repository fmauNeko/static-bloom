import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils'

export const link = tv({
  base: 'inline cursor-pointer rounded-xs underline decoration-1 underline-offset-[0.2em] transition-[color,text-decoration-color,text-shadow] duration-150 ease-standard hover:text-glow focus-visible:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:glow-sm aria-disabled:pointer-events-none aria-disabled:text-fg-disabled aria-disabled:no-underline motion-reduce:transition-none',
  variants: {
    variant: {
      default:
        'text-link decoration-link/40 hover:decoration-link active:text-[color-mix(in_oklab,var(--sb-link)_80%,var(--sb-fg))]',
      muted: 'text-fg-muted decoration-fg-muted/35 hover:text-link hover:decoration-link',
      subtle: 'text-link decoration-transparent hover:decoration-link',
    },
  },
  defaultVariants: { variant: 'default' },
})

export type LinkVariants = VariantProps<typeof link>
