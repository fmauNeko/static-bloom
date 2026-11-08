import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils'
import { input } from './input'
export const pinInput = tv({ base: 'flex flex-wrap items-center gap-2' })
export const pinInputInput = tv({
  extend: input,
  base: 'w-10 px-0 text-center tabular-nums',
  variants: { size: { sm: 'w-8', md: 'w-10', lg: 'w-12' } },
})
export type PinInputVariants = VariantProps<typeof pinInputInput>
