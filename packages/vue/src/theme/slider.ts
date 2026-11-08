import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils'
export const slider = tv({
  slots: {
    root: 'relative flex w-full touch-none select-none items-center data-[orientation=vertical]:h-40 data-[orientation=vertical]:w-6 data-[orientation=vertical]:flex-col data-disabled:cursor-not-allowed data-disabled:opacity-50',
    track:
      'relative w-full grow overflow-hidden rounded-full border border-line bg-panel-active data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5',
    range: 'absolute h-full rounded-full bg-primary data-[orientation=vertical]:w-full',
    thumb:
      'relative block shrink-0 rounded-full border-2 border-canvas bg-primary glow-sm outline-none after:absolute after:start-1/2 after:top-1/2 after:min-h-6 after:min-w-6 after:-translate-x-1/2 after:-translate-y-1/2 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas data-disabled:shadow-none motion-reduce:transition-none',
  },
  variants: {
    size: {
      sm: { root: 'min-h-6', track: 'h-1', thumb: 'size-4' },
      md: { root: 'min-h-6', track: 'h-1.5', thumb: 'size-4.5' },
      lg: { root: 'min-h-7', track: 'h-2', thumb: 'size-5.5' },
    },
  },
  defaultVariants: { size: 'md' },
})
export type SliderVariants = VariantProps<typeof slider>
