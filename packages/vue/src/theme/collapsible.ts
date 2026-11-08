import { tv } from '../utils'
export const collapsible = tv({
  slots: {
    root: 'text-fg',
    trigger:
      'inline-flex min-h-10 items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-fg-muted transition-colors hover:bg-panel-hover hover:text-fg active:bg-panel-active disabled:cursor-not-allowed disabled:text-fg-disabled focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas motion-reduce:transition-none',
    content:
      'overflow-hidden text-sm text-fg-muted data-[state=open]:animate-collapsible-down data-[state=closed]:animate-collapsible-up motion-reduce:animate-none motion-reduce:transition-none',
  },
})
