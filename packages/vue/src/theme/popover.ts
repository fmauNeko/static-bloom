import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils'
import { motif } from './motif'

/*
 * Floating panel from packages/css/src/components/popover.css: `bg-panel border-line rounded-md
 * shadow-overlay`, 16rem minimum width, zooms from the Reka transform origin. Popovers sit on the
 * `--sb-z-popover` layer so they stay above an open dialog. The glass variant is for HUD overlays
 * drawn over game imagery. Hover cards reuse `floatingSurface`.
 */
export const floatingSurface = [
  motif.floating,
  'z-(--sb-z-popover) font-sans text-sm leading-normal text-fg outline-none',
  'origin-(--reka-popper-transform-origin)',
  'focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas',
  'data-[state=open]:animate-zoom-in data-[state=closed]:animate-zoom-out motion-reduce:animate-none motion-reduce:transition-none',
].join(' ')

export const popover = tv({
  slots: {
    content: [
      floatingSurface,
      'relative w-max min-w-64 max-w-[min(24rem,calc(100vw-2rem))] px-4 py-3',
    ],
    arrow: motif.floatingArrow,
    close: [
      'absolute end-2 top-2 inline-flex size-7 items-center justify-center rounded-sm text-fg-subtle transition-colors duration-150 ease-standard',
      'hover:bg-panel-hover hover:text-fg [&_svg]:size-3.5',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-panel focus-visible:glow-sm',
      'motion-reduce:transition-none',
    ],
  },
  variants: {
    size: {
      sm: { content: 'min-w-48 px-3 py-2 text-xs' },
      md: {},
      lg: { content: 'min-w-88 max-w-[min(32rem,calc(100vw-2rem))]' },
    },
    variant: {
      solid: {},
      glass: { content: motif.floatingGlass, arrow: 'fill-glass' },
    },
    showClose: {
      true: { content: 'pe-10' },
      false: {},
    },
  },
  defaultVariants: { size: 'md', variant: 'solid', showClose: false },
})

export type PopoverVariants = VariantProps<typeof popover>
