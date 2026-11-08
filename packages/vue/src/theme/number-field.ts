import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils'
import { input } from './input'
export const numberField = tv({
  base: 'flex min-w-0 items-stretch [&>:first-child]:rounded-s-md [&>:last-child]:rounded-e-md [&>:not(:first-child)]:-ms-px',
})
export const numberFieldInput = tv({ extend: input, base: 'rounded-none text-center tabular-nums' })
export const numberFieldButton = tv({
  base: 'inline-flex min-w-8 shrink-0 items-center justify-center border border-line-strong bg-panel px-2 text-fg-muted hover:bg-panel-hover active:bg-panel-active focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:text-fg-disabled motion-reduce:transition-none [&_svg]:size-4',
})
export type NumberFieldVariants = VariantProps<typeof numberFieldInput>
