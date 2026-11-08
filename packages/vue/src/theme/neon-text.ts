import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils'

export const neonText = tv({
  base: 'font-display',
  variants: {
    intent: {
      primary: 'text-primary text-glow-primary',
      secondary: 'text-secondary text-glow-secondary',
      info: 'text-info text-glow-info',
      success: 'text-success text-glow-success',
      warning: 'text-warning text-glow-warning',
      danger: 'text-danger text-glow-danger',
    },
    glow: {
      text: 'text-glow',
      bloom: '[filter:drop-shadow(0_0_8px_color-mix(in_oklab,var(--sb-primary)_50%,transparent))]',
      none: '',
    },
    gradient: { true: 'text-bloom', false: '' },
    flicker: { true: 'animate-flicker motion-reduce:animate-none', false: '' },
  },
  defaultVariants: { glow: 'text', gradient: false, flicker: false },
})

export type NeonTextVariants = VariantProps<typeof neonText>

