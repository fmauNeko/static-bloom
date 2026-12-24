import { tv } from '../utils'
export const stepper = tv({
  slots: {
    root: 'flex min-w-0 gap-4 text-fg data-[orientation=vertical]:flex-col',
    item: 'group/step relative flex min-w-0 flex-1 flex-col gap-2 data-[orientation=vertical]:flex-none data-[orientation=vertical]:pb-6',
    trigger:
      'flex min-h-10 items-center gap-3 rounded-md text-start text-fg-muted data-[state=active]:text-(color:--_i) data-[state=completed]:text-success disabled:cursor-not-allowed disabled:text-fg-disabled focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas',
    step: 'group-data-[state=completed]/step:hidden',
    done: 'hidden size-4 group-data-[state=completed]/step:block',
    doneLabel: 'sr-only hidden group-data-[state=completed]/step:inline',
    indicator:
      'inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-line-strong bg-canvas-subtle font-mono text-sm group-data-[state=active]/step:border-(color:--_i) group-data-[state=active]/step:bg-(color:--_i)/14 group-data-[state=active]/step:text-(color:--_i) group-data-[state=active]/step:glow-sm group-data-[state=completed]/step:border-success/50 group-data-[state=completed]/step:bg-success/15 group-data-[state=completed]/step:text-success',
    title: 'font-display text-base font-semibold text-fg',
    description: 'text-sm text-fg-muted',
    separator:
      'h-px w-full bg-line data-[state=completed]:bg-success/50 data-[orientation=vertical]:absolute data-[orientation=vertical]:start-4 data-[orientation=vertical]:top-11 data-[orientation=vertical]:h-[calc(100%-2.75rem)] data-[orientation=vertical]:w-px',
  },
})
