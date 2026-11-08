import { tv } from '../utils'
export const splitter = tv({
  slots: {
    group: 'flex size-full min-h-0 min-w-0 data-[orientation=vertical]:flex-col',
    panel: 'min-h-0 min-w-0 text-sm text-fg',
    handle:
      'group/handle relative flex w-3 shrink-0 after:pointer-events-none after:absolute after:inset-y-0 after:start-1/2 after:w-px after:bg-line-strong data-[orientation=vertical]:after:inset-x-0 data-[orientation=vertical]:after:inset-y-auto data-[orientation=vertical]:after:top-1/2 data-[orientation=vertical]:after:h-px data-[orientation=vertical]:after:w-auto items-center justify-center bg-canvas-subtle text-fg-faint transition-colors hover:bg-primary/14 hover:text-primary data-[state=drag]:bg-primary/20 data-[state=drag]:text-primary data-[orientation=vertical]:h-3 data-[orientation=vertical]:w-full data-disabled:pointer-events-none data-disabled:text-fg-disabled focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas motion-reduce:transition-none',
    grip: 'relative z-10 size-3 rounded-xs bg-canvas-subtle group-data-[orientation=vertical]/handle:rotate-90',
  },
})
