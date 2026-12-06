---
'@static-bloom/vue': patch
---

`SbTagsInputItemDelete` names its control after its tag by default ("Remove Driving"), and `label` now replaces that name. With reka-ui 2.11 the control was named by the tag text alone and `label` was ignored; reka-ui 2.12, which `@static-bloom/vue` now uses, honors `label`.
