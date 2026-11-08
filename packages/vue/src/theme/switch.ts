import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils'
export const switchTheme = tv({
  slots: {
    root: 'relative inline-flex shrink-0 cursor-pointer items-center rounded-full border border-line-strong bg-panel-active outline-none after:absolute after:inset-x-0 after:top-1/2 after:min-h-6 after:-translate-y-1/2 hover:border-line-bright focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas focus-visible:glow-sm data-disabled:cursor-not-allowed data-disabled:opacity-50 motion-reduce:transition-none',
    thumb:
      'pointer-events-none block rounded-full bg-fg-muted shadow-sm transition-transform duration-200 ease-emphasized motion-reduce:transition-none',
  },
  variants: {
    size: {
      sm: {
        root: 'h-4.5 w-8 p-0.5',
        thumb:
          'size-3 data-[state=checked]:translate-x-3.5 rtl:data-[state=checked]:-translate-x-3.5',
      },
      md: {
        root: 'h-5.5 w-10 p-0.75',
        thumb:
          'size-3.5 data-[state=checked]:translate-x-4.5 rtl:data-[state=checked]:-translate-x-4.5',
      },
      lg: {
        root: 'h-7 w-13 p-1',
        thumb:
          'size-4.5 data-[state=checked]:translate-x-6 rtl:data-[state=checked]:-translate-x-6',
      },
    },
    intent: {
      primary: {
        root: 'data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:glow-sm glow-primary',
        thumb: 'data-[state=checked]:bg-on-primary',
      },
      secondary: {
        root: 'data-[state=checked]:border-secondary data-[state=checked]:bg-secondary data-[state=checked]:glow-sm glow-secondary',
        thumb: 'data-[state=checked]:bg-on-secondary',
      },
      success: {
        root: 'data-[state=checked]:border-success data-[state=checked]:bg-success data-[state=checked]:glow-sm glow-success',
        thumb: 'data-[state=checked]:bg-on-success',
      },
      danger: {
        root: 'data-[state=checked]:border-danger data-[state=checked]:bg-danger data-[state=checked]:glow-sm glow-danger',
        thumb: 'data-[state=checked]:bg-on-danger',
      },
    },
  },
  defaultVariants: { size: 'md', intent: 'primary' },
})
export type SwitchVariants = VariantProps<typeof switchTheme>
