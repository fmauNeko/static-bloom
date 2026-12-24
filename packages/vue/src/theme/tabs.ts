import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils'

export const tabs = tv({
  slots: {
    root: 'group/tabs flex min-w-0 flex-col gap-4 text-fg data-[orientation=vertical]:flex-row data-[orientation=vertical]:items-start',
    list: 'relative flex flex-wrap items-stretch gap-1 border-b border-line group-data-[orientation=vertical]/tabs:flex-col group-data-[orientation=vertical]/tabs:border-b-0 group-data-[orientation=vertical]/tabs:border-e group-data-[variant=pill]/tabs:self-start group-data-[variant=pill]/tabs:rounded-lg group-data-[variant=pill]/tabs:border group-data-[variant=pill]/tabs:bg-canvas-subtle group-data-[variant=pill]/tabs:p-1 group-data-[stretch=true]/tabs:self-stretch',
    trigger:
      'relative inline-flex min-h-10 items-center justify-center gap-2 rounded-t-md px-3 py-2 font-display text-sm font-semibold uppercase leading-tight tracking-wide text-fg-muted transition-colors hover:bg-panel-hover/60 hover:text-fg active:bg-panel-active data-[state=active]:text-fg disabled:cursor-not-allowed disabled:text-fg-disabled focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas focus-visible:glow-sm motion-reduce:transition-none group-data-[size=sm]/tabs:min-h-8 group-data-[size=sm]/tabs:px-2 group-data-[size=sm]/tabs:py-1 group-data-[size=sm]/tabs:text-xs group-data-[size=lg]/tabs:min-h-12 group-data-[size=lg]/tabs:px-4 group-data-[size=lg]/tabs:text-base group-data-[stretch=true]/tabs:flex-1 group-data-[orientation=vertical]/tabs:justify-start group-data-[orientation=vertical]/tabs:rounded-s-md group-data-[variant=pill]/tabs:rounded-md group-data-[variant=pill]/tabs:data-[state=active]:bg-panel group-data-[variant=pill]/tabs:data-[state=active]:shadow-sm group-data-[variant=pill]/tabs:data-[state=active]:ring-1 group-data-[variant=pill]/tabs:data-[state=active]:ring-line-strong',
    content:
      'min-w-0 flex-1 rounded-sm text-sm leading-normal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas',
    indicator:
      'pointer-events-none absolute bottom-0 start-0 h-0.5 w-[var(--reka-tabs-indicator-size)] translate-x-[var(--reka-tabs-indicator-position)] rounded-full bg-(color:--_i) glow-sm [--sb-glow-color:var(--_i)] transition-[width,height,transform] duration-200 ease-out group-data-[orientation=vertical]/tabs:bottom-auto group-data-[orientation=vertical]/tabs:start-auto group-data-[orientation=vertical]/tabs:end-0 group-data-[orientation=vertical]/tabs:top-0 group-data-[orientation=vertical]/tabs:h-[var(--reka-tabs-indicator-size)] group-data-[orientation=vertical]/tabs:w-0.5 group-data-[orientation=vertical]/tabs:translate-x-0 group-data-[orientation=vertical]/tabs:translate-y-[var(--reka-tabs-indicator-position)] group-data-[variant=pill]/tabs:hidden motion-reduce:transition-none motion-reduce:animate-none rtl:-translate-x-[var(--reka-tabs-indicator-position)]',
  },
  variants: {
    variant: { underline: {}, pill: {} },
    size: { sm: {}, md: {}, lg: {} },
    stretch: { true: {}, false: {} },
  },
  defaultVariants: { variant: 'underline', size: 'md', stretch: false },
})
export type TabsVariants = VariantProps<typeof tabs>
