import { tv } from '../utils'

export const colorArea = tv({
  slots: {
    root: 'w-full min-w-0 data-disabled:cursor-not-allowed data-disabled:opacity-50',
    area: 'relative h-48 w-full touch-none rounded-md border border-line-strong',
    thumb:
      'block size-6 rounded-full border-2 border-fg bg-transparent shadow-md outline-none before:absolute before:-inset-2 before:rounded-full focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas focus-visible:glow-sm data-disabled:pointer-events-none',
  },
})
