# @static-bloom/tailwind

## 0.2.0

### Minor Changes

- 2ba91ad: Both themes of the design system now come from one source and share one version, on npm under the MIT license. Projects on `@nyxwire/*` 0.1 need a few edits: follow the [upgrade guide](https://nyxwire.dissidence.ovh/getting-started/upgrading/).

### Patch Changes

- bfe014e: HUD panels and gradient text stay legible in forced colors, such as Windows contrast themes. `sb-gradient-text` and the `text-bloom` utility drop the gradient for plain `CanvasText` instead of turning invisible, and `sb-hud-panel` keeps a `CanvasText` frame and its title's status dot while its corner brackets go.
- fac694d: The shapes that differ between the two themes, such as the frame of dialogs, popovers, toasts and HUD panels, now come from a few theme files, `motifs.css` among them. The hairline of dialogs, sheets and drawers and the accent bar of toasts moved from `::before` to `::after`.
- Updated dependencies [3349342]
- Updated dependencies [fa2c69f]
- Updated dependencies [afa6572]
- Updated dependencies [aa83416]
- Updated dependencies [bfe014e]
- Updated dependencies [2ba91ad]
- Updated dependencies [fac694d]
  - @static-bloom/css@0.2.0
