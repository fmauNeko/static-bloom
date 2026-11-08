import { tv } from '../utils'

export const colorPicker = tv({
  slots: {
    trigger:
      'inline-flex min-h-11 items-center justify-center gap-3 rounded-md border border-line-strong bg-canvas-subtle px-3 py-1.5 font-sans text-sm text-fg outline-none hover:border-line-bright hover:bg-panel active:bg-panel-active focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas focus-visible:glow-sm disabled:cursor-not-allowed disabled:opacity-50',
    content:
      'z-(--sb-z-popover) grid max-h-(--reka-popover-content-available-height) w-72 max-w-[calc(100vw-2rem)] gap-4 overflow-y-auto rounded-md border border-line bg-panel px-4 py-3 font-sans text-sm text-fg shadow-overlay outline-none data-[state=open]:animate-zoom-in data-[state=closed]:animate-zoom-out motion-reduce:animate-none motion-reduce:transition-none',
    header: 'flex items-center justify-between gap-3',
    title: 'font-display text-base font-semibold',
    close:
      'flex size-8 items-center justify-center rounded-sm text-fg-subtle outline-none hover:bg-panel-hover hover:text-fg active:bg-panel-active focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas focus-visible:glow-sm',
    label: 'grid gap-1 text-xs text-fg-muted',
  },
})
