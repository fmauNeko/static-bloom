import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils'

export const avatar = tv({
  slots: {
    root: 'relative isolate inline-flex shrink-0 select-none items-center justify-center rounded-full bg-panel-active align-middle font-display font-semibold uppercase tracking-tight text-fg after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:border after:border-fg/12 after:content-[""]',
    image: 'absolute inset-0 z-[1] size-full rounded-[inherit] object-cover',
    fallback:
      'inline-flex size-full items-center justify-center rounded-[inherit] bg-[linear-gradient(135deg,color-mix(in_oklab,var(--sb-primary)_28%,var(--sb-panel-active)),color-mix(in_oklab,var(--sb-secondary)_28%,var(--sb-panel-active)))] leading-none [&>svg]:size-[55%] [&>svg]:text-fg-muted',
    status:
      'absolute bottom-0 right-0 z-[2] size-[30%] min-h-2 min-w-2 rounded-full border-2 border-canvas [--sb-glow-color:currentColor] glow-sm',
    group:
      'isolate inline-flex items-center [&>*]:shadow-[0_0_0_2px_var(--sb-canvas)] [&>*:not(:first-child)]:-ms-2.5 [&>*:hover]:z-[1]',
    count: 'bg-panel font-mono normal-case tracking-normal text-fg-muted',
  },
  variants: {
    size: {
      xs: { root: 'size-6 text-(length:--sb-text-2xs)' },
      sm: { root: 'size-8 text-xs' },
      md: { root: 'size-10 text-sm' },
      lg: { root: 'size-12 text-base' },
      xl: { root: 'size-16 text-xl' },
      '2xl': { root: 'size-20 text-2xl' },
    },
    square: { true: { root: 'rounded-md', status: '-bottom-0.5 -right-0.5' }, false: {} },
    statusTone: {
      online: { status: 'bg-success text-success' },
      away: { status: 'bg-warning text-warning' },
      busy: { status: 'bg-danger text-danger' },
      offline: { status: 'bg-fg-faint text-fg-faint shadow-none' },
    },
  },
  defaultVariants: { size: 'md', square: false },
})

export type AvatarVariants = VariantProps<typeof avatar>
