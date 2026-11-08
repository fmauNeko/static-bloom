import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils'
import { intentVars } from './actions-shared'

export const button = tv({
  base: 'relative box-border inline-flex shrink-0 select-none appearance-none items-center justify-center whitespace-nowrap border border-transparent align-middle font-sans font-semibold leading-none tracking-tight no-underline [--sb-glow-color:var(--_i)] [-webkit-tap-highlight-color:transparent] [&>svg]:size-[1.125em] [&>svg]:shrink-0 cursor-pointer transition-[background-color,border-color,color,box-shadow,transform] duration-150 ease-standard focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:glow-sm active:translate-y-px active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-disabled:shadow-none aria-busy:pointer-events-none aria-busy:cursor-progress motion-reduce:transition-none motion-reduce:active:translate-y-0',
  variants: {
    variant: {
      solid:
        'bg-(color:--_i) text-(color:--_on) hover:bg-[color:color-mix(in_oklab,var(--_i)_86%,var(--sb-fg))] hover:glow-sm',
      soft: 'bg-[color:color-mix(in_oklab,var(--_i)_16%,transparent)] text-[color:color-mix(in_oklab,var(--_i)_var(--sb-soft-ink,100%),var(--sb-fg))] hover:glow-sm',
      outline:
        'border-[color:color-mix(in_oklab,var(--_i)_60%,transparent)] bg-transparent text-(color:--_i) hover:border-(color:--_i) hover:bg-[color:color-mix(in_oklab,var(--_i)_16%,transparent)] hover:text-[color:color-mix(in_oklab,var(--_i)_var(--sb-soft-ink,100%),var(--sb-fg))] hover:glow-sm',
      ghost:
        'bg-transparent text-(color:--_i) hover:bg-panel-hover hover:text-[color:color-mix(in_oklab,var(--_i)_var(--sb-soft-ink,100%),var(--sb-fg))] active:bg-panel-active',
      link: 'rounded-xs bg-transparent text-(color:--_i) underline decoration-[color:color-mix(in_oklab,var(--_i)_40%,transparent)] underline-offset-[0.2em] hover:decoration-current hover:text-glow',
    },
    intent: intentVars,
    size: {
      xs: 'h-7 min-w-7 gap-1.5 rounded-sm px-2.5 text-xs',
      sm: 'h-8 min-w-8 gap-1.5 rounded-md px-3 text-sm',
      md: 'h-10 min-w-10 gap-2 rounded-md px-4 text-sm',
      lg: 'h-12 min-w-12 gap-2.5 rounded-lg px-5 text-base',
    },
    icon: { true: 'px-0 [&>svg]:size-[1.25em]', false: '' },
    block: { true: 'flex w-full', false: '' },
  },
  compoundVariants: [
    {
      variant: ['ghost'],
      intent: ['primary', 'neutral'],
      class:
        'text-fg hover:text-[color:color-mix(in_oklab,var(--_i)_var(--sb-soft-ink,100%),var(--sb-fg))]',
    },
    { variant: 'link', class: 'h-auto min-w-0 px-0 hover:bg-transparent hover:shadow-none' },
    { icon: true, size: 'xs', class: 'w-7' },
    { icon: true, size: 'sm', class: 'w-8' },
    { icon: true, size: 'md', class: 'w-10' },
    { icon: true, size: 'lg', class: 'w-12' },
  ],
  defaultVariants: { variant: 'solid', intent: 'primary', size: 'md', icon: false, block: false },
})

export const buttonSpinner = tv({
  base: 'pointer-events-none absolute inset-0 m-auto flex items-center justify-center',
})

export const buttonGroup = tv({
  base: 'inline-flex isolate items-stretch align-middle [&>*]:relative [&>*:hover]:z-10 [&>*:focus-visible]:z-10',
  variants: {
    orientation: {
      horizontal:
        '[&>*:not(:first-child)]:-ms-px [&>*:not(:first-child)]:rounded-s-none [&>*:not(:last-child)]:rounded-e-none',
      vertical:
        'flex-col [&>*:not(:first-child)]:-mt-px [&>*:not(:first-child)]:rounded-t-none [&>*:not(:last-child)]:rounded-b-none',
    },
  },
  defaultVariants: { orientation: 'horizontal' },
})

export type ButtonVariants = VariantProps<typeof button>
export type ButtonGroupVariants = VariantProps<typeof buttonGroup>
