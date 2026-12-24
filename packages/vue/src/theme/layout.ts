import { tv } from '../utils'

/** Variant classes for Layout rendering. */
export const arrangement = tv({
  variants: {
    layout: {
      container: 'mx-auto w-full max-w-6xl px-4 sm:px-6',
      stack: 'flex min-w-0 flex-col gap-4',
      cluster: 'flex min-w-0 flex-wrap items-center gap-3',
      grid: 'grid min-w-0 grid-cols-[repeat(auto-fit,minmax(min(100%,16rem),1fr))] gap-4',
    },
  },
  defaultVariants: { layout: 'stack' },
})
