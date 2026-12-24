import { tv } from '../utils'

export const sidenav = tv({
  slots: {
    root: 'min-w-0',
    list: 'grid gap-0.5',
    item: 'min-w-0',
    link: `relative flex min-h-8 items-center rounded-sm px-3 py-1 text-sm text-fg-muted no-underline transition-colors hover:bg-panel-hover hover:text-fg aria-[current=page]:bg-primary/14 aria-[current=page]:font-semibold aria-[current=page]:text-fg forced-colors:aria-[current=page]:underline motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`,
    group: 'grid gap-1',
    groupLabel:
      'px-3 pt-3 pb-1 font-mono text-(length:--sb-text-2xs) font-semibold tracking-widest text-fg-subtle uppercase',
  },
})
