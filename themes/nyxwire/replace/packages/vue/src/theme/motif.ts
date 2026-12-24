/*
 * The surface shapes that carry the identity: cut corners with a 1px edge. Static Bloom has its own.
 * The `cut` utility draws that edge on `::before`; the hairlines and accent bars of the recipes sit
 * on `::after`.
 */
const cutPanel = 'cut [--nw-edge:var(--nw-line-strong)] [--nw-fill:var(--nw-panel)]'

export const motif = {
  /** Popovers, hover cards and menus. */
  floating: `${cutPanel} [--nw-cut:0.5rem]`,
  floatingGlass: '[--nw-fill:var(--nw-glass)] backdrop-blur-md',
  /** Popper arrow (an open `V` path): fill matches the panel, the stroke continues its edge. */
  floatingArrow: '-translate-y-px fill-panel stroke-line-strong',
  tooltip:
    'cut [--nw-cut:0.375rem] [--nw-edge:var(--nw-line-strong)] [--nw-fill:var(--nw-panel-active)]',
  /**
   * Centered dialogs. `cut` sets position: relative and these are fixed, so the clip cuts the corners
   * and `::before` redraws the edge. The clip would hide a ring around the panel: focus shows inside.
   */
  modal:
    '[--nw-cut:1rem] [clip-path:var(--nw-cut-path)] before:pointer-events-none before:absolute before:inset-0 before:z-10 before:bg-line-strong before:[clip-path:var(--nw-cut-ring)] focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-solid focus-visible:outline-ring',
  modalFull: '[--nw-cut:0px]',
  toast: 'cut [--nw-cut:0.625rem] [--nw-edge:var(--nw-line-strong)]',
  toastGlass: '[--nw-fill:var(--nw-glass)] backdrop-blur-md',
  toastSolid: '[--nw-fill:var(--nw-panel)]',
  /** Between the chamfers, so the bar never crosses a cut corner. */
  toastBar: 'after:inset-y-(--nw-cut)',
  /** HUD panel with its frame motif, and without it. */
  hudFramed: `${cutPanel} after:[clip-path:var(--nw-cut-path)]`,
  hudPlain:
    'rounded-md border border-line-strong bg-(--nw-fill) shadow-sm [--nw-fill:var(--nw-panel)]',
  hudSolid: '[--nw-fill:var(--nw-canvas-sunken)]',
} as const
