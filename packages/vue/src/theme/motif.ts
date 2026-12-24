/*
 * The surface shapes that carry the identity: another theme replaces this file. Recipes add layout,
 * type and motion around these fragments. A shape may draw on `::before` (the corner brackets do);
 * the hairlines and accent bars of the recipes sit on `::after`.
 */
const hudSurface =
  'rounded-md border border-[color:color-mix(in_oklab,var(--_i)_35%,var(--sb-line))] shadow-md glass backdrop-saturate-[1.2]'

export const motif = {
  /** Popovers, hover cards and menus. */
  floating: 'rounded-md border border-line bg-panel shadow-overlay',
  floatingGlass: 'glass',
  /** Popper arrow (an open `V` path): fill matches the panel, the stroke continues its border. */
  floatingArrow: '-translate-y-px fill-panel stroke-line',
  tooltip: 'rounded-sm border border-line-strong bg-panel-active shadow-md',
  /** Centered dialogs, and the same panel when it fills the screen. */
  modal: 'rounded-xl border',
  modalFull: 'rounded-none border-0',
  toast: 'rounded-lg border border-line shadow-lg',
  toastGlass: 'glass',
  toastSolid: 'bg-panel',
  toastBar: 'after:inset-y-0',
  /** HUD panel with its frame motif, and without it. */
  hudFramed: `${hudSurface} before:brackets before:pointer-events-none before:absolute before:-inset-px before:z-[1] before:rounded-[inherit] before:text-(color:--_i) before:content-[""] before:[background-size:14px_2px,2px_14px,14px_2px,2px_14px,14px_2px,2px_14px,14px_2px,2px_14px] before:[filter:drop-shadow(0_0_4px_color-mix(in_oklab,var(--_i)_calc(70%*var(--sb-glow-strength)),transparent))]`,
  hudPlain: hudSurface,
  hudSolid: 'bg-canvas-sunken [backdrop-filter:none]',
} as const
