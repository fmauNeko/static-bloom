import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils'
export const form = tv({
  base: 'grid min-w-0 gap-6',
  variants: {
    layout: {
      stacked: 'grid-cols-1',
      inline: 'flex flex-wrap items-end',
      columns: 'grid-cols-1 sm:grid-cols-2',
    },
  },
  defaultVariants: { layout: 'stacked' },
})
export type FormVariants = VariantProps<typeof form>
