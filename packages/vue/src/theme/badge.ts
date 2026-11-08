import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils'
import { accentVars, toneVars } from './actions-shared'

export const badge = tv({
  base: 'box-border inline-flex shrink-0 items-center whitespace-nowrap rounded-full border border-transparent align-middle font-mono font-medium leading-none tracking-wide no-underline [--sb-glow-color:var(--_i)] [&>svg]:size-[0.875em] [&>svg]:shrink-0',
  variants: {
    variant: {
      soft: 'border-[color:color-mix(in_oklab,var(--_i)_24%,transparent)] bg-[color:color-mix(in_oklab,var(--_i)_16%,transparent)] text-[color:color-mix(in_oklab,var(--_i)_var(--sb-soft-ink,100%),var(--sb-fg))]',
      solid: 'bg-(color:--_i) font-semibold text-(color:--_on)',
      outline:
        'border-[color:color-mix(in_oklab,var(--_i)_60%,transparent)] bg-transparent text-(color:--_i)',
    },
    intent: toneVars,
    accent: accentVars,
    size: {
      sm: 'h-[1.125rem] gap-1 px-1.5 text-(length:--sb-text-2xs)',
      md: 'h-[1.375rem] gap-[0.3125rem] px-2 text-xs',
      lg: 'h-7 gap-1.5 px-3 text-sm',
    },
    dot: {
      true: 'before:size-1.5 before:shrink-0 before:rounded-full before:bg-current before:content-[""]',
      false: '',
    },
  },
  compoundVariants: [
    {
      dot: true,
      variant: ['soft', 'outline'],
      class:
        'before:shadow-[0_0_6px_color-mix(in_oklab,currentColor_calc(80%*var(--sb-glow-strength)),transparent)]',
    },
  ],
  defaultVariants: { variant: 'soft', intent: 'primary', size: 'md', dot: false },
})

export type BadgeVariants = VariantProps<typeof badge>
