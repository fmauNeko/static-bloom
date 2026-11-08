import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils'

export const card = tv({
  slots: {
    root: 'relative flex min-w-0 flex-col overflow-clip rounded-lg border border-line bg-panel text-fg shadow-sm [--sb-glow-color:var(--sb-primary)]',
    header: 'flex flex-col gap-1 px-5 pt-5',
    title: 'm-0 font-display text-lg font-semibold leading-tight tracking-tight text-fg',
    description: 'm-0 text-sm leading-normal text-fg-muted',
    content: 'flex-1 p-5 text-sm leading-normal [[data-slot=card-header]+&]:pt-4',
    footer: 'flex items-center gap-2 px-5 pb-5',
  },
  variants: {
    variant: {
      default: {},
      flat: { root: 'bg-canvas-subtle shadow-none' },
      glass: { root: 'glass' },
      interactive: {
        root: 'cursor-pointer no-underline transition-[border-color,box-shadow,background-color,transform] duration-200 ease-standard hover:-translate-y-0.5 hover:border-[color:color-mix(in_oklab,var(--sb-primary)_50%,var(--sb-line))] hover:bg-panel-hover hover:[box-shadow:var(--sb-shadow-md),var(--sb-glow-sm)] active:translate-y-0 active:bg-panel-active focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:glow-sm motion-reduce:transition-none motion-reduce:hover:translate-y-0',
      },
    },
    selected: { true: { root: 'border-primary glow-sm' }, false: {} },
  },
  defaultVariants: { variant: 'default', selected: false },
})

export type CardVariants = VariantProps<typeof card>
