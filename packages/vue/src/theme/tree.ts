import { tv } from '../utils'
export const tree = tv({
  slots: {
    root: 'min-w-0 space-y-1 text-sm text-fg',
    item: 'group/tree-item flex min-h-9 cursor-pointer items-center gap-2 rounded-sm py-1 pe-3 ps-[calc((var(--sb-tree-level)-1)*1.25rem+0.5rem)] text-fg-muted transition-colors hover:bg-panel-hover hover:text-fg data-selected:bg-primary/14 data-selected:text-primary data-disabled:pointer-events-none data-disabled:text-fg-disabled focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas motion-reduce:transition-none',
    chevron:
      'size-4 shrink-0 text-fg-faint transition-transform group-data-expanded/tree-item:rotate-90 rtl:rotate-180 rtl:group-data-expanded/tree-item:rotate-90 motion-reduce:transition-none',
  },
})
