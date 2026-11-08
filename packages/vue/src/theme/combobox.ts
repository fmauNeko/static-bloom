import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils'
import { select, selectionInput } from './select'

export const comboboxInput = tv({ extend: selectionInput, base: 'pe-18' })
export const combobox = tv({
  extend: select,
  slots: {
    root: 'min-w-0',
    anchor: 'relative flex w-full min-w-0 items-center',
    trigger:
      'absolute end-1 flex size-7 items-center justify-center rounded-sm text-fg-subtle hover:bg-panel-hover hover:text-fg active:bg-panel-active focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:text-fg-disabled data-disabled:pointer-events-none data-disabled:text-fg-disabled [&>svg]:size-4',
    cancel:
      'absolute end-9 flex size-7 items-center justify-center rounded-sm text-fg-subtle hover:bg-panel-hover hover:text-fg active:bg-panel-active focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:text-fg-disabled data-disabled:pointer-events-none data-disabled:text-fg-disabled [&>svg]:size-4',
    content:
      'min-w-(--reka-combobox-trigger-width) max-h-(--reka-combobox-content-available-height)',
    empty: 'px-3 py-6 text-center text-sm text-fg-subtle',
    arrow: 'fill-panel',
  },
})
export type ComboboxVariants = VariantProps<typeof comboboxInput>
