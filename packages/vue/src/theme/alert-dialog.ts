import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils'
import { modalOverlay, modalParts, modalSurface } from './dialog'
import { motif } from './motif'

/*
 * Alert dialog = the dialog panel without a close button (the user must pick an action).
 * `intent` tints the top hairline (`.sb-dialog-danger`) on the content and colors the action as a
 * solid `.sb-btn` (md, 2.5rem); the cancel action is a ghost neutral `.sb-btn`.
 */
const button = [
  'inline-flex h-10 min-w-10 items-center justify-center gap-2 rounded-md border border-transparent px-4',
  'font-sans text-sm leading-none font-semibold tracking-(--sb-tracking-tight) whitespace-nowrap select-none',
  'transition-[background-color,border-color,color,box-shadow] duration-150 ease-standard active:translate-y-px',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas-subtle focus-visible:glow-sm',
  'disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none [&_svg]:size-4.5 [&_svg]:shrink-0',
].join(' ')

export const alertDialog = tv({
  slots: {
    overlay: modalOverlay,
    content: [
      modalSurface,
      'fixed inset-0 m-auto h-fit max-h-[calc(100dvh-4rem)] w-[calc(100%-2rem)]',
      motif.modal,
      'after:inset-x-0 after:top-0 after:h-px',
      'data-[state=open]:animate-zoom-in data-[state=closed]:animate-zoom-out',
    ],
    header: [modalParts.header, 'gap-2'],
    title: modalParts.title,
    description: modalParts.description,
    footer: modalParts.footer,
    action: [button, 'hover:glow-sm'],
    cancel: [button, 'bg-transparent text-fg hover:bg-panel-hover active:bg-panel-active'],
  },
  variants: {
    size: {
      sm: {
        content: 'max-w-sm [--sb-dialog-px:var(--sb-space-5)] [--sb-dialog-py:var(--sb-space-4)]',
      },
      md: { content: 'max-w-lg' },
      lg: { content: 'max-w-3xl' },
    },
    intent: {
      primary: {
        action:
          'bg-primary text-on-primary glow-primary hover:bg-[color-mix(in_oklab,var(--sb-primary)_86%,var(--sb-fg))]',
      },
      secondary: {
        content: 'after:bg-none after:bg-secondary after:glow-secondary',
        action:
          'bg-secondary text-on-secondary glow-secondary hover:bg-[color-mix(in_oklab,var(--sb-secondary)_86%,var(--sb-fg))]',
      },
      neutral: {
        content: 'after:bg-none after:bg-line-bright after:shadow-none',
        action: 'bg-fg text-canvas glow-fg hover:bg-fg/90',
      },
      info: {
        content: 'after:bg-none after:bg-info after:glow-info',
        action:
          'bg-info text-on-info glow-info hover:bg-[color-mix(in_oklab,var(--sb-info)_86%,var(--sb-fg))]',
      },
      success: {
        content: 'after:bg-none after:bg-success after:glow-success',
        action:
          'bg-success text-on-success glow-success hover:bg-[color-mix(in_oklab,var(--sb-success)_86%,var(--sb-fg))]',
      },
      warning: {
        content: 'after:bg-none after:bg-warning after:glow-warning',
        action:
          'bg-warning text-on-warning glow-warning hover:bg-[color-mix(in_oklab,var(--sb-warning)_86%,var(--sb-fg))]',
      },
      danger: {
        content: 'after:bg-none after:bg-danger after:glow-danger',
        action:
          'bg-danger text-on-danger glow-danger hover:bg-[color-mix(in_oklab,var(--sb-danger)_86%,var(--sb-fg))]',
      },
    },
  },
  defaultVariants: { size: 'sm', intent: 'primary' },
})

export type AlertDialogVariants = VariantProps<typeof alertDialog>
