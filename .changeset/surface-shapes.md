---
'@static-bloom/css': patch
'@static-bloom/tailwind': patch
'@static-bloom/vue': patch
---

The shapes that differ between the two themes, such as the frame of dialogs, popovers, toasts and HUD panels, now come from a few theme files, `motifs.css` among them. The hairline of dialogs, sheets and drawers and the accent bar of toasts moved from `::before` to `::after`.
