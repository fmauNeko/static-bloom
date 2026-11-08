import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils'
export const tagsInput = tv({
  slots: {
    root: 'flex min-h-10 min-w-0 flex-wrap items-center gap-1.5 rounded-md border border-line-strong bg-canvas-subtle p-1.5 text-sm text-fg hover:border-line-bright data-focused:border-primary data-focused:ring-2 data-focused:ring-ring data-focused:ring-offset-2 data-focused:ring-offset-canvas data-focused:glow-sm data-invalid:border-danger data-disabled:opacity-50',
    item: 'inline-flex min-h-6 max-w-full items-center gap-1 rounded-sm bg-panel-active ps-2 text-sm text-fg data-[state=active]:bg-primary/20 data-[state=active]:text-primary data-disabled:opacity-50',
    text: 'truncate',
    delete:
      'inline-flex size-6 shrink-0 items-center justify-center rounded-sm text-fg-muted hover:bg-danger/15 hover:text-danger focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-disabled:cursor-not-allowed [&_svg]:size-3.5',
    input:
      'h-7 min-w-16 flex-1 bg-transparent px-1 text-fg caret-primary outline-none placeholder:text-fg-subtle disabled:cursor-not-allowed',
    clear:
      'inline-flex size-7 shrink-0 items-center justify-center rounded-sm text-fg-muted hover:bg-panel-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-disabled:cursor-not-allowed [&_svg]:size-4',
  },
  variants: {
    size: {
      sm: { root: 'min-h-8 text-xs', input: 'h-5' },
      md: { root: 'min-h-10' },
      lg: { root: 'min-h-12 text-base' },
    },
  },
  defaultVariants: { size: 'md' },
})
export type TagsInputVariants = VariantProps<typeof tagsInput>
