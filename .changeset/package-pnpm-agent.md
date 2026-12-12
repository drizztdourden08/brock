---
'@drizztdourden08/brock-build': patch
---

The `brock package` command runs electron-builder with pnpm named as the package manager. Run from a plain shell through the app command, electron-builder found no lockfile in the app folder and fell back to npm, which packed the whole workspace and broke the ASAR integrity check of the packaged app.
