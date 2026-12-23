---
'@drizztdourden08/brock-build': patch
---

The release body's Downloads list now links the portable Windows zip when the build made one. Run `brock sync` to write the new release workflow.

`brock apworld` prints the text of each release warning instead of `[object Object]`.

The dev prewarm no longer prints Vite's line saying that calling `optimizeDeps` by hand is deprecated. Brock still calls it on purpose, so the renderer starts with its deps bundled.
