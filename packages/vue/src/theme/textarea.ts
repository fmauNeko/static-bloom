import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils'
import { input } from './input'
export const textarea = tv({
  extend: input,
  base: 'h-auto resize-y py-2.5 leading-normal',
  variants: {
    size: { sm: 'min-h-20', md: 'min-h-25', lg: 'min-h-30' },
    autoResize: { true: 'resize-none overflow-hidden' },
  },
})
export type TextareaVariants = VariantProps<typeof textarea>
