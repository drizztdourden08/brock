---
'@drizztdourden08/brock-build': patch
---

The renderer dev server no longer pre-bundles a module's `ensure-addon` entry, which is Node only, so a hidden dev launch with brock-input starts again.
