---
'@static-bloom/vue': patch
---

`SbCalendar`, `SbRangeCalendar`, `SbMonthPicker`, `SbMonthRangePicker`, `SbYearPicker`, `SbYearRangePicker` and `SbTimeRangeField` ship their type declarations. The build left them out without an error, so TypeScript accepted any prop on these components.
