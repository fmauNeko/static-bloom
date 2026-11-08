import { tv } from '../utils'
export const breadcrumb = tv({
  slots: {
    root: 'text-sm leading-snug text-fg-muted',
    list: 'flex flex-wrap items-center gap-x-2 gap-y-1',
    item: 'inline-flex min-w-0 items-center gap-2',
    link: 'inline-flex min-h-6 items-center truncate rounded-xs py-0.5 text-fg-muted transition-colors hover:text-link hover:text-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas motion-reduce:transition-none',
    page: 'truncate font-medium text-fg',
    separator: 'inline-flex shrink-0 items-center font-mono text-xs text-fg-faint select-none',
    ellipsis: 'inline-flex size-6 items-center justify-center text-fg-subtle',
  },
})
