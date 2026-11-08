import { tv } from '../utils'

export const colorSwatchPicker = tv({
  slots: {
    root: 'grid grid-cols-[repeat(auto-fill,minmax(2.75rem,1fr))] gap-2 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas data-disabled:opacity-50',
    item: 'relative flex size-11 cursor-pointer items-center justify-center rounded-md border border-transparent outline-none hover:bg-panel-hover active:bg-panel-active data-[state=checked]:bg-primary/15 data-highlighted:bg-panel-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas focus-visible:glow-sm data-disabled:pointer-events-none data-disabled:opacity-50',
    check:
      'absolute right-0 bottom-0 flex size-5 items-center justify-center rounded-full bg-canvas text-fg shadow-sm',
  },
})
