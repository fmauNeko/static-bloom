import { tv } from '../utils'

export const navbar = tv({
  slots: {
    root: 'relative flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-line bg-canvas-subtle px-4 py-3',
    links: 'flex min-w-0 flex-wrap items-center gap-3',
    brand: `inline-flex min-h-8 items-center gap-2 rounded-xs font-display font-bold tracking-tight text-fg no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`,
    link: `relative inline-flex min-h-8 items-center rounded-sm px-2 text-sm font-medium text-fg-muted no-underline transition-colors hover:bg-panel-hover hover:text-fg aria-[current=page]:text-fg aria-[current=page]:underline underline-offset-4 decoration-primary motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`,
    actions: 'flex flex-wrap items-center gap-2',
  },
})
