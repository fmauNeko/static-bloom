import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils'

export const table = tv({
  slots: {
    wrapper: 'relative w-full overflow-x-auto',
    root: 'w-full border-collapse border-spacing-0 text-start font-sans text-sm leading-snug text-fg [--_px:0.75rem] [--_py:0.625rem]',
    header: '[&_th]:border-b-line-strong',
    body: '[&_tr[data-selected][data-selected]>*]:bg-primary/12',
    footer: '[&_td]:border-b-0 [&_td]:border-t [&_td]:border-t-line-strong [&_td]:text-fg-muted',
    row: 'transition-colors duration-150 motion-reduce:transition-none data-[selected]:bg-primary/12 data-[selected]:[&>*:first-child]:shadow-[inset_2px_0_0_var(--sb-primary)]',
    head: 'whitespace-nowrap border-b border-line px-(--_px) py-(--_py) text-start font-mono text-xs font-medium uppercase tracking-widest text-fg-subtle aria-[sort]:text-fg-muted aria-[sort=ascending]:text-primary aria-[sort=descending]:text-primary',
    cell: 'border-b border-line px-(--_px) py-(--_py) align-middle',
    caption: 'py-2 text-start text-sm text-fg-muted caption-bottom',
  },
  variants: {
    striped: { true: { body: '[&_tr:nth-child(even)>*]:bg-panel/55' }, false: {} },
    hover: { true: { body: '[&_tr:hover>*]:bg-panel-hover/70' }, false: {} },
    compact: { true: { root: '[--_px:0.5rem] [--_py:0.25rem] text-xs' }, false: {} },
  },
  defaultVariants: { striped: false, hover: false, compact: false },
})

export type TableVariants = VariantProps<typeof table>

