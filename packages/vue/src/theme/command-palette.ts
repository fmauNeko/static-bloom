import { tv } from '../utils'

/** Search field and result list inside the command palette dialog; results use the menu item recipe. */
export const commandPalette = tv({
  slots: {
    root: 'grid gap-2',
    input: 'cursor-text caret-primary',
    results: 'grid max-h-72 overflow-y-auto',
    empty: 'px-3 py-2 text-sm text-fg-muted',
  },
})
