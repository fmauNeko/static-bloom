# OPEN//77 resource template

This folder turns the playground into an OPEN//77 resource named `static_bloom_playground`. One transparent WebUI page draws the HUD and every menu (inventory, phone, job board, character); `client.lua` feeds it state and gives it focus when a menu opens.

| File         | What it does                                                                                                                                             |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `open77.lua` | The manifest: the page (`web_ui_page`), the files it may load (`web_files`), the client script and `input.actions`                                       |
| `client.lua` | Gets the page with `WebUI.default()`, sends the HUD state on `ui:ready`, opens menus with key mappings and `/playground`, releases focus on `menu:close` |
| `../dist/`   | The built page (`vite build` output); copied next to the manifest when you package the resource                                                          |

## Build and package

```sh
pnpm --filter playground build      # or `pnpm build:playground` from the repository root (takes the build lock)
```

Vite builds with `base: './'`: bundled pages are served from an isolated virtual origin, so every asset URL in `dist/index.html` is relative. The Static Bloom fonts are copied into `dist/assets/` and the Lucide icons are compiled into the JavaScript; the page loads nothing from the network.

Assemble the resource folder in your server's resources directory:

```text
static_bloom_playground/
  open77.lua
  client.lua
  dist/
    index.html
    assets/…
```

```powershell
$target = "<server>\resources\static_bloom_playground"
New-Item -ItemType Directory -Force $target | Out-Null
Copy-Item apps/playground/open77/open77.lua, apps/playground/open77/client.lua $target
Copy-Item -Recurse -Force apps/playground/dist "$target\dist"
```

```sh
target="<server>/resources/static_bloom_playground"
mkdir -p "$target" && cp apps/playground/open77/open77.lua apps/playground/open77/client.lua "$target/"
rm -rf "$target/dist" && cp -R apps/playground/dist "$target/dist"
```

Copy `dist/` rather than linking it: OPEN//77 refuses paths that leave the resource root through a symlink or junction. Enable the resource in the server's resource selection; `auto_start true` starts it with the set, and players download it like any other resource.

## Controls

| Key                                               | Action                                                                                                    |
| ------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| F2 / F3 / F4 / F5                                 | Open the inventory, phone, job board or character screen (rebindable under Pause, Settings, Key bindings) |
| F1, or the open screen's key                      | Close the menu                                                                                            |
| `/playground [inventory\|phone\|jobs\|character]` | Open a screen from the chat                                                                               |

`client.lua` registers one `RegisterKeyMapping` per screen and sends the player's effective keys (`Open77.input.keyFor`) with the HUD state, so the key hints on the page show the real bindings. Key mappings need the `input.actions` permission and pause while a page owns input; while a menu is open, the page itself handles F1 to F5 and its close button.

## Events

| Direction   | Event                       | Payload                                                                                                                                                                         |
| ----------- | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| page to Lua | `ui:ready`                  | fired by `Open77.ready()` after the app mounts; send the first state from this handler                                                                                          |
| Lua to page | `hud:state`                 | any of `health`, `stamina`, `armor`, `heat` (0 to 100), `credits`, `zone`, `wanted` (0 to 5), `objective = { title, detail, distanceKm }`, `bindings = { inventory = "F2", … }` |
| Lua to page | `hud:toast`                 | `{ title, description?, intent?, durationMs? }`; intents `primary`, `secondary`, `neutral`, `info`, `success`, `warning`, `danger`                                              |
| Lua to page | `menu:open`                 | `{ screen = "inventory" \| "phone" \| "jobs" \| "character" }`                                                                                                                  |
| Lua to page | `menu:close`                | `{}`: close the menu from Lua (focus is yours to release)                                                                                                                       |
| page to Lua | `menu:close`                | `{}`: the player closed the menu; release focus with `page:setFocus(false, false)`                                                                                              |
| page to Lua | `job:accept`, `job:abandon` | `{ id = "J-201" }`; validate on the server before acting                                                                                                                        |

The page parses every payload at the boundary (`src/protocol.ts`): unknown fields are ignored, numbers are clamped and strings are trimmed.

## Develop with hot reload

Load the page from Vite's dev server instead of `dist/`. Stop the client from creating the manifest page by adding `web_ui_auto_create false` to `open77.lua`:

```lua
resource "static_bloom_playground"
version "0.1.0"
auto_start true

web_ui_page "dist/index.html"
web_ui_auto_create false
web_files { "dist/**" }
client_script "client.lua"

permissions { "input.actions" }
```

and create the page yourself in `client.lua`, in place of `WebUI.default()`:

```lua
page = assert(WebUI.create({ entry = "http://localhost:5173/", layer = "menu" }))
```

Run `pnpm dev:playground` and start the resource. `localhost` is the player's own PC, so this works for one developer; other testers need a reachable host. A reload injects the bridge again and the page calls `Open77.ready()` again, so the state arrives after every hot reload. Before shipping, remove `web_ui_auto_create false`, go back to `WebUI.default()` and build `dist/`.

In a desktop browser `window.Open77` does not exist: the same build runs as a preview with a procedural city backdrop (toggle with `B`), a flavor switch and a menu that simulates game events.

## Focus and Escape

- `page:setFocus(true, true)` gives the page the keyboard and the cursor when a menu opens; `page:setFocus(false, false)` hands both back on every way out. A page that keeps focus keeps the player from moving.
- Escape belongs to the platform: it can open the pause menu while the page has focus, and `preventDefault()` in the page cannot stop that. Every menu therefore has a visible Close button and the F1 key. With the `webui.keep_input` permission, `page:setConsumedKeys({ "escape" })` before `page:setFocus(true, false, true)` delivers Escape to the page while movement and mouse look keep working (a fit for keyboard-driven menus); check that `page.setConsumedKeys` exists first. The page already closes the menu on Escape.
- `page:setCursor("css")` makes OPEN//77 draw the cursor the page's CSS asks for (a hand over buttons). Older clients lack it, hence the check in `client.lua`.

## WebUI budget

Every page is a separate Chromium browser with GPU textures the size of the game window (about 32 MiB at 1920x1080, 127 MiB at 3840x2160). A client keeps at most 32 pages for all of a server's resources together, OPEN//77's own included, and 24 per resource; a hidden page still holds its slot. This template keeps the HUD and all four menus on one page and never hides it: the page shows or hides its own content.

## No browser-drawn popups

Native `<select>` popups do not render reliably in the in-game browser, and neither do date, time and color pickers, `<datalist>` or `title` tooltips. The playground uses the `@static-bloom/vue` components for all of them (`SbSelect`, `SbCombobox`, `SbDatePicker`, `SbColorPicker`, `SbTooltip`, menus and dialogs), which draw in the page through portals.

## Share the Static Bloom CSS between resources

On clients with the shared asset protocol, one provider resource can serve the Static Bloom stylesheet and fonts to every interface on the server through `open77://RESOURCE/PATH`. The provider's manifest, `shared_ui/open77.lua`:

```lua
resource "shared_ui"
version "1.0.0"
auto_start true
files { "shared/**" }
```

Copy `@static-bloom/css`'s `dist/static-bloom.css` and its `dist/fonts/` folder into `shared_ui/shared/`. Relative URLs inside a shared file resolve from that file, so the fonts load from the provider too. A consumer declares `dependency "shared_ui >=1.0.0"` in its manifest and links `open77://shared_ui/shared/static-bloom.css`. This shares the CSS layer only; Tailwind utilities and the Vue components are compiled into each resource's own build, as in this playground.
