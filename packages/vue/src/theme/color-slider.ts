import { tv } from '../utils'

export const colorSlider = tv({
  slots: {
    root: 'relative flex h-11 w-full touch-none select-none items-center data-[orientation=vertical]:h-48 data-[orientation=vertical]:w-11 data-[orientation=vertical]:flex-col data-disabled:cursor-not-allowed data-disabled:opacity-50',
    track:
      'relative block h-1.5 w-full grow rounded-full border border-line bg-panel-active data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5',
    thumb:
      'relative block size-6 rounded-full border-2 border-fg bg-canvas shadow-sm outline-none before:absolute before:-inset-2 before:rounded-full hover:glow-sm active:glow-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas focus-visible:glow-sm data-disabled:pointer-events-none',
  },
})
