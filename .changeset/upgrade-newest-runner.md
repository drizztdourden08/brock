---
'@drizztdourden08/brock': patch
---

The global `brock upgrade` runs its own upgrade code when it is newer than the project's brock-build, so an upgrade gets the newest steps (such as the registry lockfile under localpkg) and not the ones of the version it leaves.
