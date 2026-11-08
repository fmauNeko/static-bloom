import { tv } from '../utils'
export const scrollArea = tv({
  slots: {
    root: 'relative overflow-hidden',
    viewport:
      'size-full rounded-[inherit] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring',
    scrollbar:
      'flex touch-none select-none p-0.5 transition-colors data-[orientation=vertical]:h-full data-[orientation=vertical]:w-2.5 data-[orientation=horizontal]:h-2.5 data-[orientation=horizontal]:flex-col motion-reduce:transition-none',
    thumb:
      'relative flex-1 rounded-full bg-primary/45 transition-colors hover:bg-primary/70 data-[state=hidden]:opacity-0 motion-reduce:transition-none',
    corner: 'bg-canvas-subtle',
  },
})
