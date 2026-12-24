import { tv } from '../utils'
import { motif } from './motif'

/*
 * JS-positioned tooltip box (`.sb-tooltip` in packages/css): `bg-panel-active text-fg rounded-sm
 * text-xs` with a `line-strong` border and an arrow that continues that border. Top of the overlay
 * stack (`--sb-z-tooltip`). Instant re-opens (moving between triggers) skip the zoom.
 */
export const tooltip = tv({
  slots: {
    content: [
      motif.tooltip,
      'z-(--sb-z-tooltip) w-max max-w-72 px-2 py-1',
      'font-sans text-xs leading-(--sb-leading-snug) font-medium text-fg select-none',
      'origin-(--reka-popper-transform-origin)',
      'data-[state=delayed-open]:animate-zoom-in data-[state=instant-open]:animate-fade-in data-[state=closed]:animate-fade-out',
      'motion-reduce:animate-none motion-reduce:transition-none',
    ],
    arrow: '-translate-y-px fill-panel-active stroke-line-strong',
  },
})
