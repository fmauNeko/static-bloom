import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils'

export const selectionInput = tv({
  base: 'box-border w-full min-w-0 rounded-md border border-line-strong bg-canvas-subtle font-sans font-normal text-fg caret-primary placeholder:text-fg-subtle hover:border-line-bright focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas focus-visible:glow-sm disabled:cursor-not-allowed disabled:border-line disabled:bg-canvas-sunken disabled:text-fg-disabled data-disabled:cursor-not-allowed data-disabled:border-line data-disabled:bg-canvas-sunken data-disabled:text-fg-disabled aria-invalid:border-danger aria-invalid:focus-visible:ring-danger motion-reduce:transition-none',
  variants: {
    size: { sm: 'h-8 px-2.5 text-xs', md: 'h-10 px-3 text-sm', lg: 'h-12 px-4 text-base' },
    invalid: { true: 'border-danger focus-visible:ring-danger focus-visible:glow-danger' },
  },
  defaultVariants: { size: 'md' },
})

export const select = tv({
  slots: {
    trigger:
      'flex items-center justify-between gap-2 text-start data-placeholder:text-fg-subtle [&>span]:min-w-0 [&>span]:truncate',
    value: 'min-w-0 truncate',
    content:
      'z-(--sb-z-popover) min-w-48 max-w-[calc(100vw-2rem)] overflow-hidden rounded-md border border-line bg-panel font-sans text-sm text-fg shadow-overlay outline-none data-[state=open]:animate-zoom-in data-[state=closed]:animate-zoom-out motion-reduce:animate-none motion-reduce:transition-none',
    viewport:
      'max-h-72 p-1 [scrollbar-width:thin] [scrollbar-color:var(--sb-line-strong)_transparent]',
    item: 'relative flex min-h-9 cursor-pointer select-none items-center gap-2 rounded-sm py-1 ps-3 pe-9 text-sm text-fg-muted outline-none before:absolute before:inset-y-1 before:start-0 before:w-0.5 before:rounded-full before:bg-primary before:opacity-0 data-highlighted:bg-primary/14 data-highlighted:text-fg data-highlighted:before:opacity-100 active:bg-primary/22 data-disabled:pointer-events-none data-disabled:cursor-not-allowed data-disabled:text-fg-disabled motion-reduce:transition-none',
    indicator:
      'absolute end-3 inline-flex size-4 items-center justify-center text-primary [&>svg]:size-4',
    group: 'flex flex-col',
    label:
      'select-none px-3 pt-2 pb-1 font-mono text-(length:--sb-text-2xs) font-medium tracking-(--sb-tracking-widest) text-fg-subtle uppercase',
    separator: 'my-1 h-px bg-line',
    scrollButton:
      'flex h-6 cursor-default items-center justify-center bg-panel text-fg-subtle [&>svg]:size-4',
    icon: 'size-4 shrink-0 text-fg-subtle',
  },
})
export type SelectVariants = VariantProps<typeof selectionInput>
