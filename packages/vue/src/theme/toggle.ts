import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils'

export const toggle = tv({
  base: 'inline-flex shrink-0 select-none items-center justify-center gap-2 whitespace-nowrap rounded-md border border-transparent font-sans font-semibold leading-none text-fg-muted transition-[background-color,border-color,color,box-shadow] duration-150 ease-standard [&>svg]:size-[1.125em] [&>svg]:shrink-0 hover:bg-panel-hover hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:glow-sm disabled:pointer-events-none disabled:opacity-50 data-[state=on]:bg-primary/16 data-[state=on]:text-[color:color-mix(in_oklab,var(--sb-primary)_var(--sb-soft-ink,100%),var(--sb-fg))] data-[state=on]:glow-sm data-disabled:pointer-events-none data-disabled:opacity-50 motion-reduce:transition-none',
  variants: {
    variant: {
      default: 'bg-transparent',
      outline:
        'border-line-strong bg-transparent hover:border-line-bright data-[state=on]:border-primary',
    },
    size: {
      sm: 'h-8 min-w-8 px-2.5 text-sm',
      md: 'h-10 min-w-10 px-3 text-sm',
      lg: 'h-12 min-w-12 px-4 text-base',
    },
  },
  defaultVariants: { variant: 'default', size: 'md' },
})

export const toggleGroup = tv({
  base: 'inline-flex items-center gap-1',
  variants: { orientation: { horizontal: '', vertical: 'flex-col items-stretch' } },
  defaultVariants: { orientation: 'horizontal' },
})

export type ToggleVariants = VariantProps<typeof toggle>
export type ToggleGroupVariants = VariantProps<typeof toggleGroup>
