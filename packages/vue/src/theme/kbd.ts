import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils'

export const kbd = tv({
  base: 'box-border inline-flex select-none items-center justify-center whitespace-nowrap rounded-sm border border-b-2 border-line-strong bg-panel px-[0.3em] align-middle font-mono font-medium leading-none tracking-wide text-fg transition-[color,border-color,box-shadow,transform] duration-150 ease-standard motion-reduce:transition-none',
  variants: {
    size: {
      sm: 'h-5 min-w-5 text-(length:--sb-text-2xs)',
      md: 'h-6 min-w-6 text-xs',
      lg: 'h-8 min-w-8 text-sm',
    },
    highlight: {
      true: 'border-[color:color-mix(in_oklab,var(--sb-primary)_55%,var(--sb-line-strong))] text-primary glow-sm',
      false: '',
    },
  },
  defaultVariants: { size: 'md', highlight: false },
})

export const keyHint = tv({
  slots: {
    root: 'inline-flex items-center gap-2 whitespace-nowrap font-display text-sm font-semibold uppercase tracking-wide text-fg-muted',
    keys: 'inline-flex items-center gap-1',
    plus: 'text-xs text-fg-subtle',
  },
  variants: {
    disabled: { true: { root: 'text-fg-disabled' }, false: {} },
  },
  defaultVariants: { disabled: false },
})

export type KbdVariants = VariantProps<typeof kbd>
export type KeyHintVariants = VariantProps<typeof keyHint>
