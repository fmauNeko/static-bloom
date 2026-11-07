import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils/tv'

/**
 * Segmented flavor control: a `ToggleGroupRoot` track holding icon (+ optional label)
 * `ToggleGroupItem` buttons. Pressed state comes from Reka's `data-state="on"`.
 */
export const flavorSelect = tv({
  slots: {
    root: [
      'inline-flex items-center gap-0.5 rounded-lg border border-line-strong bg-canvas-subtle p-0.5',
      'font-sans',
    ],
    item: [
      'inline-flex shrink-0 items-center justify-center gap-1.5 rounded-md font-medium text-fg-muted',
      'transition-[color,background-color,box-shadow] duration-150 ease-standard motion-reduce:transition-none',
      'hover:bg-panel-hover hover:text-fg',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas-subtle',
      'data-[state=on]:bg-primary/15 data-[state=on]:text-primary data-[state=on]:glow-sm',
      'daybreak:data-[state=on]:bg-canvas',
      'disabled:pointer-events-none disabled:text-fg-disabled',
    ],
    icon: 'shrink-0',
    label: 'whitespace-nowrap',
  },
  variants: {
    size: {
      sm: { item: 'h-8 min-w-8 px-2 text-xs', icon: 'size-3.5' },
      md: { item: 'h-10 min-w-10 px-2.5 text-sm', icon: 'size-4' },
    },
  },
  defaultVariants: { size: 'md' },
})

export type FlavorSelectVariants = VariantProps<typeof flavorSelect>
