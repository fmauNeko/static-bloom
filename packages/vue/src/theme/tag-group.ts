import { tv } from '../utils'
export const tagGroup = tv({
  slots: {
    root: 'flex min-w-0 flex-wrap gap-2',
    item: 'inline-flex min-h-8 max-w-full cursor-pointer items-center gap-1 rounded-md border border-line-strong bg-panel px-2 text-sm text-fg hover:bg-panel-hover data-[state=checked]:bg-primary/20 data-[state=checked]:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas data-disabled:cursor-not-allowed data-disabled:opacity-50',
    text: 'truncate',
    delete:
      'inline-flex size-6 items-center justify-center rounded-sm text-fg-muted hover:bg-danger/15 hover:text-danger focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed [&_svg]:size-3.5',
  },
})
