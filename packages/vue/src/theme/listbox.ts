import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils'
import { select, selectionInput } from './select'

export const listbox = tv({
  extend: select,
  slots: {
    root: 'min-w-0 space-y-2',
    content:
      'max-h-72 overflow-auto rounded-md border border-line bg-panel p-1 text-fg outline-none focus-visible:ring-2 focus-visible:ring-ring [scrollbar-width:thin] [scrollbar-color:var(--sb-line-strong)_transparent]',
  },
})
export const listboxFilter = tv({ extend: selectionInput })
export type ListboxVariants = VariantProps<typeof listboxFilter>
