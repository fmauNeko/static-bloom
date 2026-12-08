---
'@static-bloom/css': patch
---

A CSS-only `data-tooltip` takes no room until it shows. Inactive tooltips sat at `opacity: 0` but still laid out their box, so a long one near the edge of the page widened it with a horizontal scrollbar; they are now `display: none`, and still fade and slide in and out.
