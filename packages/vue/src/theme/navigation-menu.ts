import { tv } from '../utils'
export const navigationMenu = tv({
  slots: {
    root: 'relative z-10 text-sm text-fg',
    list: 'relative flex flex-wrap items-center gap-1 data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch',
    item: 'relative',
    trigger:
      'group/nav-trigger inline-flex min-h-9 items-center gap-2 rounded-sm px-3 py-1 font-display text-sm font-semibold text-fg-muted transition-colors hover:bg-primary/14 hover:text-fg active:bg-primary/22 data-[state=open]:bg-primary/14 data-[state=open]:text-fg disabled:pointer-events-none disabled:text-fg-disabled focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas motion-reduce:transition-none',
    chevron:
      'size-3 shrink-0 transition-transform group-data-[state=open]/nav-trigger:rotate-180 motion-reduce:transition-none',
    content:
      'start-0 top-full w-max min-w-48 max-w-[calc(100vw-2rem)] rounded-md border border-line bg-panel p-1 text-sm text-fg shadow-overlay data-[state=open]:animate-fade-in data-[state=closed]:animate-fade-out motion-reduce:animate-none motion-reduce:transition-none',
    link: 'relative flex min-h-9 items-center gap-2 rounded-sm px-3 py-1 text-fg-muted no-underline transition-colors before:absolute before:inset-y-1 before:start-0 before:w-0.5 before:rounded-full before:bg-primary before:opacity-0 hover:bg-primary/14 hover:text-fg hover:before:opacity-100 focus-visible:bg-primary/14 focus-visible:text-fg focus-visible:before:opacity-100 data-active:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none',
    indicator:
      'pointer-events-none absolute start-0 top-full z-10 h-0.5 w-[var(--reka-navigation-menu-indicator-size)] translate-x-[var(--reka-navigation-menu-indicator-position)] rounded-full bg-primary glow-sm transition-transform data-[state=hidden]:animate-fade-out motion-reduce:animate-none motion-reduce:transition-none',
    viewport:
      'absolute start-[var(--reka-navigation-menu-viewport-left,0px)] top-full mt-2 h-[var(--reka-navigation-menu-viewport-height)] w-[var(--reka-navigation-menu-viewport-width)] max-w-[calc(100vw-2rem)] overflow-hidden rounded-md shadow-overlay transition-[width,height] duration-200 data-[state=open]:animate-zoom-in data-[state=closed]:animate-zoom-out motion-reduce:animate-none motion-reduce:transition-none [&>*]:absolute [&>*]:top-0',
    sub: 'relative',
  },
})
