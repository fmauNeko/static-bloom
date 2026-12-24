export const FOUNDATIONS = [
  'accessibility',
  'color-roles',
  'effects-motion',
  'flavors',
  'icons',
  'palette',
  'spacing-elevation',
  'typography',
] as const
/** Words agents use for a component, by file slug, so `search-components` finds it. */
export const SYNONYMS: Readonly<Record<string, readonly string[]>> = {
  accordion: ['collapse', 'expander', 'disclosure', 'faq'],
  alert: ['callout', 'banner', 'notice', 'message'],
  'alert-dialog': ['confirm', 'confirmation', 'modal'],
  autocomplete: ['typeahead', 'suggest', 'search input'],
  avatar: ['profile picture', 'user image'],
  badge: ['pill', 'tag', 'label', 'status'],
  breadcrumb: ['breadcrumbs', 'trail'],
  breadcrumbs: ['breadcrumb', 'trail'],
  button: ['btn', 'cta', 'action'],
  calendar: ['date grid', 'month view'],
  card: ['panel', 'tile', 'box'],
  checkbox: ['tick', 'check'],
  chip: ['tag', 'pill', 'token'],
  code: ['code block', 'pre', 'snippet'],
  'code-and-pre': ['code block', 'snippet'],
  collapsible: ['disclosure', 'expander', 'details'],
  'color-picker': ['colour picker', 'color chooser'],
  combobox: ['autocomplete', 'typeahead', 'searchable select'],
  'command-palette': ['cmdk', 'command menu', 'spotlight', 'quick search'],
  'context-menu': ['right-click menu'],
  'data-table': ['datagrid', 'sortable table', 'grid'],
  'date-field': ['date input'],
  'date-picker': ['datepicker', 'date input'],
  dialog: ['modal', 'lightbox', 'popup window'],
  divider: ['separator', 'hr', 'rule'],
  drawer: ['bottom sheet', 'tray'],
  'dropdown-menu': ['menu', 'dropdown', 'actions menu', 'kebab menu'],
  editable: ['inline edit', 'click to edit'],
  empty: ['empty state', 'zero state', 'no data'],
  field: ['form field', 'form control', 'label', 'error message'],
  'hover-card': ['preview card', 'hovercard'],
  hud: ['hud panel', 'heads-up display'],
  'hud-panel': ['hud', 'heads-up display'],
  'icon-button': ['icon only button'],
  input: ['text field', 'textbox', 'text input', 'label'],
  'input-group': ['addon', 'prefix', 'suffix'],
  kbd: ['keyboard', 'shortcut', 'hotkey'],
  'key-hint': ['shortcut', 'hotkey'],
  layout: ['app shell', 'page layout'],
  link: ['anchor', 'hyperlink'],
  list: ['item list'],
  listbox: ['list selection', 'option list'],
  menu: ['dropdown menu', 'context menu'],
  menubar: ['app menu', 'menu bar'],
  meter: ['gauge', 'level'],
  navbar: ['header', 'top bar', 'app bar'],
  'navigation-menu': ['mega menu', 'site nav'],
  'number-field': ['number input', 'spinbutton'],
  pagination: ['pager', 'page numbers'],
  'pin-input': ['otp', 'one-time code', 'verification code'],
  popover: ['popup', 'flyout'],
  progress: ['progress bar', 'loading bar'],
  provider: ['theme provider', 'context', 'root'],
  'radio-group': ['radio', 'radio buttons'],
  rating: ['stars', 'score'],
  'scroll-area': ['scrollbar', 'scroll container'],
  select: ['dropdown', 'picker', 'option'],
  separator: ['divider', 'hr', 'rule'],
  sheet: ['side panel', 'offcanvas', 'slide-over', 'drawer'],
  sidenav: ['sidebar', 'side navigation'],
  skeleton: ['placeholder', 'shimmer', 'loading'],
  slider: ['range', 'range input'],
  spinner: ['loader', 'loading', 'busy'],
  'splitter-group': ['resizable panels', 'split pane', 'splitter'],
  stat: ['kpi', 'metric', 'statistic'],
  steps: ['stepper', 'wizard'],
  stepper: ['wizard', 'steps', 'progress steps'],
  switch: ['toggle', 'on off'],
  table: ['grid', 'data grid'],
  tabs: ['tab bar', 'tab list'],
  'tag-group': ['tags', 'tag list'],
  'tags-input': ['tag input', 'chips input', 'multi value input'],
  textarea: ['multiline', 'text area'],
  'time-field': ['time input', 'time picker'],
  toast: ['snackbar', 'notification', 'toaster'],
  toaster: ['toast', 'snackbar', 'notification'],
  toggle: ['toggle button', 'pressed button'],
  toolbar: ['action bar', 'button bar'],
  tooltip: ['hint', 'title', 'tip'],
  tree: ['tree view', 'file tree'],
}

export interface PackagePlan {
  /** Label of the getting-started/installation tab with this package's setup. */
  readonly installTab?: string
  /** Install steps for a package the installation page has no tab for. */
  readonly install?: string
  /** Page whose intro and sections open index.md, and the sections to keep (all by default). */
  readonly overview?: { readonly route: string; readonly sections?: readonly string[] }
  readonly conventions?: string
  /** Whole pages copied as files, beside the foundations. */
  readonly pages?: Readonly<Record<string, string>>
  /** Like `pages`, for pages a theme may not have: the ones without a source file are left out. */
  readonly optionalPages?: Readonly<Record<string, string>>
  /** Hand-written Markdown files by output path, relative to the package directory. */
  readonly markdown?: Readonly<Record<string, string>>
  /** Whether the package ships the getting-started and foundations pages (by default it does). */
  readonly shared?: boolean
  readonly split?: 'vue' | 'css'
}

const OPEN77 = {
  'open77/hud-patterns': 'open77/hud-patterns.md',
  'open77/in-game': 'open77/in-game.md',
} as const
const OPEN77_WITH_TEMPLATE = {
  ...OPEN77,
  'open77/resource-template': 'open77/resource-template.md',
} as const

export const PLANS: Readonly<Record<string, PackagePlan>> = {
  palette: {
    install: 'Install the package:\n\n```sh\npnpm add @static-bloom/palette\n```',
    overview: { route: 'foundations/palette', sections: ['Use the values'] },
    conventions: [
      '- The names are the API: 24 colors per flavor, twelve neutrals (`crust` to `text`) and twelve accents (`plasma` to `chrome`). Values are tuned per flavor; hex is canonical.',
      '- Flavors are `dusk`, `midnight` (the default) and `blackout`, which are dark, and `daybreak`, which is light.',
      '- Components color by semantic role (`primary`, `danger`, ...) through `semanticRoles`, not by raw color: see [foundations/color-roles.md](foundations/color-roles.md).',
      '- No color library is needed at runtime. CSS custom properties are `--sb-<color>`, with `--sb-<color>-rgb` channels for alpha.',
    ].join('\n'),
  },
  css: {
    installTab: 'CSS only',
    overview: { route: 'css-components/index' },
    split: 'css',
    pages: { index: 'overview.md' },
    optionalPages: OPEN77,
  },
  tailwind: {
    installTab: 'Tailwind',
    conventions: [
      '- Import `tailwindcss`, then `@static-bloom/tailwind`. The theme maps Tailwind keys to Static Bloom variables, so flavors switch at runtime without rebuilding.',
      '- Prefer semantic keys (`bg-canvas`, `text-fg`, `bg-primary`, `text-on-primary`, `border-line`) over raw palette keys (`sb-plasma`).',
      '- Motif utilities: `glow-*`, `text-glow`, `glass`, `scanlines`, `bg-bloom`. See [utilities.md](utilities.md).',
      "- Merge classes with `cn()` from `@static-bloom/tailwind/merge`: it knows the theme's custom utilities. See [merging.md](merging.md).",
    ].join('\n'),
    optionalPages: OPEN77,
    pages: {
      'tailwind/setup': 'setup.md',
      'tailwind/theme-reference': 'theme-reference.md',
      'tailwind/utilities': 'utilities.md',
      'tailwind/merging': 'merging.md',
    },
  },
  vue: {
    overview: { route: 'vue/index' },
    split: 'vue',
    optionalPages: OPEN77_WITH_TEMPLATE,
  },
  astro: {
    installTab: 'Astro',
    conventions: [
      '- Register `staticBloom()` from `@static-bloom/astro` in `integrations`: it injects the flavor script into every page head (no flash of the wrong flavor) and imports `@static-bloom/css`.',
      '- Import `Layout`, `FlavorSelect` and `FlavorScript` from `@static-bloom/astro/components/`, with the `.astro` extension. With the integration, do not add `FlavorScript` yourself.',
      "- The runtime shares the `static-bloom:flavor` storage key and the `static-bloom:flavor-change` event with Vue's `useFlavor`. Vue islands go inside `SbProvider`.",
    ].join('\n'),
    pages: {
      'astro/integration': 'integration.md',
      'astro/components': 'components.md',
      'astro/vue-islands': 'vue-islands.md',
    },
  },
  starlight: {
    installTab: 'Starlight',
    conventions: [
      '- Add `staticBloomStarlight()` from `@static-bloom/starlight` to the `plugins` of `starlight({ ... })`: it themes every surface, replaces the theme picker with a flavor picker and generates code themes from the palette.',
      "- Do not add `@static-bloom/astro`'s integration as well: the plugin brings the flavor runtime.",
      "- Markdown content keeps Starlight's own components (asides, tabs, cards); see [kitchen-sink.md](kitchen-sink.md).",
    ].join('\n'),
    pages: {
      'starlight/setup': 'setup.md',
      'starlight/kitchen-sink': 'kitchen-sink.md',
    },
  },
  // The AI tooling pages, and the install guide, which the site also serves at /install.md.
  cli: {
    overview: { route: 'getting-started/ai' },
    pages: { 'getting-started/mcp': 'mcp.md' },
    optionalPages: { 'getting-started/upgrading': 'upgrading.md' },
    markdown: { 'install.md': 'docs/install.md' },
    shared: false,
  },
}
