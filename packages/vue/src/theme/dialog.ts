import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils'
import { motif } from './motif'

/*
 * Modal surfaces mirror packages/css/src/components/dialog.css: a blurred `--sb-backdrop` scrim, a
 * `bg-canvas-subtle` panel with a 1px gradient-bloom hairline, and header/body/footer parts whose
 * padding follows `--sb-dialog-px` / `--sb-dialog-py` (set per size on the panel). The strings below
 * are shared with the alert dialog, sheet and drawer recipes so every modal surface looks the same.
 */

/** Blurred scrim behind every modal surface. */
export const modalOverlay =
  'fixed inset-0 z-(--sb-z-overlay) bg-backdrop backdrop-blur-sm data-[state=open]:animate-fade-in data-[state=closed]:animate-fade-out motion-reduce:animate-none motion-reduce:transition-none'

/** Panel shared by dialog, alert dialog, sheet and drawer; each recipe adds placement + hairline edge. */
export const modalSurface = [
  'z-(--sb-z-modal) flex flex-col overflow-hidden border-line bg-canvas-subtle font-sans text-base leading-normal text-fg shadow-overlay',
  '[--sb-dialog-px:var(--sb-space-6)] [--sb-dialog-py:var(--sb-space-5)]',
  'after:pointer-events-none after:absolute after:z-10 after:bg-bloom after:glow-sm',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas',
  'motion-reduce:animate-none motion-reduce:transition-none',
].join(' ')

export const modalParts = {
  header: 'relative grid gap-1 border-b border-line px-(--sb-dialog-px) pt-(--sb-dialog-py) pb-4',
  title:
    'font-display text-xl leading-(--sb-leading-tight) font-semibold tracking-(--sb-tracking-tight) text-fg',
  description: 'text-sm text-fg-muted',
  body: 'min-h-0 flex-1 overflow-y-auto overscroll-contain px-(--sb-dialog-px) py-4 [scrollbar-color:var(--sb-line-strong)_transparent] [scrollbar-width:thin] first:pt-(--sb-dialog-py) last:pb-(--sb-dialog-py)',
  footer:
    'mt-auto flex flex-wrap items-center justify-end gap-2 border-t border-line bg-canvas-sunken/40 px-(--sb-dialog-px) pt-4 pb-(--sb-dialog-py)',
  close: [
    'absolute end-[calc(var(--sb-dialog-px)-var(--sb-space-2))] top-[calc(var(--sb-dialog-py)-var(--sb-space-1))] z-20',
    'inline-flex size-9 items-center justify-center rounded-md text-fg-subtle transition-colors duration-150 ease-standard',
    'hover:bg-panel-hover hover:text-fg [&_svg]:size-4.5',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas-subtle focus-visible:glow-sm',
    'motion-reduce:transition-none',
  ].join(' '),
} as const

/** Room kept free at the end of a header so its text never runs under the absolute close button. */
export const modalHeaderCloseGap = 'pe-[calc(var(--sb-dialog-px)+var(--sb-space-8))]'

export const dialog = tv({
  slots: {
    overlay: modalOverlay,
    content: [
      modalSurface,
      'fixed inset-0 m-auto h-fit max-h-[calc(100dvh-4rem)] w-[calc(100%-2rem)]',
      motif.modal,
      'after:inset-x-0 after:top-0 after:h-px',
      'data-[state=open]:animate-zoom-in data-[state=closed]:animate-zoom-out',
    ],
    header: [modalParts.header, modalHeaderCloseGap],
    title: modalParts.title,
    description: modalParts.description,
    body: modalParts.body,
    footer: modalParts.footer,
    close: modalParts.close,
  },
  variants: {
    size: {
      sm: {
        content: 'max-w-sm [--sb-dialog-px:var(--sb-space-5)] [--sb-dialog-py:var(--sb-space-4)]',
      },
      md: { content: 'max-w-lg' },
      lg: { content: 'max-w-3xl' },
      xl: { content: 'max-w-5xl' },
      full: { content: ['h-dvh max-h-none w-full max-w-none', motif.modalFull] },
    },
  },
  defaultVariants: { size: 'md' },
})

export type DialogVariants = VariantProps<typeof dialog>
