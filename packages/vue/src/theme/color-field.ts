import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils'

export const colorField = tv({
  slots: {
    root: 'min-w-0',
    input:
      'block w-full min-w-0 rounded-md border border-line-strong bg-canvas-subtle font-sans text-fg tabular-nums caret-primary outline-none placeholder:text-fg-subtle hover:border-line-bright focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas focus-visible:glow-sm aria-invalid:border-danger aria-invalid:focus-visible:ring-danger disabled:cursor-not-allowed disabled:border-line disabled:bg-canvas-sunken disabled:text-fg-disabled read-only:bg-canvas transition-colors duration-150 motion-reduce:transition-none',
  },
  variants: {
    size: {
      sm: { input: 'h-8 px-2.5 text-xs' },
      md: { input: 'h-10 px-3 text-sm' },
      lg: { input: 'h-12 px-4 text-base' },
    },
  },
  defaultVariants: { size: 'md' },
})
export type ColorFieldVariants = VariantProps<typeof colorField>
