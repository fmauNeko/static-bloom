# Static Bloom

Static Bloom is a locally bundled design system for OPEN//77 interfaces and websites. This pnpm workspace provides a canonical four-flavor palette, CSS entry points, Tailwind integration, and framework adapters. The current scaffold establishes shared builds and ownership boundaries for parallel implementation.

- `@static-bloom/palette`: canonical colors and generated CSS/JSON.
- `@static-bloom/css`: fonts, tokens, base styles, and CSS components.
- `@static-bloom/tailwind`: Tailwind theme and class merging.
- `@static-bloom/vue`: Vue components built on Reka UI.
- `@static-bloom/astro`: Astro integration and document components.
- `@static-bloom/starlight`: Starlight plugin.
- `apps/docs`: documentation and SSR showcase.
- `apps/playground`: relative-asset in-game app shell.

Run `pnpm build` before tests or app builds. Use `pnpm build:css`, `pnpm build:vue`, `pnpm build:docs`, and `pnpm build:playground` when sharing this working tree; these serialize writes to shared output directories. Family implementers own their family barrel, components, themes, tests, and showcase only; dependencies and shared configuration are already installed.
