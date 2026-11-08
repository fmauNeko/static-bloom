import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils'
import { floatingArrow, floatingSurface } from './popover'

/** Hover card = a 18rem popover panel previewing the hovered object (inventory items, players). */
export const hoverCard = tv({
  slots: {
    content: [floatingSurface, 'w-72 max-w-[calc(100vw-2rem)] p-4'],
    arrow: floatingArrow,
  },
  variants: {
    variant: {
      solid: {},
      glass: { content: 'glass', arrow: 'fill-glass' },
    },
  },
  defaultVariants: { variant: 'solid' },
})

export type HoverCardVariants = VariantProps<typeof hoverCard>
