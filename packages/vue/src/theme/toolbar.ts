import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils'

export const toolbar = tv({
  slots: {
    root: 'flex items-center gap-1 rounded-lg border border-line bg-panel p-1 text-fg',
    link: 'inline-flex h-8 items-center rounded-sm px-2.5 text-sm font-semibold text-fg-muted no-underline transition-colors duration-150 hover:bg-panel-hover hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:glow-sm motion-reduce:transition-none',
    separator: 'shrink-0 bg-line',
    toggleGroup: 'flex items-center gap-1 data-[orientation=vertical]:flex-col',
  },
  variants: {
    orientation: { horizontal: {}, vertical: { root: 'flex-col items-stretch' } },
    divider: {
      vertical: { separator: 'mx-1 w-px self-stretch' },
      horizontal: { separator: 'my-1 h-px w-full' },
    },
  },
  defaultVariants: { orientation: 'horizontal' },
})

export type ToolbarVariants = VariantProps<typeof toolbar>
