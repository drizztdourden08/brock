---
'@drizztdourden08/brock-thread': patch
---

`brock upgrade` with localpkg on rebuilds the lockfile from the registry before it commits, so the commit carries no local tarball paths or pnpmfile checksum.
