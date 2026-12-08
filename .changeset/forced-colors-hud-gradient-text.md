---
'@static-bloom/css': patch
'@static-bloom/tailwind': patch
---

HUD panels and gradient text stay legible in forced colors, such as Windows contrast themes. `sb-gradient-text` and the `text-bloom` utility drop the gradient for plain `CanvasText` instead of turning invisible, and `sb-hud-panel` keeps a `CanvasText` frame and its title's status dot while its corner brackets go.
