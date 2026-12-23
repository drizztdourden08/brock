---
'@drizztdourden08/brock-electron': patch
---

A `--review` run exits with code 1 when a check fails. It set the code too late, in the `quit` event, so the process still exited 0.
