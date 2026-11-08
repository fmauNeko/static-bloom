import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils'
export const accordion = tv({
  slots: {
    root: 'group/accordion flex flex-col border-t border-line text-fg data-[variant=boxed]:gap-2 data-[variant=boxed]:border-t-0 data-[variant=ghost]:border-t-0',
    item: 'border-b border-line group-data-[variant=boxed]/accordion:rounded-lg group-data-[variant=boxed]/accordion:border group-data-[variant=boxed]/accordion:bg-panel group-data-[variant=ghost]/accordion:border-b-0',
    trigger:
      'group/trigger flex min-h-11 w-full items-center gap-3 rounded-md px-1 py-3 text-start font-display text-base font-semibold tracking-tight text-fg-muted transition-colors hover:bg-panel-hover/50 hover:text-fg active:bg-panel-active data-[state=open]:text-fg disabled:cursor-not-allowed disabled:text-fg-disabled group-data-[variant=boxed]/accordion:px-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas focus-visible:glow-sm motion-reduce:transition-none',
    chevron:
      'ms-auto size-4 shrink-0 text-fg-faint transition-transform duration-200 group-data-[state=open]/trigger:rotate-180 group-data-[state=open]/trigger:text-primary motion-reduce:transition-none',
    content:
      'overflow-hidden text-sm leading-normal text-fg-muted data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up motion-reduce:animate-none motion-reduce:transition-none',
    body: 'px-1 pb-3 group-data-[variant=boxed]/accordion:px-4',
  },
  variants: { variant: { default: {}, boxed: {}, ghost: {} } },
  defaultVariants: { variant: 'default' },
})
export type AccordionVariants = VariantProps<typeof accordion>
