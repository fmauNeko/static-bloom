# @static-bloom/vue

## 0.2.0

### Minor Changes

- 2ba91ad: Both themes of the design system now come from one source and share one version, on npm under the MIT license. Projects on `@nyxwire/*` 0.1 need a few edits: follow the [upgrade guide](https://nyxwire.dissidence.ovh/getting-started/upgrading/).
- e939974: Build searchable command menus with `SbCommandPalette`, sortable tables with `SbDataTable`, and application navigation with `SbNavbar`, `SbSidenav` and their parts. Add removable filters with `SbChip`, label icon-only actions with `SbIconButton`, and display content with `SbCode`, `SbEmpty`, `SbLayout`, `SbList`, `SbMeter` and `SbStat`.

  `SbAccordion`, `SbBreadcrumb`, `SbTabs` and `SbStepper` now accept `items` alongside the existing composition API. Set `intent` on `SbPagination`, `SbTabs` and `SbStepper`, or use `completedLabel` on `SbStepperIndicator` to announce completed steps with a checkmark.

### Patch Changes

- fac694d: The shapes that differ between the two themes, such as the frame of dialogs, popovers, toasts and HUD panels, now come from a few theme files, `motifs.css` among them. The hairline of dialogs, sheets and drawers and the accent bar of toasts moved from `::before` to `::after`.
- d30dd69: `SbCalendar`, `SbRangeCalendar`, `SbMonthPicker`, `SbMonthRangePicker`, `SbYearPicker`, `SbYearRangePicker` and `SbTimeRangeField` ship their type declarations. The build left them out without an error, so TypeScript accepted any prop on these components.
- de2f188: ArrowRight on a submenu trigger of `SbDropdownMenu`, `SbContextMenu` or `SbMenubar` always focuses the first enabled item. When the submenu opened within a millisecond, focus stayed on the submenu itself until the next arrow key.
- bcb8d93: `SbTagsInputItemDelete` names its control after its tag by default ("Remove Driving"), and `label` now replaces that name. With reka-ui 2.11 the control was named by the tag text alone and `label` was ignored; reka-ui 2.12, which `@static-bloom/vue` now uses, honors `label`.
- 72df9ed: The label of a pressed `SbToggle` or `SbToggleGroupItem` keeps a 4.5:1 contrast on its tinted background in every flavor. It uses the same ink as soft buttons and badges.
- Updated dependencies [bfe014e]
- Updated dependencies [2ba91ad]
- Updated dependencies [fac694d]
  - @static-bloom/tailwind@0.2.0
