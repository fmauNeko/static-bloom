# @static-bloom/palette

Static Bloom's four flavors, 24 colors each. Hex is canonical; RGB (0-255), HSL
(hue in degrees, saturation/lightness 0-1), and OKLCH are derived from hex during
the build. The shipped JavaScript contains precomputed data and needs no color
conversion library at runtime.

The package is private, on Pkgly: map the `@static-bloom` scope in your project's `.npmrc` before you install, with a Pkgly token that can read the `static-bloom-npm` repository in `PKGLY_NPM_TOKEN`:

```ini
@static-bloom:registry=https://pkg.dissidence.ovh/repositories/ovh-rbx/static-bloom-npm/
//pkg.dissidence.ovh/repositories/ovh-rbx/static-bloom-npm/:_authToken=${PKGLY_NPM_TOKEN}
```

```sh
pnpm add @static-bloom/palette
```

```ts
import { flavors, flavorEntries, semanticRoles, syntaxRoles } from '@static-bloom/palette'
import type { FlavorName, ColorName, Flavor, ColorFormat } from '@static-bloom/palette'

const primary = flavors.midnight.colors[semanticRoles.primary].hex
const comment = syntaxRoles.comment // { color: 'overlay2', fontStyle: 'italic' }
```

The package also exports `colorNames`, `neutralNames`, `accentNames`, and the
`DarkFlavorName`, `NeutralName`, and `AccentName` types. Colors carry `name`,
`label`, `order`, `accent`, `hex`, `rgb`, `hsl`, and `oklch`. Flavors carry `id`,
`name`, `order`, `dark`, `colors`, and the palette color name `onAccent`.

```js
import palette from '@static-bloom/palette/palette.json' with { type: 'json' }
console.log(palette.flavors.daybreak.colors.base.hex)
```

JSON contains the same seven data exports as JavaScript, including the role maps.
`semanticRoles` maps 22 semantic names to palette color names. `syntaxRoles`
maps syntax/editor names to `{ color, fontStyle?, opacity? }`; comments are
italic, selection is ultraviolet at 30%, code backgrounds use crust, and line
highlights use surface0. Intent foregrounds resolve through `flavor.onAccent`;
selection, backdrop, glass and soft-intent mixtures belong to the CSS package.

```css
@import '@static-bloom/palette/css';
/* Or pin one flavor on :root: */
/* @import '@static-bloom/palette/css/blackout.css'; */

body {
  background: var(--sb-base);
  color: var(--sb-text);
}
```

Set `data-flavor="dusk|midnight|blackout|daybreak"` on any scoped element. Midnight
is the default; an unconfigured root follows a light system preference with
Daybreak. Explicit attributes override that fallback. All declarations are in
`@layer theme` and include `color-scheme`, `--sb-on-accent`, and
`--sb-flavor-dark: 1|0`. Numeric suffixes are hyphenated: `--sb-surface-0`,
`--sb-overlay-1`, `--sb-subtext-0`.

| Flavor             | Base    | Text    | Plasma  | Ultraviolet | On accent |
| ------------------ | ------- | ------- | ------- | ----------- | --------- |
| Dusk               | #2f2235 | #f1edf3 | #fd65b2 | #b580ff     | #1f1424   |
| Midnight (default) | #111629 | #ebedf2 | #fd65b2 | #b580ff     | #060918   |
| Blackout (HUD)     | #060910 | #eef0f4 | #fd65b2 | #b580ff     | #010205   |
| Daybreak           | #f9f5fa | #2a1d2d | #c20072 | #7c3ad3     | #f9f5fa   |

Neutrals cover canvas (`base`), secondary/sunken backgrounds (`mantle`, `crust`),
raised fills (`surface0..2`), decorative lines (`overlay0`), component boundaries
(`overlay1`), icons/comments (`overlay2`), tertiary/secondary text (`subtext0..1`),
and primary text (`text`). Dark ramps increase in OKLCH lightness. Daybreak's
background ramp increases crust to mantle to base; its raised-fill/text ramp
decreases from surface0 through surface2, overlays, subtexts, and text.

Accents are plasma (primary), ultraviolet (secondary), ion (info/functions),
acid (success/strings), sodium (warning/numbers), laser (danger/deletions), ember
(rose-coral parameters/booleans), halogen (types), coolant (operators/regex),
frost (properties), orchid (storage/decorators), and chrome (silver). All three
dark flavors share exactly the same accent hex values.

From the workspace root:

```sh
pnpm --filter @static-bloom/palette check
pnpm --filter @static-bloom/palette test
node scripts/with-lock.mjs palette-build -- pnpm --filter @static-bloom/palette build
pnpm build:css
```

The pure `scripts/gate.ts` evaluator and CLI enforce contract 2.4: primary text
7:1 on crust/mantle/base/surface0 and 4.5:1 on surface1/2; subtexts 4.5:1 on
their documented backgrounds; overlay2 and overlay1 3:1; decorative overlay0
1.4:1; accents and on-accent text 4.5:1; pairwise accent delta E_OK at least
0.06; dark accents at least 0.07 from all seven Cyberpunk 2077 reference colors.
APCA Lc is informational. OPEN//77 accent and popular-base distances below 0.03
are advisory only. The CLI prints every color against base and exits 1 on any
hard failure. `node scripts/check.ts --stdin` accepts proposed hex palette JSON
(four flavor keys, each containing 24 named hex strings).

These are solid-color contrast guarantees, not a WCAG certification of consuming
interfaces: overlays on imagery, opacity, focus, keyboard behavior, and target
sizes must be checked where the colors are used.

## For AI agents

This package ships Markdown docs for its exact version in `dist/docs/`, so coding agents can read the API instead of guessing it. Run `npx @static-bloom/cli agents-md` in your project to index them in `AGENTS.md`; the CLI comes from Pkgly too, through the same scope mapping. [AI tools](https://static-bloom.dissidence.ovh/getting-started/ai/) also covers the agent skill, the MCP server and llms.txt.
