import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils'

export const input = tv({
  base: 'block w-full min-w-0 appearance-none rounded-md border border-line-strong bg-canvas-subtle font-sans text-fg caret-primary outline-none placeholder:text-fg-subtle hover:border-line-bright focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas focus-visible:glow-sm aria-invalid:border-danger aria-invalid:focus-visible:ring-danger disabled:cursor-not-allowed disabled:border-line disabled:bg-canvas-sunken disabled:text-fg-disabled disabled:shadow-none read-only:bg-canvas motion-reduce:transition-none',
  variants: {
    size: { sm: 'h-8 px-2.5 text-xs', md: 'h-10 px-3 text-sm', lg: 'h-12 px-4 text-base' },
    leading: { true: 'ps-10' },
    trailing: { true: 'pe-10' },
  },
  defaultVariants: { size: 'md' },
})
export const inputAdornment = tv({
  base: 'pointer-events-none absolute inset-y-0 flex items-center px-3 text-fg-subtle [&_svg]:size-4',
  variants: { side: { leading: 'start-0', trailing: 'end-0' } },
})
export type InputVariants = VariantProps<typeof input>
