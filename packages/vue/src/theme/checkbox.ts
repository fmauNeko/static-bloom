import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils'
export const checkbox = tv({
  base: 'relative inline-grid shrink-0 cursor-pointer place-content-center rounded-sm border border-line-bright bg-canvas-subtle outline-none after:absolute after:start-1/2 after:top-1/2 after:min-h-6 after:min-w-6 after:-translate-x-1/2 after:-translate-y-1/2 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas focus-visible:glow-sm data-disabled:cursor-not-allowed data-disabled:opacity-50 data-disabled:shadow-none aria-invalid:border-danger motion-reduce:transition-none [&_svg]:size-3.5',
  variants: {
    size: { sm: 'size-4', md: 'size-4.5', lg: 'size-5.5' },
    intent: {
      primary:
        'text-on-primary hover:border-primary data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary data-[state=checked]:glow-sm glow-primary',
      secondary:
        'text-on-secondary hover:border-secondary data-[state=checked]:border-secondary data-[state=checked]:bg-secondary data-[state=indeterminate]:border-secondary data-[state=indeterminate]:bg-secondary data-[state=checked]:glow-sm glow-secondary',
      success:
        'text-on-success hover:border-success data-[state=checked]:border-success data-[state=checked]:bg-success data-[state=indeterminate]:border-success data-[state=indeterminate]:bg-success data-[state=checked]:glow-sm glow-success',
      danger:
        'text-on-danger hover:border-danger data-[state=checked]:border-danger data-[state=checked]:bg-danger data-[state=indeterminate]:border-danger data-[state=indeterminate]:bg-danger data-[state=checked]:glow-sm glow-danger',
    },
  },
  defaultVariants: { size: 'md', intent: 'primary' },
})
export const checkboxGroup = tv({
  base: 'flex flex-col gap-3',
  variants: { orientation: { horizontal: 'flex-row flex-wrap', vertical: 'flex-col' } },
})
export type CheckboxVariants = VariantProps<typeof checkbox>
