---
'@static-bloom/css': patch
---

The element defaults hold up under Tailwind's preflight on a page that loads the full `@static-bloom/css` bundle next to Tailwind. Both load into the same `base` layer, preflight first, and the defaults sat inside `:where()`, so preflight's element selectors won: a bare `h1` rendered at body size, links lost their color and underline, and `strong`, `small` and code lost their sizes and weights. Element selectors now carry type specificity, so these defaults win on source order and any class still beats them; Firefox draws Static Bloom's focus ring instead of its own there too.
