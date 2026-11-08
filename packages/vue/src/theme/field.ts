import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils'
export const field = tv({
  slots: {
    root: 'flex min-w-0 flex-col gap-1.5',
    description:
      'text-xs leading-snug text-fg-muted data-invalid:hidden data-disabled:text-fg-disabled',
    error: 'text-xs font-medium leading-snug text-danger data-[state=closed]:hidden',
  },
  variants: {
    orientation: {
      horizontal: { root: 'flex-row items-center gap-3' },
      vertical: { root: 'flex-col' },
    },
  },
  defaultVariants: { orientation: 'vertical' },
})
export type FieldVariants = VariantProps<typeof field>
