import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils'

export const skeleton = tv({
  base: 'pointer-events-none relative block select-none overflow-hidden rounded-md bg-panel-hover text-transparent',
  variants: {
    shape: {
      block: 'min-h-4 w-full',
      text: 'h-[1em] w-full rounded-sm',
      circle: 'size-10 shrink-0 rounded-full',
      rect: 'aspect-video w-full rounded-lg',
    },
    animated: {
      true: 'bg-[linear-gradient(90deg,transparent_0%,color-mix(in_oklab,var(--sb-fg)_8%,transparent)_50%,transparent_100%)] bg-[length:200%_100%] animate-shimmer',
      false: '',
    },
  },
  defaultVariants: { shape: 'block', animated: true },
})

export type SkeletonVariants = VariantProps<typeof skeleton>
