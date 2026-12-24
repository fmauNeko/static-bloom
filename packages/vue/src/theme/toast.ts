import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils'
import { motif } from './motif'

/*
 * Toasts from packages/css/src/components/toast.css: a glass panel with a 3px glowing intent bar on the
 * inline-start edge, stacked in a fixed region on the `--sb-z-toast` layer. Toasts slide in from the
 * region's edge (read from the viewport's `data-position` through the `toaster` group), follow the
 * pointer while Reka reports a swipe and fade out when closed.
 */
export const toast = tv({
  slots: {
    viewport:
      'group/toaster pointer-events-none fixed z-(--sb-z-toast) m-0 flex max-h-dvh w-[min(24rem,calc(100vw-2rem))] list-none flex-col gap-2 p-0 outline-none',
    root: [
      'pointer-events-auto relative flex w-full items-start gap-3 overflow-hidden py-3 ps-4 pe-3',
      motif.toast,
      'font-sans text-sm leading-(--sb-leading-snug) text-fg',
      motif.toastBar,
      'after:absolute after:start-0 after:w-[3px] after:glow-sm',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas',
      'data-[state=closed]:animate-fade-out',
      'group-data-[position=top-right]/toaster:data-[state=open]:animate-slide-in-from-right group-data-[position=bottom-right]/toaster:data-[state=open]:animate-slide-in-from-right',
      'group-data-[position=top-left]/toaster:data-[state=open]:animate-slide-in-from-left group-data-[position=bottom-left]/toaster:data-[state=open]:animate-slide-in-from-left',
      'group-data-[position=top-center]/toaster:data-[state=open]:animate-slide-in-from-top group-data-[position=bottom-center]/toaster:data-[state=open]:animate-slide-in-from-bottom',
      'data-[swipe=move]:translate-x-(--reka-toast-swipe-move-x) data-[swipe=move]:translate-y-(--reka-toast-swipe-move-y) data-[swipe=move]:transition-none',
      'data-[swipe=cancel]:translate-x-0 data-[swipe=cancel]:translate-y-0 data-[swipe=cancel]:transition-[translate] data-[swipe=cancel]:duration-(--sb-duration-base) data-[swipe=cancel]:ease-out',
      'data-[swipe=end]:translate-x-(--reka-toast-swipe-end-x) data-[swipe=end]:translate-y-(--reka-toast-swipe-end-y)',
      'motion-reduce:animate-none motion-reduce:transition-none',
    ],
    icon: 'mt-px size-5 shrink-0 drop-shadow-[0_0_6px_currentColor]',
    content: 'grid min-w-0 flex-1 gap-1',
    title: 'font-display text-sm font-semibold tracking-(--sb-tracking-tight) text-fg',
    description: 'text-sm text-fg-muted',
    action: [
      'inline-flex h-8 shrink-0 items-center justify-center self-center rounded-md px-3 text-sm font-semibold whitespace-nowrap text-fg',
      'transition-colors duration-150 ease-standard hover:bg-panel-hover hover:text-primary active:bg-panel-active',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas focus-visible:glow-sm',
      'motion-reduce:transition-none',
    ],
    close: [
      '-me-1 -mt-1 inline-flex size-7 shrink-0 items-center justify-center rounded-sm text-fg-subtle',
      'transition-colors duration-150 ease-standard hover:bg-panel-hover hover:text-fg [&_svg]:size-3.5',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas focus-visible:glow-sm',
      'motion-reduce:transition-none',
    ],
  },
  variants: {
    intent: {
      primary: { root: 'after:bg-primary after:glow-primary', icon: 'text-primary' },
      secondary: { root: 'after:bg-secondary after:glow-secondary', icon: 'text-secondary' },
      neutral: { root: 'after:bg-fg-faint after:glow-fg-faint', icon: 'text-fg-faint' },
      info: { root: 'after:bg-info after:glow-info', icon: 'text-info' },
      success: { root: 'after:bg-success after:glow-success', icon: 'text-success' },
      warning: { root: 'after:bg-warning after:glow-warning', icon: 'text-warning' },
      danger: { root: 'after:bg-danger after:glow-danger', icon: 'text-danger' },
    },
    variant: {
      glass: { root: motif.toastGlass },
      solid: { root: motif.toastSolid },
    },
    position: {
      'top-right': { viewport: 'top-4 right-4 flex-col-reverse' },
      'top-left': { viewport: 'top-4 left-4 flex-col-reverse' },
      'top-center': { viewport: 'top-4 left-1/2 -translate-x-1/2 flex-col-reverse' },
      'bottom-right': { viewport: 'right-4 bottom-4' },
      'bottom-left': { viewport: 'bottom-4 left-4' },
      'bottom-center': { viewport: 'bottom-4 left-1/2 -translate-x-1/2' },
    },
  },
  defaultVariants: { intent: 'primary', variant: 'glass', position: 'bottom-right' },
})

export type ToastVariants = VariantProps<typeof toast>
