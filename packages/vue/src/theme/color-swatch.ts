import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils'

export const colorSwatch = tv({
  slots: {
    root: 'relative inline-block shrink-0 overflow-hidden border border-line-strong [background-image:conic-gradient(var(--sb-panel-active)_25%,var(--sb-canvas-subtle)_0_50%,var(--sb-panel-active)_0_75%,var(--sb-canvas-subtle)_0)] bg-size-[8px_8px]',
    color: 'absolute inset-0 bg-(--reka-color-swatch-color)',
  },
  variants: {
    size: { sm: { root: 'size-6' }, md: { root: 'size-8' }, lg: { root: 'size-11' } },
    shape: { rounded: { root: 'rounded-md' }, square: { root: 'rounded-none' } },
  },
  defaultVariants: { size: 'md', shape: 'rounded' },
})
export type ColorSwatchVariants = VariantProps<typeof colorSwatch>
