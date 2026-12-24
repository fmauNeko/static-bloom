# @static-bloom/css

## 0.2.0

### Minor Changes

- 2ba91ad: Both themes of the design system now come from one source and share one version, on npm under the MIT license. Projects on `@nyxwire/*` 0.1 need a few edits: follow the [upgrade guide](https://nyxwire.dissidence.ovh/getting-started/upgrading/).

### Patch Changes

- 3349342: The element defaults hold up under Tailwind's preflight on a page that loads the full `@static-bloom/css` bundle next to Tailwind. Both load into the same `base` layer, preflight first, and the defaults sat inside `:where()`, so preflight's element selectors won: a bare `h1` rendered at body size, links lost their color and underline, and `strong`, `small` and code lost their sizes and weights. Element selectors now carry type specificity, so these defaults win on source order and any class still beats them; Firefox draws Static Bloom's focus ring instead of its own there too.
- fa2c69f: The `static-bloom` agent skill sends agents to the install guide, `cli/install.md` on the MCP server, to add Static Bloom to a project, and to the CHECK FIRST line of the AGENTS.md index after an upgrade.
- afa6572: Alert titles, active navigation links, the current step of an eyebrow breadcrumb and the label of a neon divider are easier to read on tinted backgrounds in the Dusk and Daybreak flavors. They use the same ink as soft buttons and badges.
- aa83416: A CSS-only `data-tooltip` takes no room until it shows. Inactive tooltips sat at `opacity: 0` but still laid out their box, so a long one near the edge of the page widened it with a horizontal scrollbar; they are now `display: none`, and still fade and slide in and out.
- bfe014e: HUD panels and gradient text stay legible in forced colors, such as Windows contrast themes. `sb-gradient-text` and the `text-bloom` utility drop the gradient for plain `CanvasText` instead of turning invisible, and `sb-hud-panel` keeps a `CanvasText` frame and its title's status dot while its corner brackets go.
- fac694d: The shapes that differ between the two themes, such as the frame of dialogs, popovers, toasts and HUD panels, now come from a few theme files, `motifs.css` among them. The hairline of dialogs, sheets and drawers and the accent bar of toasts moved from `::before` to `::after`.
- Updated dependencies [17bfa20]
- Updated dependencies [2ba91ad]
  - @static-bloom/palette@0.2.0
