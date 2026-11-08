import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils'
import { input } from './input'
export const editable = tv({
  slots: {
    root: 'flex min-w-0 flex-wrap items-center gap-2',
    area: 'min-w-0 flex-1',
    preview:
      'block min-h-10 cursor-text rounded-md px-3 py-2 text-sm text-fg hover:bg-panel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
    trigger:
      'inline-flex min-h-8 items-center justify-center rounded-md px-3 text-sm font-medium text-fg-muted hover:bg-panel-hover active:bg-panel-active focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50',
  },
})
export const editableInput = tv({ extend: input })
export type EditableVariants = VariantProps<typeof editableInput>
