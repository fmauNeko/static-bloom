import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils'
import { checkbox } from './checkbox'
export const radioGroup = tv({
  base: 'flex flex-col gap-3',
  variants: { orientation: { horizontal: 'flex-row flex-wrap gap-5', vertical: 'flex-col' } },
})
export const radioGroupItem = tv({ extend: checkbox, base: 'rounded-full' })
export type RadioGroupItemVariants = VariantProps<typeof radioGroupItem>
