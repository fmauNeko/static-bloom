import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils'

export const separator = tv({
  slots: {
    root: 'shrink-0 border-0',
    label:
      'shrink-0 font-mono text-(length:--sb-text-2xs) font-medium uppercase leading-none tracking-widest text-fg-subtle',
    line: 'flex-1 bg-line',
  },
  variants: {
    orientation: {
      horizontal: { root: 'my-4 w-full', line: 'h-px' },
      vertical: { root: 'mx-3 min-h-4 self-stretch', line: 'w-px' },
    },
    labelled: { true: { root: 'flex items-center gap-3' }, false: { root: 'bg-line' } },
    neon: { true: {}, false: {} },
  },
  compoundVariants: [
    { labelled: false, orientation: 'horizontal', class: { root: 'h-px' } },
    { labelled: false, orientation: 'vertical', class: { root: 'w-px' } },
    { neon: true, labelled: false, class: { root: 'bg-bloom glow-sm' } },
    { neon: true, labelled: true, class: { line: 'bg-bloom', label: 'text-primary text-glow' } },
  ],
  defaultVariants: { orientation: 'horizontal', labelled: false, neon: false },
})

export type SeparatorVariants = VariantProps<typeof separator>
