import type { VariantProps } from 'tailwind-variants'
import { tv } from '../utils'
import { motif } from './motif'

/*
 * Menu surface + items shared by SbDropdownMenu, SbContextMenu and SbMenubar
 * (packages/css/src/components/menu.css). Highlight = `bg-primary/14` wash + a 2px glowing primary bar
 * on the inline-start edge, driven by Reka's `data-highlighted` (and `data-state=open` on sub
 * triggers). Menus portal to `body` on the `--sb-z-popover` layer so they also open above dialogs.
 */
export const menu = tv({
  slots: {
    content: [
      'z-(--sb-z-popover) max-h-(--reka-popper-available-height) min-w-48 max-w-[min(20rem,calc(100vw-2rem))] overflow-x-hidden overflow-y-auto',
      motif.floating,
      'p-1 font-sans text-sm leading-(--sb-leading-snug) text-fg outline-none',
      'origin-(--reka-popper-transform-origin) [scrollbar-color:var(--sb-line-strong)_transparent] [scrollbar-width:thin]',
      'data-[state=open]:animate-zoom-in data-[state=closed]:animate-zoom-out motion-reduce:animate-none motion-reduce:transition-none',
    ],
    item: [
      'relative flex min-h-9 w-full cursor-pointer items-center gap-2 rounded-sm px-3 py-1 text-start text-fg-muted outline-none select-none',
      'transition-colors duration-75 ease-standard motion-reduce:transition-none',
      'before:absolute before:inset-y-1 before:start-0 before:w-0.5 before:rounded-full before:bg-primary before:opacity-0 before:glow-sm',
      'before:transition-opacity before:duration-75 motion-reduce:before:transition-none',
      'data-highlighted:bg-primary/14 data-highlighted:text-fg data-highlighted:before:opacity-100',
      'data-[state=open]:bg-primary/14 data-[state=open]:text-fg data-[state=open]:before:opacity-100',
      'active:bg-primary/22 data-disabled:pointer-events-none data-disabled:cursor-not-allowed data-disabled:text-fg-disabled',
      '[&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-fg-faint data-highlighted:[&>svg]:text-primary',
    ],
    indicator:
      'pointer-events-none absolute start-2 flex size-4 items-center justify-center text-primary [&_svg]:size-3.5 [&_svg]:stroke-3',
    radioDot: 'size-2 rounded-full bg-primary glow-sm',
    label:
      'px-3 pt-2 pb-1 font-mono text-(length:--sb-text-2xs) font-medium tracking-(--sb-tracking-widest) text-fg-subtle uppercase select-none',
    separator: 'my-1 h-px bg-line',
    group: 'flex flex-col',
    subIcon: 'ms-auto opacity-70 rtl:rotate-180',
    shortcut: 'ms-auto ps-3 font-mono text-xs tracking-(--sb-tracking-wide) text-fg-subtle',
  },
  variants: {
    intent: {
      default: {},
      danger: {
        item: 'text-danger before:bg-danger before:glow-danger data-highlighted:bg-danger/14 data-highlighted:text-danger active:bg-danger/22 [&>svg]:text-danger data-highlighted:[&>svg]:text-danger',
      },
    },
    inset: {
      true: { item: 'ps-8', label: 'ps-8' },
      false: {},
    },
    variant: {
      solid: {},
      glass: { content: motif.floatingGlass },
    },
  },
  defaultVariants: { intent: 'default', inset: false, variant: 'solid' },
})

export type MenuVariants = VariantProps<typeof menu>
