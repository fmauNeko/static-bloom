# Static Bloom and Nyxwire

This repository holds one design system with two themes: Static Bloom, the neon theme for OPEN//77 servers, and Nyxwire, an indigo neon theme. It is a pnpm workspace with the `@static-bloom/*` packages, the docs site and the in-game playground. [README.md](README.md) lists the commands and the gates CI runs.

## Two themes, one source

Everything is written once, as Static Bloom. `pnpm theme nyxwire` generates Nyxwire into `.themes/nyxwire`: it renames the brand, prefixes, flavors and accents, then lays `themes/nyxwire` over the result.

1. Change the source, never `.themes/`: the next run overwrites it.
2. Run the gates for both themes before you finish: here, and in `.themes/nyxwire` after `pnpm theme nyxwire` and `pnpm install`.
3. Write code and tests that hold for both. Color by role (`primary`, `danger`), read colors and fonts from the palette or the CSS rather than pinning a value, and let a test that only fits one theme live in a file the other one replaces.
4. Put what only Static Bloom has, such as OPEN//77 notes in a shared page, between a comment line `theme:static-bloom` and a comment line `/theme`. Leave whole files out with `exclude` in `themes/nyxwire/theme.json`.
5. Put what only Nyxwire has in `themes/nyxwire/replace` when the source has a file at that path, and in `themes/nyxwire/add` when it does not. Prefer a token or a class in one of the small theme files to replacing a component: a replaced file no longer gets the fixes of the original.
6. Write a palette color in a demo or a table as its lowercase hex value: the theme gets its own value for it.
7. When a rename hits a word it should not, such as a browser's name, add the phrase to `keep` in `theme.json`.

When the themes disagree, Static Bloom decides the API, the class names and the behavior; Nyxwire keeps its palette, fonts, cut corners and wire effects.
