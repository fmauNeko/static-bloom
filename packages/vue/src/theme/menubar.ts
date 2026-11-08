import { tv } from '../utils'

/** Horizontal bar of menu triggers (`.sb-menubar`); menus themselves use the shared `menu` recipe. */
export const menubar = tv({
  slots: {
    root: 'flex items-center gap-1 rounded-md border border-line bg-canvas-subtle p-1 font-sans',
    trigger: [
      'inline-flex min-h-8 cursor-pointer items-center gap-2 rounded-sm px-3 text-sm font-medium text-fg-muted outline-none select-none',
      'transition-colors duration-75 ease-standard motion-reduce:transition-none',
      'hover:bg-panel-hover hover:text-fg',
      'data-highlighted:bg-primary/14 data-highlighted:text-fg data-[state=open]:bg-primary/14 data-[state=open]:text-fg',
      'focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas-subtle',
      'data-disabled:pointer-events-none data-disabled:text-fg-disabled',
    ],
  },
})
