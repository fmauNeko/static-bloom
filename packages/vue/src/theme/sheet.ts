import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils'
import { modalHeaderCloseGap, modalOverlay, modalParts, modalSurface } from './dialog'

/*
 * Sheet = a Dialog docked to a viewport edge (`.sb-dialog-drawer` + `-left/-right/-top/-bottom` in
 * packages/css). Side panels are 26rem wide; top/bottom sheets cap at 85dvh. The bloom hairline runs
 * along the edge that faces the page.
 */
export const sheet = tv({
  slots: {
    overlay: modalOverlay,
    content: [modalSurface, 'fixed'],
    header: [modalParts.header, modalHeaderCloseGap],
    title: modalParts.title,
    description: modalParts.description,
    body: modalParts.body,
    footer: modalParts.footer,
    close: modalParts.close,
  },
  variants: {
    side: {
      top: {
        content: [
          'inset-x-0 top-0 max-h-[85dvh] border-b',
          'before:inset-x-0 before:bottom-0 before:h-px',
          'data-[state=open]:animate-slide-in-from-top data-[state=closed]:animate-slide-out-to-top',
        ],
      },
      right: {
        content: [
          'inset-y-0 right-0 h-dvh w-[min(26rem,100%)] border-l',
          'before:inset-y-0 before:left-0 before:w-px',
          'data-[state=open]:animate-slide-in-from-right data-[state=closed]:animate-slide-out-to-right',
        ],
      },
      bottom: {
        content: [
          'inset-x-0 bottom-0 max-h-[85dvh] rounded-t-2xl border-t',
          'before:inset-x-0 before:top-0 before:h-px',
          'data-[state=open]:animate-slide-in-from-bottom data-[state=closed]:animate-slide-out-to-bottom',
        ],
      },
      left: {
        content: [
          'inset-y-0 left-0 h-dvh w-[min(26rem,100%)] border-r',
          'before:inset-y-0 before:right-0 before:w-px',
          'data-[state=open]:animate-slide-in-from-left data-[state=closed]:animate-slide-out-to-left',
        ],
      },
    },
  },
  defaultVariants: { side: 'right' },
})

export type SheetVariants = VariantProps<typeof sheet>
