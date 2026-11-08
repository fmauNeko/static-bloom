# Static Bloom playground

An in-game interface for an OPEN//77 server, built only with `@static-bloom/vue` and the Static Bloom Tailwind theme. It runs as one transparent, full-viewport WebUI page over the game, and as a browser preview with a procedural city behind it.

```sh
pnpm dev:playground      # http://localhost:5173 with hot reload
pnpm build:playground    # production build into apps/playground/dist (relative asset URLs)
pnpm --filter playground typecheck
```

Run `pnpm build` once first so the workspace packages have their `dist/` folders.

## Screens

| Screen    | Key | What it shows                                                                                                             |
| --------- | --- | ------------------------------------------------------------------------------------------------------------------------- |
| HUD       | F1  | Vitals, objective, minimap with zone and wanted level, credits, key hints, toasts                                         |
| Inventory | F2  | Item grid by category with search, rarity badges, hover details, a context menu, inspect dialog, carry weight             |
| Phone     | F3  | PIN lock (demo PIN 0077), messages, contacts and the settings (flavor, accent, HUD scale, minimap, toasts, units, volume) |
| Jobs      | F4  | Contract table with filters, sorting and pages, a details dialog to accept, a confirmation to abandon                     |
| Character | F5  | Profile, experience, birth date, spawn point, vehicle paint, skills, perk tree and questline                              |

F1 and the key of the open screen close a menu, and so does Escape in a browser (in the game the platform keeps Escape unless the resource uses keep-input; see the template README). In a desktop browser a preview toolbar switches screens, simulates game events, toggles the backdrop (`B`) and cycles the flavor; inside the game `window.Open77` exists and none of that renders.

## Source

| Path              | Contents                                                                                      |
| ----------------- | --------------------------------------------------------------------------------------------- |
| `src/open77.ts`   | Typed bridge over the optional `window.Open77` (`on`, `emit`, `ready`); no-ops in a browser   |
| `src/protocol.ts` | Parses the payloads `client.lua` sends (`hud:state`, `hud:toast`, `menu:open`)                |
| `src/game.ts`     | Game state, screen switching, toasts and settings                                             |
| `src/screens/`    | One component per screen; `src/components/` holds their parts, the menu frame and the preview |

## In the game

[`open77/`](open77/README.md) is a ready-to-copy resource: the manifest, the client script and the steps to build, package and develop with hot reload.
