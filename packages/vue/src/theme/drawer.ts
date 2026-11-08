import { tv } from '../utils'
import { modalHeaderCloseGap, modalOverlay, modalParts, modalSurface } from './dialog'

/*
 * Drawer = Reka's swipeable Drawer (Base UI port). Reka sets `data-swipe-direction` on the content, so
 * placement, hairline and motion are attribute-driven: `down` is a bottom sheet with a grab handle,
 * `up` a top sheet, `left` / `right` side panels. Drag follows `--drawer-swipe-movement-x/y` (+ the
 * snap-point offset) through the individual `translate` property, so it never fights the transform
 * keyframes of the enter/exit animations.
 */
const placement = [
  // down: bottom sheet
  'data-[swipe-direction=down]:inset-x-0 data-[swipe-direction=down]:bottom-0 data-[swipe-direction=down]:max-h-[85dvh] data-[swipe-direction=down]:rounded-t-2xl data-[swipe-direction=down]:border-t',
  'data-[swipe-direction=down]:before:inset-x-0 data-[swipe-direction=down]:before:top-0 data-[swipe-direction=down]:before:h-px',
  'data-[swipe-direction=down]:translate-y-[calc(var(--drawer-snap-point-offset,0px)+var(--drawer-swipe-movement-y,0px))]',
  'data-[swipe-direction=down]:data-[state=open]:animate-slide-in-from-bottom data-[swipe-direction=down]:data-[state=closed]:animate-slide-out-to-bottom',
  // up: top sheet
  'data-[swipe-direction=up]:inset-x-0 data-[swipe-direction=up]:top-0 data-[swipe-direction=up]:max-h-[85dvh] data-[swipe-direction=up]:rounded-b-2xl data-[swipe-direction=up]:border-b',
  'data-[swipe-direction=up]:before:inset-x-0 data-[swipe-direction=up]:before:bottom-0 data-[swipe-direction=up]:before:h-px',
  'data-[swipe-direction=up]:translate-y-[calc(var(--drawer-snap-point-offset,0px)+var(--drawer-swipe-movement-y,0px))]',
  'data-[swipe-direction=up]:data-[state=open]:animate-slide-in-from-top data-[swipe-direction=up]:data-[state=closed]:animate-slide-out-to-top',
  // left: side panel
  'data-[swipe-direction=left]:inset-y-0 data-[swipe-direction=left]:left-0 data-[swipe-direction=left]:h-dvh data-[swipe-direction=left]:w-[min(26rem,100%)] data-[swipe-direction=left]:border-r',
  'data-[swipe-direction=left]:before:inset-y-0 data-[swipe-direction=left]:before:right-0 data-[swipe-direction=left]:before:w-px',
  'data-[swipe-direction=left]:translate-x-[calc(var(--drawer-snap-point-offset,0px)+var(--drawer-swipe-movement-x,0px))]',
  'data-[swipe-direction=left]:data-[state=open]:animate-slide-in-from-left data-[swipe-direction=left]:data-[state=closed]:animate-slide-out-to-left',
  // right: side panel
  'data-[swipe-direction=right]:inset-y-0 data-[swipe-direction=right]:right-0 data-[swipe-direction=right]:h-dvh data-[swipe-direction=right]:w-[min(26rem,100%)] data-[swipe-direction=right]:border-l',
  'data-[swipe-direction=right]:before:inset-y-0 data-[swipe-direction=right]:before:left-0 data-[swipe-direction=right]:before:w-px',
  'data-[swipe-direction=right]:translate-x-[calc(var(--drawer-snap-point-offset,0px)+var(--drawer-swipe-movement-x,0px))]',
  'data-[swipe-direction=right]:data-[state=open]:animate-slide-in-from-right data-[swipe-direction=right]:data-[state=closed]:animate-slide-out-to-right',
].join(' ')

export const drawer = tv({
  slots: {
    overlay: modalOverlay,
    content: [
      modalSurface,
      'group/drawer fixed transition-[translate] duration-(--sb-duration-base) ease-out data-swiping:transition-none data-swiping:select-none',
      placement,
    ],
    handle: [
      'mx-auto my-3 h-1.5 w-12 shrink-0 rounded-full bg-line-strong transition-colors duration-150 group-hover/drawer:bg-line-bright motion-reduce:transition-none',
      'group-data-[swipe-direction=up]/drawer:order-last',
      'group-data-[swipe-direction=left]/drawer:absolute group-data-[swipe-direction=left]/drawer:inset-y-0 group-data-[swipe-direction=left]/drawer:right-2 group-data-[swipe-direction=left]/drawer:my-auto group-data-[swipe-direction=left]/drawer:h-12 group-data-[swipe-direction=left]/drawer:w-1.5',
      'group-data-[swipe-direction=right]/drawer:absolute group-data-[swipe-direction=right]/drawer:inset-y-0 group-data-[swipe-direction=right]/drawer:left-2 group-data-[swipe-direction=right]/drawer:my-auto group-data-[swipe-direction=right]/drawer:h-12 group-data-[swipe-direction=right]/drawer:w-1.5',
    ],
    header: [
      modalParts.header,
      modalHeaderCloseGap,
      'group-data-[swipe-direction=down]/drawer:pt-1',
    ],
    title: modalParts.title,
    description: modalParts.description,
    body: modalParts.body,
    footer: modalParts.footer,
    close: modalParts.close,
  },
})
