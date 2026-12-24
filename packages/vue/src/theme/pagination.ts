import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils'
export const pagination = tv({
  slots: {
    root: 'group/pagination flex flex-wrap items-center gap-3 text-sm text-fg-muted',
    list: 'flex flex-wrap items-center gap-1',
    item: 'inline-flex h-9 min-w-9 items-center justify-center gap-1 rounded-md border border-transparent px-2 font-mono text-sm font-medium tabular-nums text-fg-muted transition-colors hover:bg-panel-hover hover:text-fg active:bg-panel-active aria-[current=page]:border-(color:--_i)/50 aria-[current=page]:bg-(color:--_i)/14 aria-[current=page]:text-(color:--_i) aria-[current=page]:glow-sm data-selected:border-(color:--_i)/50 data-selected:bg-(color:--_i)/14 data-selected:text-(color:--_i) disabled:pointer-events-none disabled:text-fg-disabled focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas group-data-[size=sm]/pagination:h-7.5 group-data-[size=sm]/pagination:min-w-7.5 group-data-[size=sm]/pagination:text-xs group-data-[size=lg]/pagination:h-11 group-data-[size=lg]/pagination:min-w-11 group-data-[size=lg]/pagination:text-base motion-reduce:transition-none',
    ellipsis:
      'inline-flex h-9 min-w-9 items-center justify-center text-fg-subtle group-data-[size=sm]/pagination:h-7.5 group-data-[size=sm]/pagination:min-w-7.5 group-data-[size=lg]/pagination:h-11 group-data-[size=lg]/pagination:min-w-11',
  },
  variants: { size: { sm: {}, md: {}, lg: {} } },
  defaultVariants: { size: 'md' },
})
export type PaginationVariants = VariantProps<typeof pagination>
