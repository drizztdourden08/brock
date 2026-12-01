---
'@drizztdourden08/brock-build': patch
---

`brock build` now refuses to run while `brock dev` is live in the same app, since both write dist; `--force` overrides it.
