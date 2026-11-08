import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils'
import { dateField } from './date-field'

export const datePicker = tv({
  extend: dateField,
  slots: {
    trigger:
      'ms-2 -me-1.5 inline-flex size-8 shrink-0 items-center justify-center rounded-sm text-fg-muted hover:bg-panel-hover active:bg-panel-active disabled:pointer-events-none disabled:text-fg-disabled focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:glow-sm',
    content:
      'z-(--sb-z-popover) w-max max-w-[calc(100vw-2rem)] overflow-auto rounded-md border border-line bg-panel p-4 text-fg shadow-overlay data-[state=open]:animate-zoom-in data-[state=closed]:animate-zoom-out motion-reduce:animate-none motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
    arrow: 'fill-panel stroke-line',
  },
})
export type DatePickerVariants = VariantProps<typeof datePicker>
