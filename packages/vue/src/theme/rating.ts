import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils'

export const rating = tv({
  slots: {
    root: 'inline-flex items-center gap-0.5',
    item: 'inline-flex',
    star: 'relative inline-flex shrink-0 items-center justify-center rounded-sm border-0 bg-transparent p-0 text-fg-faint transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:glow-sm disabled:cursor-not-allowed disabled:opacity-50 data-[state=active]:text-warning motion-reduce:transition-none [&>svg]:size-full [&>svg]:fill-none data-[state=active]:[&>svg]:fill-current',
    base: 'text-fg-faint [&>svg]:size-full [&>svg]:fill-none',
    fill: 'absolute inset-y-0 start-0 overflow-hidden text-warning [&>svg]:size-full [&>svg]:fill-current [&>svg]:max-w-none',
  },
  variants: {
    size: {
      sm: { star: 'size-4', base: 'size-4', fill: 'size-4' },
      md: { star: 'size-6', base: 'size-6', fill: 'size-6' },
      lg: { star: 'size-8', base: 'size-8', fill: 'size-8' },
    },
    interactive: { true: { star: 'cursor-pointer hover:text-warning' }, false: {} },
  },
  defaultVariants: { size: 'md', interactive: true },
})

export type RatingVariants = VariantProps<typeof rating>
